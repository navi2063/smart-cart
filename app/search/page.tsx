"use client"

import { useState, useMemo, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { SearchFilters } from "@/components/search-filters"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { getProducts, searchProducts } from "@/lib/api"
import { products as localProducts, getLowestPrice, Product } from "@/lib/data"
import { Search, SlidersHorizontal, Grid, List, X } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

function SearchContent() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get("q") || ""
  const initialCategory = searchParams.get("category") || ""

  const [query, setQuery] = useState(initialQuery)
  const [sortBy, setSortBy] = useState("relevance")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    category: initialCategory,
    priceRange: [0, 200000] as [number, number],
    brands: [] as string[],
    rating: 0,
    platforms: [] as string[],
  })

  // Load products on mount
  useEffect(() => {
    async function load() {
      setLoading(true)
      const data = await getProducts()
      setProducts(data)
      setLoading(false)
    }
    load()
  }, [])

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      // Search query
      if (query) {
        const searchLower = query.toLowerCase()
        const matches =
          product.name.toLowerCase().includes(searchLower) ||
          product.brand.toLowerCase().includes(searchLower) ||
          product.category.toLowerCase().includes(searchLower)
        if (!matches) return false
      }

      // Category filter
      if (filters.category && product.category !== filters.category) {
        return false
      }

      // Price filter
      const lowestPrice = getLowestPrice(product.prices)
      if (lowestPrice) {
        if (
          lowestPrice.price < filters.priceRange[0] ||
          lowestPrice.price > filters.priceRange[1]
        ) {
          return false
        }
      }

      // Brand filter
      if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) {
        return false
      }

      // Rating filter
      if (filters.rating > 0 && product.rating < filters.rating) {
        return false
      }

      return true
    })

    // Sort
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => {
          const priceA = getLowestPrice(a.prices)?.price || 0
          const priceB = getLowestPrice(b.prices)?.price || 0
          return priceA - priceB
        })
        break
      case "price-high":
        result.sort((a, b) => {
          const priceA = getLowestPrice(a.prices)?.price || 0
          const priceB = getLowestPrice(b.prices)?.price || 0
          return priceB - priceA
        })
        break
      case "rating":
        result.sort((a, b) => b.rating - a.rating)
        break
      case "reviews":
        result.sort((a, b) => b.reviewCount - a.reviewCount)
        break
    }

    return result
  }, [query, sortBy, filters, products])

  const uniqueBrands = [...new Set((products.length ? products : localProducts).map((p) => p.brand))]

  const clearFilters = () => {
    setFilters({
      category: "",
      priceRange: [0, 200000],
      brands: [],
      rating: 0,
      platforms: [],
    })
  }

  const hasActiveFilters =
    filters.category ||
    filters.brands.length > 0 ||
    filters.rating > 0 ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < 200000

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Search Header */}
          <div className="mb-8">
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <div className="flex-1 w-full md:max-w-xl">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search products..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="pl-10 pr-4 h-11"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto">
                {/* Mobile Filter Button */}
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="md:hidden flex-1">
                      <SlidersHorizontal className="h-4 w-4 mr-2" />
                      Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 p-0">
                    <div className="p-6">
                      <SearchFilters
                        filters={filters}
                        setFilters={setFilters}
                        brands={uniqueBrands}
                      />
                    </div>
                  </SheetContent>
                </Sheet>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Relevance</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="reviews">Most Reviews</SelectItem>
                  </SelectContent>
                </Select>

                <div className="hidden md:flex items-center border border-border rounded-lg">
                  <Button
                    variant={viewMode === "grid" ? "secondary" : "ghost"}
                    size="icon"
                    className="rounded-r-none"
                    onClick={() => setViewMode("grid")}
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "secondary" : "ghost"}
                    size="icon"
                    className="rounded-l-none"
                    onClick={() => setViewMode("list")}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Active Filters */}
            {hasActiveFilters && (
              <div className="mt-4 flex items-center gap-2 flex-wrap">
                <span className="text-sm text-muted-foreground">Active filters:</span>
                {filters.category && (
                  <Button
                    variant="secondary"
                    size="sm"
                    className="h-7 text-xs"
                    onClick={() => setFilters((f) => ({ ...f, category: "" }))}
                  >
                    {filters.category}
                    <X className="h-3 w-3 ml-1" />
                  </Button>
                )}
                {filters.brands.map((brand) => (
                  <Button
                    key={brand}
                    variant="secondary"
                    size="sm"
                    className="h-7 text-xs"
                    onClick={() =>
                      setFilters((f) => ({
                        ...f,
                        brands: f.brands.filter((b) => b !== brand),
                      }))
                    }
                  >
                    {brand}
                    <X className="h-3 w-3 ml-1" />
                  </Button>
                ))}
                {filters.rating > 0 && (
                  <Button
                    variant="secondary"
                    size="sm"
                    className="h-7 text-xs"
                    onClick={() => setFilters((f) => ({ ...f, rating: 0 }))}
                  >
                    {filters.rating}+ stars
                    <X className="h-3 w-3 ml-1" />
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 text-xs text-muted-foreground"
                  onClick={clearFilters}
                >
                  Clear all
                </Button>
              </div>
            )}
          </div>

          <div className="flex gap-8">
            {/* Desktop Sidebar Filters */}
            <aside className="hidden md:block w-64 shrink-0">
              <SearchFilters
                filters={filters}
                setFilters={setFilters}
                brands={uniqueBrands}
              />
            </aside>

            {/* Results */}
            <div className="flex-1">
              <div className="mb-4">
                <p className="text-sm text-muted-foreground">
                  {filteredProducts.length} products found
                  {query && ` for "${query}"`}
                </p>
              </div>

              {loading ? (
                <div className="text-center py-16">
                  <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4" />
                  <p className="text-muted-foreground">Loading products...</p>
                </div>
              ) : filteredProducts.length > 0 ? (
                <div
                  className={
                    viewMode === "grid"
                      ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                      : "flex flex-col gap-4"
                  }
                >
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="text-muted-foreground mb-4">
                    <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <h3 className="text-lg font-medium">No products found</h3>
                    <p className="text-sm">
                      Try adjusting your search or filters to find what you&apos;re looking for.
                    </p>
                  </div>
                  <Button variant="outline" onClick={clearFilters}>
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <SearchContent />
    </Suspense>
  )
}

