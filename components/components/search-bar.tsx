"use client"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Sparkles, Clock, TrendingUp, X, ArrowRight } from "lucide-react"
import { products } from "@/lib/data"

interface SearchBarProps {
  size?: "default" | "large"
  className?: string
}

export function SearchBar({ size = "default", className }: SearchBarProps) {
  const [query, setQuery] = useState("")
  const [isFocused, setIsFocused] = useState(false)
  const [suggestions, setSuggestions] = useState<typeof products>([])
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  const popularSearches = [
    "iPhone 15 Pro",
    "MacBook Air",
    "Sony Headphones",
    "Samsung TV"
  ]

  const recentSearches = [
    "PlayStation 5",
    "Apple Watch"
  ]

  useEffect(() => {
    if (query.trim().length > 1) {
      const filtered = products.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.brand.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
      setSuggestions(filtered)
    } else {
      setSuggestions([])
    }
  }, [query])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`)
      setIsFocused(false)
    }
  }

  const handleSuggestionClick = (productId: string) => {
    router.push(`/product/${productId}`)
    setIsFocused(false)
    setQuery("")
  }

  if (size === "large") {
    return (
      <div className={`relative ${className}`}>
        <form onSubmit={handleSearch}>
          <div className="relative flex items-center">
            <Search className="absolute left-5 h-5 w-5 text-muted-foreground z-10" />
            <Input
              ref={inputRef}
              type="text"
              placeholder="Search for any product to compare prices..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 200)}
              className="h-14 pl-14 pr-36 text-lg rounded-2xl border-2 border-border bg-card focus:border-primary shadow-lg shadow-primary/5 transition-all"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-36 p-1 hover:bg-secondary rounded-full transition-colors"
              >
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            )}
            <Button
              type="submit"
              className="absolute right-2 h-10 px-6 rounded-xl shadow-lg shadow-primary/25"
            >
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
          </div>
        </form>

        {/* Dropdown */}
        {isFocused && (
          <div className="absolute left-0 right-0 top-full mt-2 p-2 rounded-2xl border border-border bg-card shadow-xl z-50 animate-in fade-in slide-in-from-top-2 duration-200">
            {suggestions.length > 0 ? (
              <div>
                <p className="px-3 py-2 text-xs text-muted-foreground uppercase tracking-wider">Products</p>
                {suggestions.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => handleSuggestionClick(product.id)}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary transition-colors text-left"
                  >
                    <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                      <Search className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{product.name}</p>
                      <p className="text-xs text-muted-foreground">{product.brand}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
                  </button>
                ))}
              </div>
            ) : (
              <>
                {recentSearches.length > 0 && (
                  <div className="mb-2">
                    <p className="px-3 py-2 text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      Recent
                    </p>
                    {recentSearches.map((term) => (
                      <button
                        key={term}
                        onClick={() => {
                          setQuery(term)
                          router.push(`/search?q=${encodeURIComponent(term)}`)
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary transition-colors text-left"
                      >
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{term}</span>
                      </button>
                    ))}
                  </div>
                )}
                <div>
                  <p className="px-3 py-2 text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    Trending
                  </p>
                  {popularSearches.map((term) => (
                    <button
                      key={term}
                      onClick={() => {
                        setQuery(term)
                        router.push(`/search?q=${encodeURIComponent(term)}`)
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary transition-colors text-left"
                    >
                      <TrendingUp className="h-4 w-4 text-primary" />
                      <span className="text-sm">{term}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Popular tags below search */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground flex items-center gap-1">
            <Sparkles className="h-3 w-3" />
            Popular:
          </span>
          {popularSearches.map((term) => (
            <button
              key={term}
              onClick={() => router.push(`/search?q=${encodeURIComponent(term)}`)}
              className="text-sm px-3 py-1.5 rounded-full bg-secondary/80 text-secondary-foreground hover:bg-secondary transition-colors border border-transparent hover:border-primary/20"
            >
              {term}
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSearch} className={`relative ${className}`}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <Input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="pl-10 pr-4"
      />
    </form>
  )
}
