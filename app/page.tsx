"use client"

import { AuthGuard } from "@/components/auth-guard"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { CategorySection } from "@/components/category-section"
import { FeaturedProducts } from "@/components/featured-products"
import { AIRecommendations } from "@/components/ai-recommendations"
import { FeaturesSection } from "@/components/features-section"
import { Footer } from "@/components/footer"
import { DealsStrip } from "@/components/deals-strip"

export default function HomePage() {
  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <HeroSection />
          <DealsStrip />
          <CategorySection />
          <FeaturedProducts 
            title="Featured Products" 
            description="Hand-picked products with the best deals right now"
            filter="featured"
            limit={4}
          />
          <AIRecommendations />
          <FeaturedProducts 
            title="Trending Now" 
            description="Most popular products among our users this week"
            filter="trending"
            limit={4}
          />
          <FeaturesSection />
        </main>
        <Footer />
      </div>
    </AuthGuard>
  )
}

