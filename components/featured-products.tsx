"use client"

import Link from "next/link"
import { ProductCard } from "@/components/product-card"
import { products } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Flame } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface FeaturedProductsProps {
  title: string
  description?: string
  filter?: "featured" | "trending" | "all"
  limit?: number
}

export function FeaturedProducts({ 
  title, 
  description, 
  filter = "all",
  limit = 8 
}: FeaturedProductsProps) {
  const filteredProducts = products
    .filter((p) => {
      if (filter === "featured") return p.isFeatured
      if (filter === "trending") return p.isTrending
      return true
    })
    .slice(0, limit)

  const Icon = filter === "trending" ? Flame : Sparkles
  const iconColor = filter === "trending" ? "text-orange-500" : "text-primary"

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="flex items-start gap-3">
            <div className={`h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 ${filter === "trending" ? "bg-orange-500/10" : ""}`}>
              <Icon className={`h-5 w-5 ${iconColor}`} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
                {filter === "trending" && (
                  <Badge variant="secondary" className="gap-1">
                    <Flame className="h-3 w-3 text-orange-500" />
                    Hot
                  </Badge>
                )}
              </div>
              {description && (
                <p className="text-muted-foreground mt-1">{description}</p>
              )}
            </div>
          </div>
          <Link href="/search" className="hidden sm:block">
            <Button variant="outline" className="group gap-2">
              View All
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <div 
              key={product.id}
              className="animate-in fade-in slide-in-from-bottom-4 duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link href="/search">
            <Button variant="outline" className="w-full gap-2">
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
