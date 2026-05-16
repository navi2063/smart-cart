export interface PriceSource {
  platform: "amazon" | "flipkart" | "myntra" | "croma" | "reliance"
  price: number
  originalPrice: number
  url: string
  inStock: boolean
  deliveryDays: number
}

export interface PriceHistory {
  date: string
  amazon: number
  flipkart: number
}

export interface Product {
  id: string
  name: string
  brand: string
  category: string
  image: string
  rating: number
  reviewCount: number
  description: string
  prices: PriceSource[]
  priceHistory: PriceHistory[]
  features: string[]
  isFeatured?: boolean
  isTrending?: boolean
}

