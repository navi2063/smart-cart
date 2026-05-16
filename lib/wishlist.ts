import { supabase } from "./supabase"
import { Product } from "./data"

const STORAGE_KEY = "smartcart_wishlist"

/* ─── LocalStorage helpers (guest fallback) ─── */

export const getWishlistIds = (): string[] => {
  if (typeof window === "undefined") return []
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    return JSON.parse(stored) as string[]
  } catch {
    return []
  }
}

export const setWishlistIds = (ids: string[]) => {
  if (typeof window === "undefined") return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
  } catch {
    // ignore storage errors
  }
}

export const addToWishlist = (productId: string) => {
  const ids = getWishlistIds()
  if (!ids.includes(productId)) {
    ids.push(productId)
    setWishlistIds(ids)
  }
  return ids
}

export const removeFromWishlist = (productId: string) => {
  const ids = getWishlistIds().filter((id) => id !== productId)
  setWishlistIds(ids)
  return ids
}

export const isProductWishlisted = (productId: string) => {
  return getWishlistIds().includes(productId)
}

export const getWishlistProducts = (products: Product[]) => {
  const ids = getWishlistIds()
  return products.filter((product) => ids.includes(product.id))
}

/* ─── Supabase helpers ─── */

/**
 * Fetch wishlist product IDs for the current user.
 * Falls back to localStorage for guests.
 */
export async function getWishlistIdsFromSupabase(): Promise<string[]> {
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return getWishlistIds()
  }

  const { data, error } = await supabase
    .from("user_wishlist")
    .select("product_id")
    .eq("user_id", user.id)

  if (error) {
    console.warn("Error fetching wishlist:", error.message)
    return getWishlistIds()
  }

  return data?.map((row) => row.product_id) || []
}

/**
 * Add a product to the Supabase wishlist.
 * Falls back to localStorage for guests.
 */
export async function addToWishlistSupabase(productId: string): Promise<void> {
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    addToWishlist(productId)
    return
  }

  const { error } = await supabase.from("user_wishlist").upsert(
    {
      user_id: user.id,
      product_id: productId,
    },
    { onConflict: "user_id,product_id" }
  )

  if (error) {
    console.warn("Error adding to wishlist:", error.message)
  }
}

/**
 * Remove a product from the Supabase wishlist.
 * Falls back to localStorage for guests.
 */
export async function removeFromWishlistSupabase(productId: string): Promise<void> {
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    removeFromWishlist(productId)
    return
  }

  const { error } = await supabase
    .from("user_wishlist")
    .delete()
    .eq("user_id", user.id)
    .eq("product_id", productId)

  if (error) {
    console.warn("Error removing from wishlist:", error.message)
  }
}

/**
 * Check if a product is in the Supabase wishlist.
 * Falls back to localStorage for guests.
 */
export async function isProductWishlistedSupabase(productId: string): Promise<boolean> {
  const ids = await getWishlistIdsFromSupabase()
  return ids.includes(productId)
}

/**
 * Get wishlist products from Supabase (or local fallback).
 */
export async function getWishlistProductsSupabase(allProducts: Product[]): Promise<Product[]> {
  const ids = await getWishlistIdsFromSupabase()
  return allProducts.filter((product) => ids.includes(product.id))
}

/**
 * Subscribe to realtime wishlist changes for the current user.
 */
export function subscribeToWishlist(
  userId: string,
  callback: (payload: {
    eventType: "INSERT" | "UPDATE" | "DELETE"
    new: any
    old: any
  }) => void
) {
  const channel = supabase
    .channel("user-wishlist")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "user_wishlist",
        filter: `user_id=eq.${userId}`,
      },
      (payload: any) => callback(payload)
    )
    .subscribe()

  return () => {
    supabase.removeChannel(channel)
  }
}

