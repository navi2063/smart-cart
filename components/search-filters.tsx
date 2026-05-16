"use client"

import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { categories, formatPrice } from "@/lib/data"
import { Star } from "lucide-react"

interface Filters {
  category: string
  priceRange: [number, number]
  brands: string[]
  rating: number
  platforms: string[]
}

interface SearchFiltersProps {
  filters: Filters
  setFilters: React.Dispatch<React.SetStateAction<Filters>>
  brands: string[]
}

export function SearchFilters({ filters, setFilters, brands }: SearchFiltersProps) {
  const handleBrandChange = (brand: string, checked: boolean) => {
    setFilters((f) => ({
      ...f,
      brands: checked
        ? [...f.brands, brand]
        : f.brands.filter((b) => b !== brand),
    }))
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold mb-4">Filters</h3>
      </div>

      {/* Category */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Category</Label>
        <RadioGroup
          value={filters.category}
          onValueChange={(value) =>
            setFilters((f) => ({ ...f, category: value }))
          }
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="" id="all" />
            <Label htmlFor="all" className="font-normal cursor-pointer">
              All Categories
            </Label>
          </div>
          {categories.map((cat) => (
            <div key={cat.id} className="flex items-center space-x-2">
              <RadioGroupItem value={cat.id} id={cat.id} />
              <Label htmlFor={cat.id} className="font-normal cursor-pointer">
                {cat.name}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      {/* Price Range */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Price Range</Label>
        <Slider
          value={filters.priceRange}
          onValueChange={(value) =>
            setFilters((f) => ({ ...f, priceRange: value as [number, number] }))
          }
          min={0}
          max={200000}
          step={1000}
          className="mt-2"
        />
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>{formatPrice(filters.priceRange[0])}</span>
          <span>{formatPrice(filters.priceRange[1])}</span>
        </div>
      </div>

      {/* Brands */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Brands</Label>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {brands.map((brand) => (
            <div key={brand} className="flex items-center space-x-2">
              <Checkbox
                id={brand}
                checked={filters.brands.includes(brand)}
                onCheckedChange={(checked) =>
                  handleBrandChange(brand, checked as boolean)
                }
              />
              <Label htmlFor={brand} className="font-normal cursor-pointer">
                {brand}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Minimum Rating</Label>
        <RadioGroup
          value={filters.rating.toString()}
          onValueChange={(value) =>
            setFilters((f) => ({ ...f, rating: parseInt(value) }))
          }
        >
          {[0, 4, 3, 2].map((rating) => (
            <div key={rating} className="flex items-center space-x-2">
              <RadioGroupItem value={rating.toString()} id={`rating-${rating}`} />
              <Label
                htmlFor={`rating-${rating}`}
                className="font-normal cursor-pointer flex items-center gap-1"
              >
                {rating === 0 ? (
                  "Any Rating"
                ) : (
                  <>
                    {rating}
                    <Star className="h-3 w-3 fill-primary text-primary" />
                    & up
                  </>
                )}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>
    </div>
  )
}
