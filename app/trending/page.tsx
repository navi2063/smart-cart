"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { Badge } from "@/components/ui/badge"
import { products } from "@/lib/data"
import { TrendingUp, Sparkles, Users } from "lucide-react"

export default function TrendingPage() {
  // Get trending products
  const trendingProducts = products.filter((p) => p.isTrending)
  const popularProducts = [...products].sort((a, b) => b.reviewCount - a.reviewCount)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/10 to-background border-b border-border py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <Badge className="mb-4 px-4 py-1.5">
                <TrendingUp className="h-3 w-3 mr-1" />
                Trending Now
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
                What Everyone&apos;s Buying
              </h1>
              <p className="text-lg text-muted-foreground text-pretty">
                Discover the most searched and compared products right now.
                See what other smart shoppers are tracking.
              </p>
            </div>
          </div>
        </section>

        {/* Trending Products */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 mb-8">
              <Sparkles className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold">Trending Products</h2>
              <Badge variant="secondary" className="ml-2">
                {trendingProducts.length} items
              </Badge>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {trendingProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Most Popular */}
        <section className="py-12 border-t border-border">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 mb-8">
              <Users className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold">Most Reviewed</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {popularProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
