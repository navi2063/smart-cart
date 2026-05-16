"use client"

import Link from "next/link"
import { Smartphone, Shirt, Home, Sparkles, Dumbbell, BookOpen, ArrowRight } from "lucide-react"
import { categories } from "@/lib/data"

const iconMap: Record<string, React.ReactNode> = {
  Smartphone: <Smartphone className="h-6 w-6" />,
  Shirt: <Shirt className="h-6 w-6" />,
  Home: <Home className="h-6 w-6" />,
  Sparkles: <Sparkles className="h-6 w-6" />,
  Dumbbell: <Dumbbell className="h-6 w-6" />,
  BookOpen: <BookOpen className="h-6 w-6" />,
}

const colorMap: Record<string, string> = {
  electronics: "from-blue-500 to-cyan-500",
  fashion: "from-pink-500 to-rose-500",
  home: "from-amber-500 to-orange-500",
  beauty: "from-fuchsia-500 to-purple-500",
  sports: "from-emerald-500 to-teal-500",
  books: "from-indigo-500 to-violet-500",
}

export function CategorySection() {
  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Browse Categories</h2>
            <p className="text-muted-foreground mt-1">
              Find the best deals across popular categories
            </p>
          </div>
          <Link
            href="/search"
            className="text-sm font-medium text-primary hover:underline hidden md:flex items-center gap-1 group"
          >
            View All
            <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              href={`/search?category=${category.id}`}
              className="group relative flex flex-col items-center gap-3 p-6 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 overflow-hidden"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Background glow on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${colorMap[category.id]} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
              
              <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${colorMap[category.id]} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                {iconMap[category.icon]}
              </div>
              <span className="font-medium text-sm text-center relative">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
