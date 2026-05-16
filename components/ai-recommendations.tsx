"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Brain, Sparkles, TrendingDown, ArrowRight, RefreshCw } from "lucide-react"
import { products, getLowestPrice, formatPrice, getDiscountPercentage, platforms } from "@/lib/data"

interface Recommendation {
  product: typeof products[0]
  reason: string
  savingsPercentage: number
}

export function AIRecommendations() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const generateRecommendations = () => {
    setIsLoading(true)
    
    // Simulate AI processing
    setTimeout(() => {
      const reasons = [
        "Price dropped 15% in the last week",
        "Trending in your area with best price ever",
        "Similar users saved big on this",
        "Flash sale ending soon",
        "Price at all-time low",
        "Best seller with highest discount"
      ]

      const recs = products
        .slice(0, 4)
        .map((product, index) => ({
          product,
          reason: reasons[index % reasons.length],
          savingsPercentage: Math.floor(Math.random() * 20) + 10
        }))
      
      setRecommendations(recs)
      setIsLoading(false)
    }, 800)
  }

  useEffect(() => {
    generateRecommendations()
  }, [])

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center shadow-lg shadow-primary/25">
              <Brain className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl md:text-3xl font-bold">AI Picks For You</h2>
                <Badge variant="secondary" className="gap-1">
                  <Sparkles className="h-3 w-3" />
                  Smart
                </Badge>
              </div>
              <p className="text-muted-foreground text-sm">
                Personalized recommendations based on trending products and best deals
              </p>
            </div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={generateRecommendations}
            disabled={isLoading}
            className="gap-2"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>

        {/* Recommendations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommendations.map((rec, index) => {
            const lowestPrice = getLowestPrice(rec.product.prices)
            const discount = lowestPrice ? getDiscountPercentage(lowestPrice.originalPrice, lowestPrice.price) : 0

            return (
                <Card 
                  key={rec.product.id} 
                  className="group overflow-hidden border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 animate-in slide-in-from-bottom-4 duration-700"
                  style={{ 
                    WebkitAnimationDelay: `${index * 100}ms`,
                    animationDelay: `${index * 100}ms`
                  }}
                >
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <Image
                    src={rec.product.image}
                    alt={rec.product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/placeholder.jpg'; }}
                  />
                  {/* AI Badge */}
                  <div className="absolute top-3 left-3 right-3">
                    <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-background/90 backdrop-blur text-xs font-medium w-fit">
                      <Sparkles className="h-3 w-3 text-primary" />
                      <span className="text-foreground">{rec.reason}</span>
                    </div>
                  </div>
                  {discount > 0 && (
                    <Badge className="absolute bottom-3 left-3 bg-destructive text-destructive-foreground">
                      <TrendingDown className="h-3 w-3 mr-1" />
                      {discount}% OFF
                    </Badge>
                  )}
                </div>
                <CardContent className="p-4">
                  <p className="text-xs text-muted-foreground">{rec.product.brand}</p>
                <Link href={`/product/${rec.product.id}`}>
                    <h3 className={cn(
                      "font-semibold text-sm mt-1 hover:text-primary transition-colors overflow-hidden h-[3rem] leading-[1.25rem] truncate",
                      "hover:truncate"
                    )}>
                      {rec.product.name}
                    </h3>
                  </Link>
                  
                  {lowestPrice && (
                    <div className="mt-3 flex items-center justify-between">
                      <div>
                        <span className="text-lg font-bold text-primary">
                          {formatPrice(lowestPrice.price)}
                        </span>
                        {discount > 0 && (
                          <span className="text-xs text-muted-foreground line-through ml-2">
                            {formatPrice(lowestPrice.originalPrice)}
                          </span>
                        )}
                      </div>
                      <span
                        className={cn(
                          "text-xs font-medium px-2 py-0.5 rounded",
                          `bg-[${platforms[lowestPrice.platform].color}15] text-[${platforms[lowestPrice.platform].color}]`
                        )}
                      >
                        {platforms[lowestPrice.platform].name}
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* CTA */}
        <div className="mt-8 text-center">
          <Link href="/search">
            <Button variant="outline" className="gap-2">
              View All Recommendations
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
