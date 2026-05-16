"use client"

import { SearchBar } from "@/components/search-bar"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Shield, Zap, Bell, Sparkles, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,_var(--primary)_0%,_transparent_50%)] opacity-[0.15]" />
      
      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(var(--foreground) 1px, transparent 1px),
                           linear-gradient(90deg, var(--foreground) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Floating elements */}
      <div className="absolute top-20 left-[10%] w-72 h-72 bg-primary/10 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-20 right-[10%] w-96 h-96 bg-primary/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="container mx-auto px-4 py-20 md:py-28 relative">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-sm font-medium text-primary animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Sparkles className="h-4 w-4" />
            <span>AI-Powered Price Comparison</span>
            <span className="px-2 py-0.5 bg-primary text-primary-foreground text-xs rounded-full">New</span>
          </div>
          
          {/* Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
            Find the{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-primary">Best Deals</span>
              <span className="absolute -bottom-2 left-0 right-0 h-4 bg-primary/20 -skew-x-3" />
            </span>
            <br />
            <span className="text-muted-foreground">Across All Platforms</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            Compare prices from Amazon, Flipkart, Myntra and 50+ more stores. 
            Get instant alerts when prices drop and never overpay again.
          </p>

          {/* Search */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
            <SearchBar size="large" className="max-w-2xl mx-auto" />
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700">
            <Link href="/deals">
              <Button size="lg" className="gap-2 shadow-lg shadow-primary/25">
                <Zap className="h-4 w-4" />
                Today&apos;s Best Deals
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/trending">
              <Button size="lg" variant="outline" className="gap-2">
                <TrendingUp className="h-4 w-4" />
                Trending Products
              </Button>
            </Link>
          </div>

          {/* Features */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 pt-6 text-sm text-muted-foreground animate-in fade-in slide-in-from-bottom-4 duration-700 delay-[900ms]">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                <TrendingUp className="h-4 w-4 text-primary" />
              </div>
              <span>Price History</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                <Bell className="h-4 w-4 text-primary" />
              </div>
              <span>Price Alerts</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                <Shield className="h-4 w-4 text-primary" />
              </div>
              <span>100% Free</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-[1100ms]">
          {[
            { value: "50+", label: "Platforms", color: "text-primary" },
            { value: "10M+", label: "Products", color: "text-chart-2" },
            { value: "5M+", label: "Daily Searches", color: "text-chart-3" },
            { value: "98%", label: "Savings Found", color: "text-success" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="group relative text-center p-6 rounded-2xl border border-border bg-card/50 backdrop-blur hover:border-primary/50 hover:bg-card transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className={`text-3xl md:text-4xl font-bold ${stat.color} relative`}>
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground mt-1 relative">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Platform logos */}
        <div className="mt-16 text-center animate-in fade-in slide-in-from-bottom-4 duration-700 delay-[1300ms]">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-6">Compare prices from</p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
            {["Amazon", "Flipkart", "Myntra", "Croma", "Reliance Digital"].map((platform) => (
              <div key={platform} className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors cursor-default">
                {platform}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
