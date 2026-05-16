"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { products, getLowestPrice, getDiscountPercentage, formatPrice, categories } from "@/lib/data"
import { Flame, Clock, Zap, TrendingDown, Percent, ArrowRight, Timer, Sparkles, Gift } from "lucide-react"

export default function DealsPage() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 5,
    minutes: 23,
    seconds: 45
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev
        seconds--
        if (seconds < 0) {
          seconds = 59
          minutes--
          if (minutes < 0) {
            minutes = 59
            hours--
            if (hours < 0) {
              hours = 23
            }
          }
        }
        return { hours, minutes, seconds }
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Sort products by discount percentage
  const sortedByDiscount = [...products].sort((a, b) => {
    const discountA = getDiscountPercentage(
      getLowestPrice(a.prices)?.originalPrice || 0,
      getLowestPrice(a.prices)?.price || 0
    )
    const discountB = getDiscountPercentage(
      getLowestPrice(b.prices)?.originalPrice || 0,
      getLowestPrice(b.prices)?.price || 0
    )
    return discountB - discountA
  })

  const flashDeals = sortedByDiscount.slice(0, 4)
  const totalSavings = sortedByDiscount.reduce((acc, product) => {
    const lowest = getLowestPrice(product.prices)
    return acc + (lowest ? lowest.originalPrice - lowest.price : 0)
  }, 0)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border">
          <div className="absolute inset-0 bg-gradient-to-b from-destructive/10 via-background to-background" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,_hsl(var(--destructive))_0%,_transparent_50%)] opacity-20" />
          
          <div className="container mx-auto px-4 py-16 relative">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 border border-destructive/20 text-destructive font-medium mb-6 animate-pulse">
                <Flame className="h-4 w-4" />
                <span>Flash Sale is Live</span>
                <Flame className="h-4 w-4" />
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-4 text-balance">
                Today&apos;s Best{" "}
                <span className="text-destructive">Deals</span>
              </h1>
              <p className="text-lg text-muted-foreground text-pretty max-w-xl mx-auto">
                Hand-picked products with massive discounts. Save up to 30% across all platforms.
              </p>

              {/* Countdown Timer */}
              <div className="mt-8 inline-flex items-center gap-3 p-4 rounded-2xl bg-card border border-border">
                <Timer className="h-5 w-5 text-destructive" />
                <span className="text-sm text-muted-foreground">Flash deals end in:</span>
                <div className="flex items-center gap-2">
                  {[
                    { value: timeLeft.hours, label: "H" },
                    { value: timeLeft.minutes, label: "M" },
                    { value: timeLeft.seconds, label: "S" },
                  ].map((item, i) => (
                    <div key={item.label} className="flex items-center gap-2">
                      <div className="bg-destructive text-destructive-foreground px-3 py-2 rounded-lg font-mono font-bold text-xl min-w-[3rem] text-center">
                        {String(item.value).padStart(2, "0")}
                      </div>
                      {i < 2 && <span className="text-xl font-bold text-muted-foreground">:</span>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-10 max-w-lg mx-auto">
                {[
                  { icon: Gift, value: sortedByDiscount.length, label: "Deals Available" },
                  { icon: Percent, value: "30%", label: "Max Discount" },
                  { icon: TrendingDown, value: formatPrice(totalSavings), label: "Total Savings" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <stat.icon className="h-4 w-4 text-primary" />
                      <span className="text-xl font-bold">{stat.value}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Flash Deals */}
        <section className="py-12 bg-gradient-to-b from-destructive/5 to-transparent">
          <div className="container mx-auto px-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-2xl bg-destructive/10 flex items-center justify-center">
                  <Zap className="h-6 w-6 text-destructive" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl font-bold">Flash Deals</h2>
                    <Badge variant="destructive" className="animate-pulse">
                      Limited Time
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Biggest discounts, limited stock</p>
                </div>
              </div>
              <Button variant="outline" className="gap-2">
                View All Flash Deals
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {flashDeals.map((product, index) => (
                <div 
                  key={product.id}
                  className="animate-in fade-in slide-in-from-bottom-4 duration-500"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Category Deals */}
        <section className="py-12 border-t border-border">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Deals by Category</h2>
                <p className="text-sm text-muted-foreground">Find deals in your favorite categories</p>
              </div>
            </div>

            <Tabs defaultValue="all" className="w-full">
              <TabsList className="w-full justify-start overflow-x-auto flex-nowrap mb-8 bg-transparent gap-2 h-auto p-0">
                <TabsTrigger 
                  value="all" 
                  className="rounded-full px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  All Categories
                </TabsTrigger>
                {categories.map((cat) => (
                  <TabsTrigger 
                    key={cat.id} 
                    value={cat.id}
                    className="rounded-full px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground whitespace-nowrap"
                  >
                    {cat.name}
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="all">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {sortedByDiscount.map((product, index) => (
                    <div 
                      key={product.id}
                      className="animate-in fade-in slide-in-from-bottom-4 duration-500"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>
              </TabsContent>

              {categories.map((cat) => (
                <TabsContent key={cat.id} value={cat.id}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {sortedByDiscount
                      .filter((p) => p.category === cat.id)
                      .map((product, index) => (
                        <div 
                          key={product.id}
                          className="animate-in fade-in slide-in-from-bottom-4 duration-500"
                          style={{ animationDelay: `${index * 50}ms` }}
                        >
                          <ProductCard product={product} />
                        </div>
                      ))}
                  </div>
                  {sortedByDiscount.filter((p) => p.category === cat.id).length === 0 && (
                    <div className="text-center py-12 text-muted-foreground">
                      <p>No deals available in this category right now.</p>
                    </div>
                  )}
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 border-t border-border bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-2xl font-bold mb-2">Never Miss a Deal</h2>
              <p className="text-muted-foreground mb-6">
                Set price alerts and get notified when your favorite products go on sale.
              </p>
              <Button size="lg" className="gap-2">
                <Zap className="h-4 w-4" />
                Set Up Price Alerts
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
