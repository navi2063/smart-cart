import { supabase } from "./supabase"
import { Product } from "./data"

const LOCAL_ALERTS_KEY = "smartcart_alerts"

export interface Alert {
  id: string
  productId: string
  product: Product
  targetPrice: number
  enabled: boolean
  createdAt: string
}

interface LocalAlert {
  id: string
  productId: string
  targetPrice: number
  enabled: boolean
  createdAt: string
}

/* ─── LocalStorage helpers (guest fallback) ─── */

function getLocalAlerts(): LocalAlert[] {
  if (typeof window === "undefined") return []
  try {
    const stored = window.localStorage.getItem(LOCAL_ALERTS_KEY)
    return stored ? (JSON.parse(stored) as LocalAlert[]) : []
  } catch {
    return []
  }
}

function setLocalAlerts(alerts: LocalAlert[]) {
  if (typeof window === "undefined") return
  try {
    window.localStorage.setItem(LOCAL_ALERTS_KEY, JSON.stringify(alerts))
  } catch {
    // ignore
  }
}

/* ─── Supabase helpers ─── */

/**
 * Fetch price alerts for the current user.
 * Falls back to localStorage if not authenticated.
 */
export async function getAlerts(allProducts: Product[]): Promise<Alert[]> {
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    const local = getLocalAlerts()
    return local
      .map((a) => {
        const product = allProducts.find((p) => p.id === a.productId)
        if (!product) return null
        return {
          id: a.id,
          productId: a.productId,
          product,
          targetPrice: a.targetPrice,
          enabled: a.enabled,
          createdAt: a.createdAt,
        }
      })
      .filter(Boolean) as Alert[]
  }

  const { data, error } = await supabase
    .from("price_alerts")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  if (error || !data) {
    console.warn("Error fetching alerts:", error?.message)
    return []
  }

  return data
    .map((row) => {
      const product = allProducts.find((p) => p.id === row.product_id)
      if (!product) return null
      return {
        id: row.id,
        productId: row.product_id,
        product,
        targetPrice: row.target_price,
        enabled: true,
        createdAt: row.created_at,
      }
    })
    .filter(Boolean) as Alert[]
}

/**
 * Create a new price alert.
 */
export async function createAlert(productId: string, targetPrice: number): Promise<boolean> {
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    const local = getLocalAlerts()
    local.push({
      id: `local-${Date.now()}`,
      productId,
      targetPrice,
      enabled: true,
      createdAt: new Date().toISOString(),
    })
    setLocalAlerts(local)
    return true
  }

  const { error } = await supabase.from("price_alerts").insert({
    user_id: user.id,
    product_id: productId,
    target_price: targetPrice,
  })

  if (error) {
    console.warn("Error creating alert:", error.message)
    return false
  }
  return true
}

/**
 * Delete a price alert.
 */
export async function deleteAlert(alertId: string): Promise<boolean> {
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    const local = getLocalAlerts().filter((a) => a.id !== alertId)
    setLocalAlerts(local)
    return true
  }

  const { error } = await supabase
    .from("price_alerts")
    .delete()
    .eq("id", alertId)
    .eq("user_id", user.id)

  if (error) {
    console.warn("Error deleting alert:", error.message)
    return false
  }
  return true
}

/**
 * Subscribe to realtime price alert changes for the current user.
 */
export function subscribeToAlerts(
  userId: string,
  callback: (payload: {
    eventType: "INSERT" | "UPDATE" | "DELETE"
    new: any
    old: any
  }) => void
) {
  const channel = supabase
    .channel("price-alerts")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "price_alerts",
        filter: `user_id=eq.${userId}`,
      },
      (payload: any) => callback(payload)
    )
    .subscribe()

  return () => {
    supabase.removeChannel(channel)
  }
}

