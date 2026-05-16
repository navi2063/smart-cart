"use client"

import { useEffect, useState } from "react"
import { Zap, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"

const deals = [
  "iPhone 15 Pro - Save up to 12% on Flipkart",
  "Sony WH-1000XM5 - Lowest price ever on Amazon",
  "MacBook Air M3 - Flash sale ends in 2 hours",
  "PlayStation 5 - Back in stock with 10% off",
  "Galaxy S24 Ultra - Price dropped by Rs.13,000"
]

export function DealsStrip() {
  const [currentDeal, setCurrentDeal] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDeal((prev) => (prev + 1) % deals.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-gradient-to-r from-primary via-primary to-primary/90 text-primary-foreground overflow-hidden">
      <div className="container mx-auto px-4">
        <Link href="/deals" className="flex items-center justify-center gap-3 py-2.5 text-sm font-medium group">
          <div className="flex items-center gap-2 shrink-0">
            <Zap className="h-4 w-4" />
            <span className="hidden sm:inline">Hot Deal:</span>
          </div>
          <div className="relative h-5 overflow-hidden flex-1 max-w-xl">
            {deals.map((deal, index) => (
              <div
                key={deal}
                className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
                  index === currentDeal 
                    ? "translate-y-0 opacity-100" 
                    : index === (currentDeal - 1 + deals.length) % deals.length
                      ? "-translate-y-full opacity-0"
                      : "translate-y-full opacity-0"
                }`}
              >
                <span className="truncate">{deal}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1 shrink-0 opacity-80 group-hover:opacity-100 transition-opacity">
            <span className="hidden sm:inline text-xs">View All</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </Link>
      </div>
    </div>
  )
}
