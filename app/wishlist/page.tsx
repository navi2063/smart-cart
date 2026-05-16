"use client"

import { AuthGuard } from "@/components/auth-guard"
import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import {
  products,
  getLowestPrice,
  formatPrice,
  getDiscountPercentage,
  platforms,
  Product,
} from "@/lib/data"
import {
  getWishlistIds,
  removeFromWishlist as removeWishlistId,
  setWishlistIds,
} from "@/lib/wishlist"
import {
  Heart,
  Bell,
  Trash2,
  ExternalLink,
  TrendingDown,
  Star,
  ShoppingBag,
} from "lucide-react"

const daysAgo = [1, 3, 5, 7]

type WishlistProduct = Product & {
  alertEnabled: boolean
  daysAgo: number
}

const defaultWishlist = products.slice(0, 4).map((p, index) => ({
  ...p,
  alertEnabled: true,
  daysAgo: daysAgo[index] || 1,
}))

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<WishlistProduct[]>([])

  useEffect(() => {
    const ids = getWishlistIds()
    if (ids.length > 0) {
      setWishlist(
        products
          .filter((product) => ids.includes(product.id))
          .map((product) => ({
            ...product,
            alertEnabled: true,
            daysAgo: 1,
          }))
      )
    } else {
      setWishlist(defaultWishlist)
      setWishlistIds(defaultWishlist.map((product) => product.id))
    }
  }, [])

  const toggleAlert = (productId: string) => {
    setWishlist((prev) =>
      prev.map((item) =>
        item.id === productId
          ? { ...item, alertEnabled: !item.alertEnabled }
          : item
      )
    )
  }

  const removeFromWishlist = (productId: string) => {
    setWishlist((prev) => prev.filter((item) => item.id !== productId))
    removeWishlistId(productId)
  }

  const totalSavings = wishlist.reduce((acc, product) => {
    const lowest = getLowestPrice(product.prices)
    if (lowest) {
      return acc + (lowest.originalPrice - lowest.price)
    }
    return acc
  }, 0)

  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-3">
                <Heart className="h-8 w-8 text-primary fill-primary" />
                My Wishlist
              </h1>
              <p className="text-muted-foreground mt-1">
                {wishlist.length} items saved
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Card className="px-4 py-2 border-primary/50 bg-primary/5">
                <div className="text-sm text-muted-foreground">
                  Potential Savings
                </div>
                <div className="text-xl font-bold text-primary">
                  {formatPrice(totalSavings)}
                </div>
              </Card>
            </div>
          </div>

          {wishlist.length > 0 ? (
            <div className="space-y-4">
              {wishlist.map((product) => {
                const lowestPrice = getLowestPrice(product.prices)
                const discount = lowestPrice
                  ? getDiscountPercentage(lowestPrice.originalPrice, lowestPrice.price)
                  : 0

                return (
                  <Card key={product.id} className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="flex flex-col md:flex-row">
                        {/* Image */}
                        <div className="relative w-full md:w-48 aspect-square md:aspect-auto">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                            onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/placeholder.jpg'; }}
                          />
                          {discount > 0 && (
                            <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
                              <TrendingDown className="h-3 w-3 mr-1" />
                              {discount}% OFF
                            </Badge>
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 p-6">
                          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                            <div className="space-y-2">
                              <p className="text-sm text-muted-foreground">
                                {product.brand}
                              </p>
                              <Link href={`/product/${product.id}`}>
                                <h3 className="text-lg font-semibold hover:text-primary transition-colors">
                                  {product.name}
                                </h3>
                              </Link>
                              <div className="flex items-center gap-2">
                                <Star className="h-4 w-4 fill-primary text-primary" />
                                <span className="text-sm font-medium">
                                  {product.rating}
                                </span>
                                <span className="text-sm text-muted-foreground">
                                  ({product.reviewCount.toLocaleString()} reviews)
                                </span>
                              </div>
                              <p className="text-xs text-muted-foreground">
                                Added {product.daysAgo === 1 ? "1 day ago" : `${product.daysAgo} days ago`}
                              </p>
                            </div>

                            {/* Price & Actions */}
                            <div className="space-y-4">
                              {lowestPrice && (
                                <div className="text-right">
                                  <div className="flex items-baseline gap-2 justify-end">
                                    <span className="text-2xl font-bold text-primary">
                                      {formatPrice(lowestPrice.price)}
                                    </span>
                                    {discount > 0 && (
                                      <span className="text-sm text-muted-foreground line-through">
                                        {formatPrice(lowestPrice.originalPrice)}
                                      </span>
                                    )}
                                  </div>
                                  <p
                                    className="text-sm font-medium mt-1"
                                    style={{
                                      color: platforms[lowestPrice.platform].color,
                                    }}
                                  >
                                    Best on {platforms[lowestPrice.platform].name}
                                  </p>
                                </div>
                              )}

                              <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                  <Switch
                                    id={`alert-${product.id}`}
                                    checked={product.alertEnabled}
                                    onCheckedChange={() => toggleAlert(product.id)}
                                  />
                                  <Label
                                    htmlFor={`alert-${product.id}`}
                                    className="text-sm cursor-pointer flex items-center gap-1"
                                  >
                                    <Bell className="h-4 w-4" />
                                    Price Alert
                                  </Label>
                                </div>
                              </div>

                              <div className="flex items-center gap-2">
                                <Button size="sm" asChild>
                                  <a
                                    href={lowestPrice?.url || "#"}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    <ExternalLink className="h-4 w-4 mr-2" />
                                    Buy Now
                                  </a>
                                </Button>
                                <Link href={`/product/${product.id}`}>
                                  <Button variant="outline" size="sm">
                                    Compare
                                  </Button>
                                </Link>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="text-muted-foreground hover:text-destructive"
                                  onClick={() => removeFromWishlist(product.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-16">
              <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
              <h2 className="text-xl font-semibold mb-2">Your wishlist is empty</h2>
              <p className="text-muted-foreground mb-6">
                Start adding products you want to track
              </p>
              <Link href="/search">
                <Button>Browse Products</Button>
              </Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
      </div>
    </AuthGuard>
  )
}
