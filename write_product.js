const fs = require('fs');

// The complete product page content
const content = `"use client"

import { use, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PriceComparisonTable } from "@/components/price-comparison-table"
import { PriceHistoryChart } from "@/components/price-history-chart"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { getProductById, getProducts } from "@/lib/api"
import {
  getLowestPrice,
  formatPrice,
  getDiscountPercentage,
  platforms,
  calculateSavings,
  Product,
} from "@/lib/data"
import {
  addToWishlistSupabase,
  removeFromWishlistSupabase,
  isProductWishlistedSupabase,
} from "@/lib/wishlist"
import { createAlert } from "@/lib/alerts"
import {
  Star, Heart, Bell, Share2, ExternalLink, TrendingDown,
  Check, ChevronLeft, Package, Shield, Truck, Clock,
  Sparkles, Copy, CheckCircle2, AlertCircle, Zap,
} from "lucide-react"
import {
  Tooltip, TooltipContent, TooltipProvider, TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog"
import { useToast } from "@/components/ui/use-toast"

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { toast } = useToast()
  const [product, setProduct] = useState<Product | null>(null)
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [alertEnabled, setAlertEnabled] = useState(false)
  const [alertPrice, setAlertPrice] = useState("")
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    async function load() {
      setLoading(true)
      const [p, all] = await Promise.all([getProductById(id), getProducts()])
      setProduct(p)
      if (p) {
        setRelatedProducts(all.filter((item) => item.id !== p.id && item.category === p.category).slice(0, 4))
        setIsWishlisted(await isProductWishlistedSupabase(id))
      }
      setLoading(false)
    }
    load()
  }, [id])

  const handleWishlistToggle = async () => {
    if (isWishlisted) {
      await removeFromWishlistSupabase(id)
      setIsWishlisted(false)
      toast({ title: "Removed from wishlist" })
    } else {
      await addToWishlistSupabase(id)
      setIsWishlisted(true)
      toast({ title: "Added to wishlist" })
    }
  }

  const handleSetAlert = async () => {
    const target = parseInt(alertPrice, 10)
    if (isNaN(target) || target <= 0) {
      toast({ title: "Invalid target price", variant: "destructive" })
      return
    }
    const success = await createAlert(id, target)
    if (success) {
      setAlertEnabled(true)
      setAlertPrice("")
      toast({ title: "Price alert set!" })
    } else {
      toast({ title: "Failed to set alert", variant: "destructive" })
    }
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="animate-spin h-10 w-10 border-2 border-primary border-t-transparent rounded-full" />
        </main>
        <Footer />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <AlertCircle className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h1 className="text-2xl font-bold mb-2">Product Not Found</h1>
            <p className="text-muted-foreground mb-6">The product you&apos;re looking for doesn&apos;t exist.</p>
            <Link href="/search"><Button>Browse Products</Button></Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const lowestPrice = getLowestPrice(product.prices)
  const discount = lowestPrice ? getDiscountPercentage(lowestPrice.originalPrice, lowestPrice.price) : 0
  const savings = lowestPrice ? lowestPrice.originalPrice - lowestPrice.price : 0
  const totalSavings = calculateSavings(product.prices)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <div className="mb-6 flex items-center justify-between">
            <Link href="/search" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ChevronLeft className="h-4 w-4 mr-1" />
              Back to Search
            </Link>
            <div className="flex items-center gap-2">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" onClick={handleCopyLink}>
                      {copied ? <CheckCircle2 className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>{copied ? "Copied!" : "Copy link"}</TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <Button variant="ghost" size="icon"><Share2 className="h-4 w-4" /></Button>
            </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
            {/* Product Image */}
            <div className="space-y-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted border border-border group">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority
                  onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/placeholder.jpg'; }}
                />
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {discount > 0 && (
                    <Badge className="bg-destructive text-destructive-foreground text-sm px-3 py-1 shadow-lg">
                      <TrendingDown className="h-4 w-4 mr-1" />
                      {discount}% OFF
                    </Badge>
                  )}
                  {product.isTrending && (
                    <Badge variant="secondary" className="shadow-lg">
                      <Zap className="h-3 w-3 mr-1 text-orange-500" />
                      Trending
                    </Badge>
                  )}
                </div>
                <div className="absolute top-4 right-4">
                  <Button
                    size="icon"
                    variant={isWishlisted ? "default" : "secondary"}
                    className="rounded-full shadow-lg"
                    onClick={handleWishlistToggle}
                  >
                    <Heart className={\\`h-4 w-4 \\${isWishlisted ? "fill-current" : ""}\\`} />
                  </Button>
                </div>
                {totalSavings > 0 && (
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="px-4 py-2 rounded-xl bg-success/90 text-success-foreground text-sm font-medium backdrop-blur shadow-lg">
                      <Sparkles className="h-4 w-4 inline mr-2" />
                      Save up to {formatPrice(totalSavings)} by comparing prices
                    </div>
                )}
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[{ icon: Shield, label: "Verified Prices" }, { icon: Clock, label: "Updated Hourly" }, { icon: TrendingDown, label: "Price Tracking" }].map((item) => (
                  <div key={item.label} className="flex flex-col items-center gap-1 p-3 rounded-xl border border-border bg-card text-center">
                    <item.icon className="h-5 w-5 text-primary" />
                    <span className="text-xs text-muted-foreground">{item.label}</span>
                  </div>
                ))}
              </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline" className="text-xs">{product.brand}</Badge>
                  <Badge variant="outline" className="text-xs capitalize">{product.category}</Badge>
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-balance leading-tight">{product.name}</h1>
                <div className="flex items-center gap-3 mt-4">
                  <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-warning/10">
                    <Star className="h-5 w-5 fill-warning text-warning" />
                    <span className="font-bold">{product.rating}</span>
                  </div>
                  <span className="text-muted-foreground">{product.reviewCount.toLocaleString()} reviews</span>
                  <span className="text-muted-foreground">|</span>
                  <span className="text-primary font-medium">{product.prices.filter(p => p.inStock).length} stores in stock</span>
                </div>

              {lowestPrice && (
                <Card className="border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-transparent overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm text-muted-foreground">Best Price</span>
                          <Badge variant="secondary" className="text-xs">Lowest</Badge>
                        </div>
                        <div className="flex items-baseline gap-3">
                          <span className="text-4xl font-bold text-primary">{formatPrice(lowestPrice.price)}</span>
                          {discount > 0 && <span className="text-lg text-muted-foreground line-through">{formatPrice(lowestPrice.originalPrice)}</span>}
                        </div>
                        {savings > 0 && <p className="text-sm text-success font-medium mt-1">You save {formatPrice(savings)} ({discount}% off)</p>}
                      </div>
                      <div className="text-center px-4 py-3 rounded-xl" style={{ backgroundColor: \\`\\${platforms[lowestPrice.platform].color}15\\`, border: \\`1px solid \\${platforms[lowestPrice.platform].color}30\\` }}>
                        <p className="text-xs text-muted-foreground mb-1">Available on</p>
                        <p className="font-bold text-lg" style={{ color: platforms[lowestPrice.platform].color }}>{platforms[lowestPrice.platform].name}</p>
                      </div>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6 p-3 rounded-lg bg-background/50">
                      <div className="flex items-center gap-2"><Truck className="h-4 w-4 text-primary" /><span>Delivery in <strong>{lowestPrice.deliveryDays} days</strong></span></div>
                      <div className="h-4 w-px bg-border" />
                      {lowestPrice.inStock ? (
                        <div className="flex items-center gap-2"><Package className="h-4 w-4 text-success" /><span className="text-success font-medium">In Stock</span></div>
                      ) : (
                        <div className="flex items-center gap-2"><Package className="h-4 w-4 text-destructive" /><span className="text-destructive">Out of Stock</span></div>
                      )}
                    </div>

                    <Button className="w-full" size="lg" asChild>
                      <a href={lowestPrice.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Buy Now on {platforms[lowestPrice.platform].name}
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              )}

              <div className="flex gap-3">
                <Button variant={isWishlisted ? "default" : "outline"} className="flex-1" onClick={handleWishlistToggle}>
                  <Heart className={\\`h-4 w-4 mr-2 \\${isWishlisted ? "fill-current" : ""}\\`} />
                  {isWishlisted ? "Wishlisted" : "Add to Wishlist"}
                </Button>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant={alertEnabled ? "default" : "outline"} className="flex-1">
                      <Bell className={\\`h-4 w-4 mr-2 \\${alertEnabled ? "fill-current" : ""}\\`} />
                      {alertEnabled ? "Alert Set" : "Price Alert"}
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Set Price Alert</DialogTitle>
                      <DialogDescription>Get notified when the price drops to your target.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 pt-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Target Price</label>
                        <Input type="number" placeholder={\\`Current: \\${lowestPrice ? formatPrice(lowestPrice.price) : "N/A"}\\`} value={alertPrice} onChange={(e) => setAlertPrice(e.target.value)} />
                        <p className="text-xs text-muted-foreground mt-1">We&apos;ll notify you when the price drops below this amount.</p>
                      </div>
                      <Button className="w-full" onClick={handleSetAlert}>
                        <Bell className="h-4 w-4 mr-2" />
                        Set Alert
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" />Key Features</h3>
                <div className="grid grid-cols-2 gap-2">
                  {product.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm p-2 rounded-lg bg-secondary/50">
                      <Check className="h-4 w-4 text-primary shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
            </div>

          <Tabs defaultValue="prices" className="mb-12">
            <TabsList className="w-full justify-start border-b border-border rounded-none bg-transparent h-auto p-0 gap-4">
              <TabsTrigger value="prices" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 pb-3">Price Comparison</TabsTrigger>
              <TabsTrigger value="history" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 pb-3">Price History</TabsTrigger>
              <TabsTrigger value="description" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 pb-3">Description</TabsTrigger>
            </TabsList>

            <TabsContent value="prices" className="mt-6">
              <Card>
                <CardHeader><CardTitle className="flex items-center gap-2"><TrendingDown className="h-5 w-5 text-primary" />Compare Prices Across Platforms</CardTitle></CardHeader>
                <CardContent><PriceComparisonTable prices={product.prices} /></CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history" className="mt-6">
              <Card>
                <CardHeader><CardTitle className="flex items-center gap-2"><Clock className="h-5 w-5 text-primary" />Price History (Last 3 Months)</CardTitle></CardHeader>
                <CardContent><PriceHistoryChart priceHistory={product.priceHistory} /></CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="description" className="mt-6">
              <Card>
                <CardHeader><CardTitle>Product Description</CardTitle></CardHeader>
                <CardContent><p className="text-muted-foreground leading-relaxed">{product.description}</p></CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {relatedProducts.length > 0 && (
            <section className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Related Products</h2>
                <Link href={\\`/search?category=\\${product.category}\\`}><Button variant="outline" size="sm">View All</Button></Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((p) => (<ProductCard key={p.id} product={p} />))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
`;

// Fix escaped template literals back to real ones
const fixed = content
  .replace(/\\\\`/g, '`')
  .replace(/\\\\\\$/g, '$');

fs.writeFileSync('app/product/[id]/page.tsx', fixed, 'utf8');
console.log('Product page written successfully');
`;
