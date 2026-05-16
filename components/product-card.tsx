"use client"

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Star, TrendingDown, ExternalLink, Bell, Flame } from "lucide-react"
import { Product, getLowestPrice, formatPrice, getDiscountPercentage, platforms, calculateSavings } from "@/lib/data"
import { useEffect, useState } from "react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { addToWishlist, isProductWishlisted, removeFromWishlist } from "@/lib/wishlist"

interface ProductCardProps {
  product: Product
  variant?: "default" | "compact" | "horizontal"
}

export function ProductCard({ product, variant = "default" }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [showAlert, setShowAlert] = useState(false)
  const lowestPrice = getLowestPrice(product.prices)

  useEffect(() => {
    setIsWishlisted(isProductWishlisted(product.id))
  }, [product.id])

  const handleWishlistToggle = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id)
      setIsWishlisted(false)
    } else {
      addToWishlist(product.id)
      setIsWishlisted(true)
    }
  }
  const discount = lowestPrice ? getDiscountPercentage(lowestPrice.originalPrice, lowestPrice.price) : 0
  const savings = calculateSavings(product.prices)

  if (variant === "horizontal") {
    return (
      <Card className="group overflow-hidden border border-border bg-card hover:border-primary/50 transition-all duration-300">
        <div className="flex flex-col sm:flex-row">
          <div className="relative w-full sm:w-48 aspect-square sm:aspect-auto shrink-0 overflow-hidden bg-muted">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/placeholder.jpg'; }}
            />
            {discount > 0 && (
              <Badge className="absolute top-3 left-3 bg-destructive text-destructive-foreground">
                <TrendingDown className="h-3 w-3 mr-1" />
                {discount}% OFF
              </Badge>
            )}
          </div>
          <CardContent className="flex-1 p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs text-muted-foreground">{product.brand}</p>
                  <Link href={`/product/${product.id}`}>
                    <h3 className="font-semibold hover:text-primary transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                  </Link>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0"
                  onClick={handleWishlistToggle}
                >
                  <Heart
                    className={`h-5 w-5 ${
                      isWishlisted ? "fill-primary text-primary" : "text-muted-foreground"
                    }`}
                  />
                </Button>
              </div>
              <div className="flex items-center gap-1 mt-2">
                <Star className="h-4 w-4 fill-warning text-warning" />
                <span className="text-sm font-medium">{product.rating}</span>
                <span className="text-xs text-muted-foreground">
                  ({product.reviewCount.toLocaleString()} reviews)
                </span>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between">
              {lowestPrice && (
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-primary">
                    {formatPrice(lowestPrice.price)}
                  </span>
                  {discount > 0 && (
                    <span className="text-sm text-muted-foreground line-through">
                      {formatPrice(lowestPrice.originalPrice)}
                    </span>
                  )}
                </div>
              )}
              <div className="flex gap-2">
                <Link href={`/product/${product.id}`}>
                  <Button variant="outline" size="sm">
                    Compare
                  </Button>
                </Link>
                <Button size="sm">
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </div>
      </Card>
    )
  }

  return (
    <Card className="group overflow-hidden border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/placeholder.jpg'; }}
        />
        
        {/* Wishlist & Alert buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={handleWishlistToggle}
                  className={`h-9 w-9 rounded-full backdrop-blur flex items-center justify-center transition-all ${
                    isWishlisted 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-background/80 hover:bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Heart className={`h-5 w-5 ${isWishlisted ? "fill-current" : ""}`} />
                </button>
              </TooltipTrigger>
              <TooltipContent side="left">
                <p>{isWishlisted ? "Remove from wishlist" : "Add to wishlist"}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={() => setShowAlert(!showAlert)}
                  className={`h-9 w-9 rounded-full backdrop-blur flex items-center justify-center transition-all ${
                    showAlert 
                      ? "bg-warning text-warning-foreground" 
                      : "bg-background/80 hover:bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Bell className={`h-4 w-4 ${showAlert ? "fill-current" : ""}`} />
                </button>
              </TooltipTrigger>
              <TooltipContent side="left">
                <p>{showAlert ? "Alert enabled" : "Set price alert"}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {discount > 0 && (
            <Badge className="bg-destructive text-destructive-foreground shadow-lg">
              <TrendingDown className="h-3 w-3 mr-1" />
              {discount}% OFF
            </Badge>
          )}
          {product.isTrending && (
            <Badge variant="secondary" className="shadow-lg gap-1">
              <Flame className="h-3 w-3 text-orange-500" />
              Hot
            </Badge>
          )}
        </div>

        {/* Quick savings indicator */}
        {savings > 0 && (
          <div className="absolute bottom-3 left-3 right-3">
            <div className="px-3 py-1.5 rounded-lg bg-success/90 text-success-foreground text-xs font-medium backdrop-blur">
              Save up to {formatPrice(savings)} comparing prices
            </div>
          </div>
        )}
      </div>

      <CardContent className="p-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground">{product.brand}</p>
            <div className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-warning text-warning" />
              <span className="text-xs font-medium">{product.rating}</span>
            </div>
          </div>
          <Link href={`/product/${product.id}`}>
            <h3 className="font-semibold text-sm line-clamp-2 hover:text-primary transition-colors leading-snug">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-4 space-y-3">
          {lowestPrice && (
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-primary">
                {formatPrice(lowestPrice.price)}
              </span>
              {discount > 0 && (
                <span className="text-sm text-muted-foreground line-through">
                  {formatPrice(lowestPrice.originalPrice)}
                </span>
              )}
            </div>
          )}

          {/* Platform indicator */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Best price:</span>
            <div
              className="text-xs font-medium px-2 py-1 rounded-full"
              style={{ 
                backgroundColor: `${platforms[lowestPrice?.platform || "amazon"].color}15`,
                color: platforms[lowestPrice?.platform || "amazon"].color
              }}
            >
              {platforms[lowestPrice?.platform || "amazon"].name}
            </div>
            {product.prices.length > 1 && (
              <span className="text-xs text-muted-foreground">
                +{product.prices.length - 1} more
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-1">
            <Link href={`/product/${product.id}`} className="flex-1">
              <Button variant="outline" className="w-full" size="sm">
                Compare Prices
              </Button>
            </Link>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button size="sm" className="shrink-0 shadow-lg shadow-primary/25">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Buy on {platforms[lowestPrice?.platform || "amazon"].name}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
