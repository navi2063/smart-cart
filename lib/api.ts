import { supabase } from "./supabase"
import { products as localProducts, Product, PriceSource, PriceHistory } from "./data"

/**
 * Map a Supabase products row to the frontend Product type.
 * Handles snake_case → camelCase conversion.
 */
function mapRowToProduct(row: any): Product {
  return {
    id: row.id,
    name: row.name,
    brand: row.brand,
    category: row.category,
    image: row.image ?? "/placeholder.jpg",
    rating: Number(row.rating) || 0,
    reviewCount: row.review_count || 0,
    description: row.description || "",
    features: Array.isArray(row.features) ? row.features : [],
    isFeatured: row.is_featured || false,
    isTrending: row.is_trending || false,
    prices: Array.isArray(row.prices) ? (row.prices as PriceSource[]) : [],
    priceHistory: Array.isArray(row.price_history)
      ? (row.price_history as PriceHistory[])
      : [],
  }
}

/**
 * Fetch all products from Supabase with fallback to local data.
 */
export async function getProducts(): Promise<Product[]> {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      console.warn("Supabase products fetch error:", error.message)
      return localProducts
    }

    if (!data || data.length === 0) {
      console.warn("Supabase products empty, using local fallback")
      return localProducts
    }

    return data.map(mapRowToProduct)
  } catch (err) {
    console.warn("Unexpected error fetching products:", err)
    return localProducts
  }
}

/**
 * Fetch a single product by ID.
 */
export async function getProductById(id: string): Promise<Product | null> {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .single()

    if (error || !data) {
      console.warn(`Product ${id} not found in Supabase, falling back to local`)
      return localProducts.find((p) => p.id === id) || null
    }

    return mapRowToProduct(data)
  } catch (err) {
    console.warn("Unexpected error fetching product:", err)
    return localProducts.find((p) => p.id === id) || null
  }
}

/**
 * Fetch featured products.
 */
export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("is_featured", true)
      .limit(limit)

    if (error || !data || data.length === 0) {
      return localProducts.filter((p) => p.isFeatured).slice(0, limit)
    }

    return data.map(mapRowToProduct)
  } catch {
    return localProducts.filter((p) => p.isFeatured).slice(0, limit)
  }
}

/**
 * Fetch trending products.
 */
export async function getTrendingProducts(limit = 8): Promise<Product[]> {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("is_trending", true)
      .limit(limit)

    if (error || !data || data.length === 0) {
      return localProducts.filter((p) => p.isTrending).slice(0, limit)
    }

    return data.map(mapRowToProduct)
  } catch {
    return localProducts.filter((p) => p.isTrending).slice(0, limit)
  }
}

/**
 * Search products by query string with optional filters.
 */
export async function searchProducts(
  query: string,
  filters?: {
    category?: string
    brands?: string[]
    rating?: number
    priceMin?: number
    priceMax?: number
  }
): Promise<Product[]> {
  try {
    let q = supabase.from("products").select("*")

    if (query) {
      q = q.or(
        `name.ilike.%${query}%,brand.ilike.%${query}%,category.ilike.%${query}%`
      )
    }

    if (filters?.category) {
      q = q.eq("category", filters.category)
    }

    if (filters?.brands && filters.brands.length > 0) {
      q = q.in("brand", filters.brands)
    }

    if (filters?.rating && filters.rating > 0) {
      q = q.gte("rating", filters.rating)
    }

    const { data, error } = await q

    if (error || !data) {
      throw error
    }

    let results = data.map(mapRowToProduct)

    // Client-side price filtering (price is inside JSONB, harder to filter in SQL)
    if (filters?.priceMin !== undefined || filters?.priceMax !== undefined) {
      results = results.filter((p) => {
        const lowest = p.prices.find((pr) => pr.inStock)?.price ?? p.prices[0]?.price ?? 0
        if (filters.priceMin !== undefined && lowest < filters.priceMin) return false
        if (filters.priceMax !== undefined && lowest > filters.priceMax) return false
        return true
      })
    }

    return results
  } catch (err) {
    console.warn("Supabase search failed, using local fallback:", err)

    // Local fallback search
    let results = localProducts.filter((p) => {
      if (query) {
        const qLower = query.toLowerCase()
        const matches =
          p.name.toLowerCase().includes(qLower) ||
          p.brand.toLowerCase().includes(qLower) ||
          p.category.toLowerCase().includes(qLower)
        if (!matches) return false
      }
      if (filters?.category && p.category !== filters.category) return false
      if (filters?.brands?.length && !filters.brands.includes(p.brand)) return false
      if (filters?.rating && p.rating < filters.rating) return false
      return true
    })

    return results
  }
}

/**
 * Fetch products sorted by best discount (deals page).
 */
export async function getDeals(): Promise<Product[]> {
  try {
    const { data, error } = await supabase.from("products").select("*")

    if (error || !data) {
      throw error
    }

    return data.map(mapRowToProduct).sort((a, b) => {
      const getDiscount = (p: Product) => {
        const lowest = p.prices.find((pr) => pr.inStock) ?? p.prices[0]
        if (!lowest) return 0
        return Math.round(((lowest.originalPrice - lowest.price) / lowest.originalPrice) * 100)
      }
      return getDiscount(b) - getDiscount(a)
    })
  } catch {
    return [...localProducts].sort((a, b) => {
      const getDiscount = (p: Product) => {
        const lowest = p.prices.find((pr) => pr.inStock) ?? p.prices[0]
        if (!lowest) return 0
        return Math.round(((lowest.originalPrice - lowest.price) / lowest.originalPrice) * 100)
      }
      return getDiscount(b) - getDiscount(a)
    })
  }
}

/**
 * Re-export local products for synchronous fallback use.
 */
export { localProducts }

