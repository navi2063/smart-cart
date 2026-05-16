import { supabase } from '../lib/supabase'
import { products } from '../lib/data'

/**
 * Seed products into Supabase.
 * Maps camelCase Product fields to snake_case DB columns.
 * Run with: npx tsx scripts/seed-products.ts
 */
async function seed() {
  console.log('Seeding products...')

  const dbProducts = products.map((p) => ({
    id: p.id,
    name: p.name,
    brand: p.brand,
    category: p.category,
    image: p.image,
    rating: p.rating,
    review_count: p.reviewCount,
    description: p.description,
    features: p.features,
    is_featured: p.isFeatured ?? false,
    is_trending: p.isTrending ?? false,
    prices: p.prices,
    price_history: p.priceHistory,
  }))

  const { data, error } = await supabase
    .from('products')
    .upsert(dbProducts, { onConflict: 'id' })

  if (error) {
    console.error('❌ Seed error:', error.message)
    process.exit(1)
  } else {
    console.log(`✅ ${dbProducts.length} products seeded/updated!`)
  }
}

seed()

