"use client"

import { Bell, LineChart, Heart, Filter, ExternalLink, Moon, Brain, Zap, Shield, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const features = [
  {
    icon: LineChart,
    title: "Price History",
    description: "Track price changes over time with detailed graphs and historical data.",
    color: "from-blue-500 to-cyan-500",
    href: "/trending"
  },
  {
    icon: Bell,
    title: "Price Alerts",
    description: "Get instant notifications when prices drop on your favorite products.",
    color: "from-amber-500 to-orange-500",
    href: "/alerts"
  },
  {
    icon: Heart,
    title: "Wishlist",
    description: "Save products to your wishlist and track them all in one place.",
    color: "from-pink-500 to-rose-500",
    href: "/wishlist"
  },
  {
    icon: Filter,
    title: "Smart Filters",
    description: "Filter by price range, brand, ratings, and platform availability.",
    color: "from-violet-500 to-purple-500",
    href: "/search"
  },
  {
    icon: ExternalLink,
    title: "Direct Buy",
    description: "Jump directly to the best deal with one click - no middleman.",
    color: "from-emerald-500 to-teal-500",
    href: "/deals"
  },
  {
    icon: Moon,
    title: "Dark Mode",
    description: "Easy on the eyes with beautiful dark mode support.",
    color: "from-slate-500 to-zinc-500",
    href: "/signup"
  },
  {
    icon: Brain,
    title: "AI Recommendations",
    description: "Get personalized product suggestions powered by smart algorithms.",
    color: "from-fuchsia-500 to-pink-500",
    href: "/search"
  },
  {
    icon: Zap,
    title: "Real-time Updates",
    description: "Prices updated every hour from all major e-commerce platforms.",
    color: "from-yellow-500 to-amber-500",
    href: "/deals"
  }
]

export function FeaturesSection() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute left-0 right-0 bottom-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-secondary/50 text-xs font-medium mb-4">
            <Shield className="h-3 w-3 text-primary" />
            Trusted by 1M+ users
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-balance">
            Everything You Need to{" "}
            <span className="text-primary">Shop Smarter</span>
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            Powerful features designed to help you find the best deals and never overpay again.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Link
              key={feature.title}
              href={feature.href}
              className="group relative cursor-pointer p-6 rounded-2xl border border-border bg-card hover:bg-card/80 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/30"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Icon */}
              <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-6 w-6" />
              </div>
              
              {/* Content */}
              <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              {/* Hover arrow */}
              <div className="absolute bottom-6 right-6 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                <ArrowRight className="h-5 w-5 text-primary" />
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 rounded-2xl border border-border bg-card/50">
            <div className="text-left">
              <h3 className="font-semibold">Ready to start saving?</h3>
              <p className="text-sm text-muted-foreground">
                Join millions of smart shoppers today.
              </p>
            </div>
            <Link href="/signup">
              <Button size="lg" className="gap-2 shadow-lg shadow-primary/25">
                Get Started Free
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
