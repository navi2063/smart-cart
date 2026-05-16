"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PriceSource, platforms, formatPrice, getDiscountPercentage, getLowestPrice } from "@/lib/data"
import { ExternalLink, Check, X, Truck, TrendingDown, Award, Clock, Sparkles } from "lucide-react"

interface PriceComparisonTableProps {
  prices: PriceSource[]
}

export function PriceComparisonTable({ prices }: PriceComparisonTableProps) {
  const sortedPrices = [...prices].sort((a, b) => {
    if (a.inStock && !b.inStock) return -1
    if (!a.inStock && b.inStock) return 1
    return a.price - b.price
  })

  const lowestPrice = getLowestPrice(prices)
  const highestPrice = Math.max(...prices.filter(p => p.inStock).map(p => p.price))
  const potentialSavings = highestPrice - (lowestPrice?.price || 0)

  return (
    <div className="space-y-4">
      {/* Summary */}
      {potentialSavings > 0 && (
        <div className="p-4 rounded-xl bg-gradient-to-r from-success/10 to-success/5 border border-success/20 flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-success/20 flex items-center justify-center shrink-0">
            <Sparkles className="h-5 w-5 text-success" />
          </div>
          <div>
            <p className="font-semibold text-success">Save up to {formatPrice(potentialSavings)}</p>
            <p className="text-sm text-muted-foreground">By choosing the best platform for this product</p>
          </div>
        </div>
      )}

      {/* Price Cards */}
      <div className="space-y-3">
        {sortedPrices.map((price, index) => {
          const platform = platforms[price.platform]
          const discount = getDiscountPercentage(price.originalPrice, price.price)
          const isLowest = price.platform === lowestPrice?.platform && price.inStock
          const isFirst = index === 0 && price.inStock

          return (
            <div
              key={price.platform}
              className={`relative p-4 rounded-xl border transition-all ${
                isLowest 
                  ? "border-primary/50 bg-gradient-to-r from-primary/5 to-transparent shadow-lg shadow-primary/5" 
                  : "border-border bg-card hover:border-border/80"
              } ${!price.inStock ? "opacity-60" : ""}`}
            >
              {/* Best Price Badge */}
              {isFirst && (
                <div className="absolute -top-3 left-4">
                  <Badge className="bg-primary text-primary-foreground shadow-lg gap-1">
                    <Award className="h-3 w-3" />
                    Best Price
                  </Badge>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                {/* Platform */}
                <div className="flex items-center gap-3 sm:w-40">
                  <div
                    className="h-10 w-10 rounded-xl flex items-center justify-center font-bold text-white shadow-lg"
                    style={{ backgroundColor: platform.color }}
                  >
                    {platform.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold">{platform.name}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Truck className="h-3 w-3" />
                      <span>{price.deliveryDays} days delivery</span>
                    </div>
                  </div>
                </div>

                {/* Price */}
                <div className="flex-1">
                  <div className="flex items-baseline gap-2">
                    <span 
                      className="text-2xl font-bold"
                      style={{ color: isLowest ? platform.color : undefined }}
                    >
                      {formatPrice(price.price)}
                    </span>
                    {discount > 0 && (
                      <>
                        <span className="text-sm text-muted-foreground line-through">
                          {formatPrice(price.originalPrice)}
                        </span>
                        <Badge variant="secondary" className="bg-destructive/10 text-destructive">
                          <TrendingDown className="h-3 w-3 mr-1" />
                          {discount}% OFF
                        </Badge>
                      </>
                    )}
                  </div>
                </div>

                {/* Availability & Action */}
                <div className="flex items-center gap-3 sm:gap-4">
                  {price.inStock ? (
                    <div className="flex items-center gap-1 text-sm text-success">
                      <Check className="h-4 w-4" />
                      <span className="hidden sm:inline">In Stock</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <X className="h-4 w-4" />
                      <span className="hidden sm:inline">Out of Stock</span>
                    </div>
                  )}
                  <Button
                    variant={isLowest ? "default" : "outline"}
                    disabled={!price.inStock}
                    className={isLowest ? "shadow-lg shadow-primary/25" : ""}
                    asChild
                  >
                    <a href={price.url} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      {isLowest ? "Buy Now" : "View"}
                    </a>
                  </Button>
                </div>
              </div>

              {/* Savings indicator for non-lowest prices */}
              {price.inStock && !isLowest && lowestPrice && (
                <div className="mt-3 pt-3 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    Save {formatPrice(price.price - lowestPrice.price)} by buying on {platforms[lowestPrice.platform].name}
                  </p>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 pt-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          <span>Prices updated 1 hour ago</span>
        </div>
        <div className="flex items-center gap-1">
          <TrendingDown className="h-3 w-3" />
          <span>Sorted by lowest price</span>
        </div>
      </div>
    </div>
  )
}
