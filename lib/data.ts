export interface PriceSource {
  platform: "amazon" | "flipkart" | "myntra" | "croma" | "reliance" | "samsung"
  price: number
  originalPrice: number
  url: string
  inStock: boolean
  deliveryDays: number
}

export interface PriceHistory {
  date: string
  amazon: number
  flipkart: number
}

export interface Product {
  id: string
  name: string
  brand: string
  category: string
  image: string
  rating: number
  reviewCount: number
  description: string
  prices: PriceSource[]
  priceHistory: PriceHistory[]
  features: string[]
  isFeatured?: boolean
  isTrending?: boolean
}

export const platforms = {
  amazon: {
    name: "Amazon",
    color: "#FF9900",
    logo: "/platforms/amazon.svg"
  },
  flipkart: {
    name: "Flipkart",
    color: "#2874F0",
    logo: "/platforms/flipkart.svg"
  },
  myntra: {
    name: "Myntra",
    color: "#FF3F6C",
    logo: "/platforms/myntra.svg"
  },
  croma: {
    name: "Croma",
    color: "#0DB14B",
    logo: "/platforms/croma.svg"
  },
  reliance: {
    name: "Reliance Digital",
    color: "#E31837",
    logo: "/platforms/reliance.svg"
  },
  samsung: {
    name: "Samsung",
    color: "#1428A0",
    logo: "/platforms/samsung.svg"
  }
}

export const categories = [
  { id: "electronics", name: "Electronics", icon: "Smartphone" },
  { id: "fashion", name: "Fashion", icon: "Shirt" },
  { id: "home", name: "Home & Kitchen", icon: "Home" },
  { id: "beauty", name: "Beauty", icon: "Sparkles" },
  { id: "sports", name: "Sports", icon: "Dumbbell" },
  { id: "books", name: "Books", icon: "BookOpen" }
]

export const products: Product[] = [
  {
    id: "1",
    name: "Apple iPhone 15 Pro Max 256GB",
    brand: "Apple",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&h=500&fit=crop",
    rating: 4.8,
    reviewCount: 12543,
    description: "The iPhone 15 Pro Max features a titanium design, A17 Pro chip, and a powerful camera system with 5x optical zoom.",
    features: ["A17 Pro Chip", "Titanium Design", "5x Optical Zoom", "Action Button", "USB-C"],
    isFeatured: true,
    isTrending: true,
    prices: [
      { platform: "amazon", price: 156900, originalPrice: 159900, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "flipkart", price: 154999, originalPrice: 159900, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "croma", price: 159900, originalPrice: 159900, url: "#", inStock: true, deliveryDays: 4 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 164900, flipkart: 162999 },
      { date: "2024-02", amazon: 159900, flipkart: 158999 },
      { date: "2024-03", amazon: 156900, flipkart: 154999 }
    ]
  },
  {
    id: "2",
    name: "Sony WH-1000XM5 Wireless Headphones",
    brand: "Sony",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop",
    rating: 4.7,
    reviewCount: 8234,
    description: "Industry-leading noise cancellation with Auto NC Optimizer, exceptional sound quality, and 30-hour battery life.",
    features: ["Industry-leading ANC", "30hr Battery", "Multipoint Connection", "Speak-to-Chat", "Quick Charge"],
    isFeatured: true,
    prices: [
      { platform: "amazon", price: 26990, originalPrice: 34990, url: "#", inStock: true, deliveryDays: 1 },
      { platform: "flipkart", price: 27499, originalPrice: 34990, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "croma", price: 28990, originalPrice: 34990, url: "#", inStock: false, deliveryDays: 5 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 32990, flipkart: 33499 },
      { date: "2024-02", amazon: 29990, flipkart: 30499 },
      { date: "2024-03", amazon: 26990, flipkart: 27499 }
    ]
  },
  {
    id: "3",
    name: "Samsung Galaxy S24 Ultra 512GB",
    brand: "Samsung",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop",
    rating: 4.6,
    reviewCount: 9876,
    description: "Galaxy AI powers your creativity with the titanium-framed S24 Ultra featuring a 200MP camera and S Pen.",
    features: ["Galaxy AI", "200MP Camera", "S Pen Included", "Titanium Frame", "QHD+ Display"],
    isFeatured: true,
    isTrending: true,
    prices: [
      { platform: "amazon", price: 134999, originalPrice: 144999, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "flipkart", price: 131999, originalPrice: 144999, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "reliance", price: 139999, originalPrice: 144999, url: "#", inStock: true, deliveryDays: 3 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 144999, flipkart: 143999 },
      { date: "2024-02", amazon: 139999, flipkart: 137999 },
      { date: "2024-03", amazon: 134999, flipkart: 131999 }
    ]
  },
  {
    id: "4",
    name: "MacBook Air M3 15-inch 256GB",
    brand: "Apple",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop",
    rating: 4.9,
    reviewCount: 5432,
    description: "Supercharged by M3. The 15-inch MacBook Air is strikingly thin and delivers incredible performance.",
    features: ["M3 Chip", "18hr Battery", "15.3\" Liquid Retina", "1080p Camera", "MagSafe"],
    isFeatured: true,
    prices: [
      { platform: "amazon", price: 134900, originalPrice: 144900, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "flipkart", price: 132900, originalPrice: 144900, url: "#", inStock: true, deliveryDays: 4 },
      { platform: "croma", price: 139900, originalPrice: 144900, url: "#", inStock: true, deliveryDays: 2 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 144900, flipkart: 143900 },
      { date: "2024-02", amazon: 139900, flipkart: 137900 },
      { date: "2024-03", amazon: 134900, flipkart: 132900 }
    ]
  },
  {
    id: "5",
    name: "Nike Air Jordan 1 Retro High OG",
    brand: "Nike",
    category: "fashion",
    image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=500&h=500&fit=crop",
    rating: 4.5,
    reviewCount: 3456,
    description: "The Air Jordan 1 Retro High OG brings back the iconic silhouette with premium materials and classic colorways.",
    features: ["Premium Leather", "Air Cushioning", "Iconic Design", "High-Top", "Rubber Outsole"],
    isTrending: true,
    prices: [
      { platform: "amazon", price: 14995, originalPrice: 16995, url: "#", inStock: true, deliveryDays: 4 },
      { platform: "flipkart", price: 15495, originalPrice: 16995, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "myntra", price: 13995, originalPrice: 16995, url: "#", inStock: true, deliveryDays: 5 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 16995, flipkart: 16495 },
      { date: "2024-02", amazon: 15995, flipkart: 15995 },
      { date: "2024-03", amazon: 14995, flipkart: 15495 }
    ]
  },
  {
    id: "6",
    name: "Dyson V15 Detect Vacuum Cleaner",
    brand: "Dyson",
    category: "home",
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500&h=500&fit=crop",
    rating: 4.7,
    reviewCount: 2341,
    description: "Dyson V15 Detect with laser dust detection, piezo sensor, and powerful Hyperdymium motor.",
    features: ["Laser Dust Detection", "60min Runtime", "HEPA Filtration", "LCD Screen", "Hair Screw Tool"],
    prices: [
      { platform: "amazon", price: 62900, originalPrice: 72900, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "flipkart", price: 64900, originalPrice: 72900, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "croma", price: 67900, originalPrice: 72900, url: "#", inStock: true, deliveryDays: 4 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 72900, flipkart: 71900 },
      { date: "2024-02", amazon: 67900, flipkart: 66900 },
      { date: "2024-03", amazon: 62900, flipkart: 64900 }
    ]
  },
  {
    id: "7",
    name: "PlayStation 5 Slim Console",
    brand: "Sony",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=500&h=500&fit=crop",
    rating: 4.8,
    reviewCount: 15678,
    description: "Experience lightning-fast loading, stunning graphics, and immersive gaming with the PS5 Slim.",
    features: ["4K Gaming", "Ray Tracing", "825GB SSD", "DualSense Controller", "Tempest 3D Audio"],
    isTrending: true,
    prices: [
      { platform: "amazon", price: 49990, originalPrice: 54990, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "flipkart", price: 48990, originalPrice: 54990, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "croma", price: 52990, originalPrice: 54990, url: "#", inStock: false, deliveryDays: 7 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 54990, flipkart: 54990 },
      { date: "2024-02", amazon: 52990, flipkart: 51990 },
      { date: "2024-03", amazon: 49990, flipkart: 48990 }
    ]
  },
  {
    id: "8",
    name: "Apple Watch Ultra 2",
    brand: "Apple",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500&h=500&fit=crop",
    rating: 4.7,
    reviewCount: 4567,
    description: "The most rugged and capable Apple Watch with precision dual-frequency GPS and 36-hour battery life.",
    features: ["Titanium Case", "36hr Battery", "100m Water Resistant", "Action Button", "Precision GPS"],
    prices: [
      { platform: "amazon", price: 89900, originalPrice: 99900, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "flipkart", price: 87900, originalPrice: 99900, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "croma", price: 94900, originalPrice: 99900, url: "#", inStock: true, deliveryDays: 4 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 99900, flipkart: 98900 },
      { date: "2024-02", amazon: 94900, flipkart: 92900 },
      { date: "2024-03", amazon: 89900, flipkart: 87900 }
    ]
  },
  {
    id: "9",
    name: "The Ordinary Hyaluronic Acid 2% + B5",
    brand: "The Ordinary",
    category: "beauty",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&h=500&fit=crop",
    rating: 4.6,
    reviewCount: 8923,
    description: "A hydrating serum with hyaluronic acid and vitamin B5 for improved skin hydration and texture.",
    features: ["Hyaluronic Acid", "Vitamin B5", "Hydrating", "Vegan", "Cruelty-Free"],
    isFeatured: true,
    prices: [
      { platform: "amazon", price: 850, originalPrice: 1200, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "flipkart", price: 799, originalPrice: 1200, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "myntra", price: 950, originalPrice: 1200, url: "#", inStock: true, deliveryDays: 4 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 1200, flipkart: 1150 },
      { date: "2024-02", amazon: 1000, flipkart: 950 },
      { date: "2024-03", amazon: 850, flipkart: 799 }
    ]
  },
  {
    id: "10",
    name: "Fenty Beauty Pro Filt'r Soft Matte Longwear Foundation",
    brand: "Fenty Beauty",
    category: "beauty",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&h=500&fit=crop",
    rating: 4.7,
    reviewCount: 12456,
    description: "50 shades of foundation with buildable coverage and a natural matte finish that lasts up to 24 hours.",
    features: ["50 Shades", "24hr Wear", "Matte Finish", "Buildable Coverage", "Transfer-Proof"],
    isTrending: true,
    prices: [
      { platform: "amazon", price: 3490, originalPrice: 3990, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "flipkart", price: 3290, originalPrice: 3990, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "myntra", price: 3590, originalPrice: 3990, url: "#", inStock: true, deliveryDays: 2 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 3990, flipkart: 3890 },
      { date: "2024-02", amazon: 3690, flipkart: 3490 },
      { date: "2024-03", amazon: 3490, flipkart: 3290 }
    ]
  },
  {
    id: "11",
    name: "Dyson Airwrap Complete Long Multi-Styler",
    brand: "Dyson",
    category: "beauty",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&h=500&fit=crop",
    rating: 4.8,
    reviewCount: 6789,
    description: "The Dyson Airwrap styles with air for multiple looks - curls, waves, smooth, and volumizing.",
    features: ["Coanda Technology", "6 Attachments", "Ionic Technology", "Heat Protection", "Cordless"],
    prices: [
      { platform: "amazon", price: 49900, originalPrice: 54900, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "flipkart", price: 48900, originalPrice: 54900, url: "#", inStock: true, deliveryDays: 4 },
      { platform: "myntra", price: 51900, originalPrice: 54900, url: "#", inStock: true, deliveryDays: 2 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 54900, flipkart: 53900 },
      { date: "2024-02", amazon: 51900, flipkart: 50900 },
      { date: "2024-03", amazon: 49900, flipkart: 48900 }
    ]
  },
  {
    id: "12",
    name: "Nike Air Zoom Pegasus 40",
    brand: "Nike",
    category: "sports",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
    rating: 4.5,
    reviewCount: 5678,
    description: "The iconic Nike running shoe with responsive Zoom Air cushioning and breathable mesh upper.",
    features: ["Zoom Air", "Breathable Mesh", "Responsive Cushioning", "Durable Rubber Outsole", "Lightweight"],
    isFeatured: true,
    isTrending: true,
    prices: [
      { platform: "amazon", price: 10995, originalPrice: 12995, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "flipkart", price: 10495, originalPrice: 12995, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "myntra", price: 11495, originalPrice: 12995, url: "#", inStock: true, deliveryDays: 4 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 12995, flipkart: 12495 },
      { date: "2024-02", amazon: 11995, flipkart: 11495 },
      { date: "2024-03", amazon: 10995, flipkart: 10495 }
    ]
  },
  {
    id: "13",
    name: "Adidas Ultraboost 23",
    brand: "Adidas",
    category: "sports",
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop",
    rating: 4.6,
    reviewCount: 7890,
    description: "Experience the energy return of BOOST technology with the Ultraboost 23 running shoes.",
    features: ["BOOST Technology", "Primeknit Upper", "Continental Rubber", "Energy Return", "Responsive"],
    isTrending: true,
    prices: [
      { platform: "amazon", price: 18995, originalPrice: 21995, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "flipkart", price: 18495, originalPrice: 21995, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "myntra", price: 19495, originalPrice: 21995, url: "#", inStock: true, deliveryDays: 3 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 21995, flipkart: 21495 },
      { date: "2024-02", amazon: 19995, flipkart: 19495 },
      { date: "2024-03", amazon: 18995, flipkart: 18495 }
    ]
  },
  {
    id: "14",
    name: "Yoga Mat Premium Non-Slip",
    brand: "Manduka",
    category: "sports",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop",
    rating: 4.4,
    reviewCount: 3456,
    description: "Premium yoga mat with superior grip, cushioning, and alignment guides for perfect practice.",
    features: ["Non-Slip Surface", "6mm Thickness", "Alignment Guides", "Eco-Friendly", "Durable"],
    prices: [
      { platform: "amazon", price: 8995, originalPrice: 11995, url: "#", inStock: true, deliveryDays: 4 },
      { platform: "flipkart", price: 8495, originalPrice: 11995, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "myntra", price: 9495, originalPrice: 11995, url: "#", inStock: true, deliveryDays: 5 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 11995, flipkart: 11495 },
      { date: "2024-02", amazon: 9995, flipkart: 9495 },
      { date: "2024-03", amazon: 8995, flipkart: 8495 }
    ]
  },
  {
    id: "15",
    name: "Atomic Habits by James Clear",
    brand: "James Clear",
    category: "books",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&h=500&fit=crop",
    rating: 4.8,
    reviewCount: 23456,
    description: "An Easy & Proven Way to Build Good Habits & Break Bad Ones - Transform your life with tiny changes.",
    features: ["Bestseller", "Science-Based", "Practical", "Actionable", "Life-Changing"],
    isFeatured: true,
    isTrending: true,
    prices: [
      { platform: "amazon", price: 499, originalPrice: 699, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "flipkart", price: 449, originalPrice: 699, url: "#", inStock: true, deliveryDays: 3 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 699, flipkart: 649 },
      { date: "2024-02", amazon: 599, flipkart: 549 },
      { date: "2024-03", amazon: 499, flipkart: 449 }
    ]
  },
  {
    id: "16",
    name: "The Psychology of Money by Morgan Housel",
    brand: "Morgan Housel",
    category: "books",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500&h=500&fit=crop",
    rating: 4.7,
    reviewCount: 18765,
    description: "Timeless lessons on wealth, greed, and happiness from the author of The Motley Fool.",
    features: ["Financial Wisdom", "Behavioral Finance", "Timeless Lessons", "Short Stories", "Insightful"],
    isFeatured: true,
    prices: [
      { platform: "amazon", price: 299, originalPrice: 499, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "flipkart", price: 279, originalPrice: 499, url: "#", inStock: true, deliveryDays: 3 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 499, flipkart: 449 },
      { date: "2024-02", amazon: 399, flipkart: 349 },
      { date: "2024-03", amazon: 299, flipkart: 279 }
    ]
  },
  {
    id: "17",
    name: "Sapiens: A Brief History of Humankind",
    brand: "Yuval Noah Harari",
    category: "books",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop",
    rating: 4.6,
    reviewCount: 15678,
    description: "From the Stone Age to the Silicon Age, Sapiens explores how Homo sapiens came to dominate Earth.",
    features: ["Bestseller", "History", "Anthropology", "Evolution", "Thought-Provoking"],
    isTrending: true,
    prices: [
      { platform: "amazon", price: 399, originalPrice: 599, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "flipkart", price: 349, originalPrice: 599, url: "#", inStock: true, deliveryDays: 3 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 599, flipkart: 549 },
      { date: "2024-02", amazon: 499, flipkart: 449 },
      { date: "2024-03", amazon: 399, flipkart: 349 }
    ]
  },
  {
    id: "18",
    name: "OnePlus 12 256GB",
    brand: "OnePlus",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500&h=500&fit=crop",
    rating: 4.5,
    reviewCount: 8765,
    description: "OnePlus 12 with Snapdragon 8 Gen 3, 120Hz AMOLED display, and 100W SUPERVOOC charging.",
    features: ["Snapdragon 8 Gen 3", "120Hz AMOLED", "100W Charging", "48MP Camera", "12GB RAM"],
    isTrending: true,
    prices: [
      { platform: "amazon", price: 64999, originalPrice: 69999, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "flipkart", price: 62999, originalPrice: 69999, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "reliance", price: 65999, originalPrice: 69999, url: "#", inStock: true, deliveryDays: 3 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 69999, flipkart: 68999 },
      { date: "2024-02", amazon: 66999, flipkart: 64999 },
      { date: "2024-03", amazon: 64999, flipkart: 62999 }
    ]
  },
  {
    id: "19",
    name: "Google Pixel 8 Pro 256GB",
    brand: "Google",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=500&h=500&fit=crop",
    rating: 4.6,
    reviewCount: 6543,
    description: "Google Pixel 8 Pro with AI-powered Gemini, 50MP main camera, and 120Hz display.",
    features: ["Gemini AI", "50MP Camera", "120Hz Display", "Magic Eraser", "Night Sight"],
    prices: [
      { platform: "amazon", price: 84900, originalPrice: 94999, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "flipkart", price: 82999, originalPrice: 94999, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "croma", price: 89999, originalPrice: 94999, url: "#", inStock: true, deliveryDays: 4 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 94999, flipkart: 93999 },
      { date: "2024-02", amazon: 89999, flipkart: 87999 },
      { date: "2024-03", amazon: 84900, flipkart: 82999 }
    ]
  },
  {
    id: "20",
    name: "Xiaomi 14 Ultra 512GB",
    brand: "Xiaomi",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&h=500&fit=crop",
    rating: 4.4,
    reviewCount: 5432,
    description: "Xiaomi 14 Ultra with Leica optics, 120W charging, and Snapdragon 8 Gen 3 Leading.",
    features: ["Leica Camera", "120W Charging", "Snapdragon 8 Gen 3", "AMOLED Display", "IP69 Rating"],
    isFeatured: true,
    prices: [
      { platform: "flipkart", price: 71999, originalPrice: 79999, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "amazon", price: 72999, originalPrice: 79999, url: "#", inStock: true, deliveryDays: 3 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 79999, flipkart: 78999 },
      { date: "2024-02", amazon: 75999, flipkart: 73999 },
      { date: "2024-03", amazon: 72999, flipkart: 71999 }
    ]
  },
  {
    id: "21",
    name: "Realme GT 6T 256GB",
    brand: "Realme",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&h=500&fit=crop",
    rating: 4.3,
    reviewCount: 4321,
    description: "Realme GT 6T with Snapdragon 8s Gen 3, 144Hz display, and 120W charging.",
    features: ["Snapdragon 8s Gen 3", "144Hz Display", "120W Charging", "50MP Camera", "256GB Storage"],
    isTrending: true,
    prices: [
      { platform: "flipkart", price: 36999, originalPrice: 42999, url: "#", inStock: true, deliveryDays: 1 },
      { platform: "amazon", price: 37999, originalPrice: 42999, url: "#", inStock: true, deliveryDays: 2 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 42999, flipkart: 41999 },
      { date: "2024-02", amazon: 39999, flipkart: 37999 },
      { date: "2024-03", amazon: 37999, flipkart: 36999 }
    ]
  },
  {
    id: "22",
    name: "Puma RS-X Reinvention",
    brand: "Puma",
    category: "fashion",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
    rating: 4.4,
    reviewCount: 3211,
    description: "Puma RS-X with retro running style and modern comfort for everyday wear.",
    features: ["Retro Style", "Comfortable", "Lightweight", "Durable Outsole", "Signature Logo"],
    isFeatured: true,
    prices: [
      { platform: "myntra", price: 6995, originalPrice: 8999, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "amazon", price: 7495, originalPrice: 8999, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "flipkart", price: 7195, originalPrice: 8999, url: "#", inStock: true, deliveryDays: 2 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 8999, flipkart: 8799 },
      { date: "2024-02", amazon: 7999, flipkart: 7699 },
      { date: "2024-03", amazon: 7495, flipkart: 7195 }
    ]
  },
  {
    id: "23",
    name: "H&M Cotton T-Shirt Pack of 3",
    brand: "H&M",
    category: "fashion",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
    rating: 4.2,
    reviewCount: 5678,
    description: "Pack of 3 premium cotton t-shirts in multiple colors for everyday comfort.",
    features: ["100% Cotton", "Breathable", "Comfortable Fit", "Multiple Colors", "Machine Washable"],
    prices: [
      { platform: "amazon", price: 1299, originalPrice: 1999, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "myntra", price: 1199, originalPrice: 1999, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "flipkart", price: 1399, originalPrice: 1999, url: "#", inStock: true, deliveryDays: 3 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 1999, flipkart: 1899 },
      { date: "2024-02", amazon: 1599, flipkart: 1499 },
      { date: "2024-03", amazon: 1299, flipkart: 1399 }
    ]
  },
  {
    id: "24",
    name: "Levi's 511 Slim Fit Jeans",
    brand: "Levi's",
    category: "fashion",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&h=500&fit=crop",
    rating: 4.5,
    reviewCount: 7234,
    description: "Classic Levi's 511 slim fit jeans with superior comfort and durability.",
    features: ["Slim Fit", "Durable Denim", "Classic Style", "Comfortable Waistband", "Fade Resistant"],
    isTrending: true,
    prices: [
      { platform: "myntra", price: 4499, originalPrice: 5999, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "flipkart", price: 4299, originalPrice: 5999, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "amazon", price: 4699, originalPrice: 5999, url: "#", inStock: true, deliveryDays: 3 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 5999, flipkart: 5899 },
      { date: "2024-02", amazon: 4999, flipkart: 4699 },
      { date: "2024-03", amazon: 4699, flipkart: 4299 }
    ]
  },
  {
    id: "25",
    name: "LG 55 Inch 4K Smart OLED TV",
    brand: "LG",
    category: "home",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&h=500&fit=crop",
    rating: 4.7,
    reviewCount: 4567,
    description: "LG OLED55CXPUA with 4K resolution, Dolby Vision, and AI ThinQ smart features.",
    features: ["4K OLED", "Dolby Vision", "AI ThinQ", "120Hz Refresh", "WebOS"],
    isFeatured: true,
    isTrending: true,
    prices: [
      { platform: "flipkart", price: 199999, originalPrice: 299999, url: "#", inStock: true, deliveryDays: 5 },
      { platform: "croma", price: 209999, originalPrice: 299999, url: "#", inStock: true, deliveryDays: 4 },
      { platform: "amazon", price: 204999, originalPrice: 299999, url: "#", inStock: true, deliveryDays: 6 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 299999, flipkart: 289999 },
      { date: "2024-02", amazon: 244999, flipkart: 224999 },
      { date: "2024-03", amazon: 204999, flipkart: 199999 }
    ]
  },
  {
    id: "26",
    name: "Whirlpool 7 Kg Washing Machine",
    brand: "Whirlpool",
    category: "home",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&h=500&fit=crop",
    rating: 4.4,
    reviewCount: 3456,
    description: "Whirlpool WMAPT RC 7.0 with 6th sense technology and energy efficiency.",
    features: ["7kg Capacity", "6th Sense Tech", "Energy Efficient", "Stainless Steel", "5-Year Warranty"],
    prices: [
      { platform: "flipkart", price: 28990, originalPrice: 39990, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "amazon", price: 29990, originalPrice: 39990, url: "#", inStock: true, deliveryDays: 4 },
      { platform: "croma", price: 31990, originalPrice: 39990, url: "#", inStock: true, deliveryDays: 5 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 39990, flipkart: 38990 },
      { date: "2024-02", amazon: 33990, flipkart: 31990 },
      { date: "2024-03", amazon: 29990, flipkart: 28990 }
    ]
  },
  {
    id: "27",
    name: "Bosch Top Load Double Door Refrigerator",
    brand: "Bosch",
    category: "home",
    image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=500&h=500&fit=crop",
    rating: 4.6,
    reviewCount: 2876,
    description: "Bosch KAN92LB30I 679L with No Frost technology and energy rating A+.",
    features: ["679L Capacity", "No Frost", "A+ Energy", "Harvest Fresh", "Super Cooling"],
    isTrending: true,
    prices: [
      { platform: "flipkart", price: 134990, originalPrice: 179990, url: "#", inStock: true, deliveryDays: 4 },
      { platform: "amazon", price: 137990, originalPrice: 179990, url: "#", inStock: true, deliveryDays: 5 },
      { platform: "croma", price: 142990, originalPrice: 179990, url: "#", inStock: true, deliveryDays: 3 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 179990, flipkart: 177990 },
      { date: "2024-02", amazon: 154990, flipkart: 144990 },
      { date: "2024-03", amazon: 137990, flipkart: 134990 }
    ]
  },
  {
    id: "28",
    name: "NYKAA Face Wash Gentle Cleansing Milk",
    brand: "NYKAA",
    category: "beauty",
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop",
    rating: 4.4,
    reviewCount: 9876,
    description: "NYKAA face wash with aloe vera and chamomile for gentle cleansing.",
    features: ["Aloe Vera", "Chamomile Extract", "Gentle Formula", "Soap-Free", "Non-Drying"],
    prices: [
      { platform: "amazon", price: 299, originalPrice: 499, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "myntra", price: 279, originalPrice: 499, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "flipkart", price: 329, originalPrice: 499, url: "#", inStock: true, deliveryDays: 3 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 499, flipkart: 449 },
      { date: "2024-02", amazon: 399, flipkart: 349 },
      { date: "2024-03", amazon: 299, flipkart: 329 }
    ]
  },
  {
    id: "29",
    name: "MAC Fix+ Setting Spray 100ml",
    brand: "MAC",
    category: "beauty",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&h=500&fit=crop",
    rating: 4.8,
    reviewCount: 11234,
    description: "MAC Fix+ Professional setting spray for long-lasting makeup application.",
    features: ["100ml Bottle", "Long-Lasting", "All Skin Types", "Professional Grade", "Travel Size"],
    isFeatured: true,
    prices: [
      { platform: "amazon", price: 3290, originalPrice: 3990, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "myntra", price: 3090, originalPrice: 3990, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "flipkart", price: 3390, originalPrice: 3990, url: "#", inStock: true, deliveryDays: 3 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 3990, flipkart: 3890 },
      { date: "2024-02", amazon: 3590, flipkart: 3390 },
      { date: "2024-03", amazon: 3290, flipkart: 3390 }
    ]
  },
  {
    id: "30",
    name: "Lakme Eyeconic Kajal",
    brand: "Lakme",
    category: "beauty",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&h=500&fit=crop",
    rating: 4.5,
    reviewCount: 15234,
    description: "Lakme Eyeconic kajal with smudge-proof, waterproof formula for 24 hours.",
    features: ["24hr Wear", "Waterproof", "Smudge-Proof", "Rich Black Color", "Easy Application"],
    isTrending: true,
    prices: [
      { platform: "amazon", price: 179, originalPrice: 299, url: "#", inStock: true, deliveryDays: 1 },
      { platform: "flipkart", price: 169, originalPrice: 299, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "myntra", price: 189, originalPrice: 299, url: "#", inStock: true, deliveryDays: 2 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 299, flipkart: 279 },
      { date: "2024-02", amazon: 239, flipkart: 209 },
      { date: "2024-03", amazon: 179, flipkart: 169 }
    ]
  },
  {
    id: "31",
    name: "Puma Running Track Suit",
    brand: "Puma",
    category: "sports",
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=500&h=500&fit=crop",
    rating: 4.3,
    reviewCount: 4532,
    description: "Puma sport track suit with breathable fabric and ergonomic design.",
    features: ["Breathable Fabric", "Lightweight", "Ergonomic Design", "Moisture-Wicking", "Stylish"],
    prices: [
      { platform: "amazon", price: 3999, originalPrice: 5999, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "flipkart", price: 3699, originalPrice: 5999, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "myntra", price: 3899, originalPrice: 5999, url: "#", inStock: true, deliveryDays: 2 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 5999, flipkart: 5799 },
      { date: "2024-02", amazon: 4599, flipkart: 4099 },
      { date: "2024-03", amazon: 3999, flipkart: 3699 }
    ]
  },
  {
    id: "32",
    name: "Decathlon Cricket Bat SG",
    brand: "Decathlon",
    category: "sports",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=500&h=500&fit=crop",
    rating: 4.2,
    reviewCount: 2345,
    description: "Decathlon cricket bat with premium willow and lightweight design.",
    features: ["Premium Willow", "Lightweight", "Professional Grade", "Durable", "Good Balance"],
    prices: [
      { platform: "amazon", price: 5999, originalPrice: 7999, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "flipkart", price: 5499, originalPrice: 7999, url: "#", inStock: true, deliveryDays: 3 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 7999, flipkart: 7699 },
      { date: "2024-02", amazon: 6999, flipkart: 5999 },
      { date: "2024-03", amazon: 5999, flipkart: 5499 }
    ]
  },
  {
    id: "33",
    name: "Asics Gel-Lyte III",
    brand: "Asics",
    category: "sports",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&h=500&fit=crop",
    rating: 4.6,
    reviewCount: 6789,
    description: "Asics Gel-Lyte III with gel cushioning technology for superior comfort.",
    features: ["Gel Cushioning", "Lightweight", "Durable Rubber", "Classic Design", "Comfortable Fit"],
    isFeatured: true,
    isTrending: true,
    prices: [
      { platform: "amazon", price: 12999, originalPrice: 15999, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "flipkart", price: 12499, originalPrice: 15999, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "myntra", price: 13499, originalPrice: 15999, url: "#", inStock: true, deliveryDays: 2 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 15999, flipkart: 15499 },
      { date: "2024-02", amazon: 13999, flipkart: 13499 },
      { date: "2024-03", amazon: 12999, flipkart: 12499 }
    ]
  },
  {
    id: "34",
    name: "Think Like a Monk by Jay Shetty",
    brand: "Jay Shetty",
    category: "books",
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500&h=500&fit=crop",
    rating: 4.7,
    reviewCount: 19234,
    description: "Transform your life with the powerful principles from Think Like a Monk.",
    features: ["Bestseller", "Practical Wisdom", "Life-Changing", "Actionable Steps", "Inspiring"],
    isFeatured: true,
    isTrending: true,
    prices: [
      { platform: "amazon", price: 599, originalPrice: 999, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "flipkart", price: 549, originalPrice: 999, url: "#", inStock: true, deliveryDays: 3 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 999, flipkart: 899 },
      { date: "2024-02", amazon: 799, flipkart: 699 },
      { date: "2024-03", amazon: 599, flipkart: 549 }
    ]
  },
  {
    id: "35",
    name: "Deep Work by Cal Newport",
    brand: "Cal Newport",
    category: "books",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=500&h=500&fit=crop",
    rating: 4.6,
    reviewCount: 14567,
    description: "Master the art of deep work in a distracted world with proven strategies.",
    features: ["Bestseller", "Professional Development", "Science-Based", "Practical Techniques", "Inspirational"],
    isTrending: true,
    prices: [
      { platform: "amazon", price: 449, originalPrice: 699, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "flipkart", price: 399, originalPrice: 699, url: "#", inStock: true, deliveryDays: 3 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 699, flipkart: 649 },
      { date: "2024-02", amazon: 549, flipkart: 499 },
      { date: "2024-03", amazon: 449, flipkart: 399 }
    ]
  },
  {
    id: "36",
    name: "The Alchemist by Paulo Coelho",
    brand: "Paulo Coelho",
    category: "books",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=500&h=500&fit=crop",
    rating: 4.8,
    reviewCount: 28934,
    description: "A philosophical novel about following your dreams and finding your destiny.",
    features: ["Bestseller", "Philosophical", "Inspirational", "Life-Changing", "Timeless Classic"],
    isFeatured: true,
    prices: [
      { platform: "amazon", price: 249, originalPrice: 399, url: "#", inStock: true, deliveryDays: 1 },
      { platform: "flipkart", price: 229, originalPrice: 399, url: "#", inStock: true, deliveryDays: 2 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 399, flipkart: 349 },
      { date: "2024-02", amazon: 329, flipkart: 279 },
      { date: "2024-03", amazon: 249, flipkart: 229 }
    ]
  },
  {
    id: "37",
    name: "OPPO A78 5G 128GB",
    brand: "OPPO",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&h=500&fit=crop",
    rating: 4.3,
    reviewCount: 3456,
    description: "OPPO A78 5G with MediaTek Dimensity 6020, 90Hz display, and 5000mAh battery.",
    features: ["5G Connectivity", "90Hz Display", "5000mAh Battery", "33W Charging", "50MP Camera"],
    prices: [
      { platform: "flipkart", price: 19999, originalPrice: 23999, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "amazon", price: 20999, originalPrice: 23999, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "reliance", price: 21999, originalPrice: 23999, url: "#", inStock: true, deliveryDays: 3 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 23999, flipkart: 22999 },
      { date: "2024-02", amazon: 21999, flipkart: 20999 },
      { date: "2024-03", amazon: 20999, flipkart: 19999 }
    ]
  },
  {
    id: "38",
    name: "Vivo Y200 256GB",
    brand: "Vivo",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&h=500&fit=crop",
    rating: 4.2,
    reviewCount: 2987,
    description: "Vivo Y200 with MediaTek Helio G99, 90Hz AMOLED, and 80W charging.",
    features: ["90Hz AMOLED", "MediaTek Helio G99", "80W Charging", "50MP Camera", "5000mAh Battery"],
    isTrending: true,
    prices: [
      { platform: "flipkart", price: 24999, originalPrice: 29999, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "amazon", price: 25999, originalPrice: 29999, url: "#", inStock: true, deliveryDays: 3 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 29999, flipkart: 28999 },
      { date: "2024-02", amazon: 26999, flipkart: 25999 },
      { date: "2024-03", amazon: 25999, flipkart: 24999 }
    ]
  },
  {
    id: "39",
    name: "Samsung Galaxy A54 256GB",
    brand: "Samsung",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500&h=500&fit=crop",
    rating: 4.4,
    reviewCount: 5678,
    description: "Samsung Galaxy A54 with Exynos 1280, 120Hz display, and IP67 water resistance.",
    features: ["120Hz Display", "IP67 Rating", "50MP Camera", "5000mAh Battery", "Fast Charging"],
    isFeatured: true,
    prices: [
      { platform: "flipkart", price: 32999, originalPrice: 39999, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "amazon", price: 33999, originalPrice: 39999, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "samsung", price: 36999, originalPrice: 39999, url: "#", inStock: true, deliveryDays: 4 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 39999, flipkart: 38999 },
      { date: "2024-02", amazon: 35999, flipkart: 34999 },
      { date: "2024-03", amazon: 33999, flipkart: 32999 }
    ]
  },
  {
    id: "40",
    name: "iQOO 9 SE 128GB",
    brand: "iQOO",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&h=500&fit=crop",
    rating: 4.5,
    reviewCount: 4123,
    description: "iQOO 9 SE with Snapdragon 778G+, 120Hz display, and 66W charging.",
    features: ["Snapdragon 778G+", "120Hz Display", "66W Charging", "48MP Camera", "Dual Stereo Speakers"],
    isTrending: true,
    prices: [
      { platform: "flipkart", price: 34999, originalPrice: 42999, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "amazon", price: 35999, originalPrice: 42999, url: "#", inStock: true, deliveryDays: 2 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 42999, flipkart: 41999 },
      { date: "2024-02", amazon: 37999, flipkart: 36999 },
      { date: "2024-03", amazon: 35999, flipkart: 34999 }
    ]
  },
  {
    id: "41",
    name: "Allen Solly Casual Shirts",
    brand: "Allen Solly",
    category: "fashion",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&h=500&fit=crop",
    rating: 4.3,
    reviewCount: 4567,
    description: "Allen Solly premium casual shirts with perfect blend of style and comfort.",
    features: ["100% Cotton", "Premium Quality", "Multiple Colors", "Comfortable Fit", "Easy Care"],
    isFeatured: true,
    prices: [
      { platform: "myntra", price: 1999, originalPrice: 2999, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "amazon", price: 2099, originalPrice: 2999, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "flipkart", price: 2199, originalPrice: 2999, url: "#", inStock: true, deliveryDays: 3 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 2999, flipkart: 2899 },
      { date: "2024-02", amazon: 2399, flipkart: 2299 },
      { date: "2024-03", amazon: 2099, flipkart: 2199 }
    ]
  },
  {
    id: "42",
    name: "Park Avenue Men's Formal Trousers",
    brand: "Park Avenue",
    category: "fashion",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=500&fit=crop",
    rating: 4.4,
    reviewCount: 3456,
    description: "Park Avenue formal trousers with perfect fit and professional look.",
    features: ["Formal Style", "Premium Fabric", "Perfect Fit", "Wrinkle-Resistant", "Multiple Sizes"],
    isTrending: true,
    prices: [
      { platform: "myntra", price: 2499, originalPrice: 3999, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "flipkart", price: 2399, originalPrice: 3999, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "amazon", price: 2699, originalPrice: 3999, url: "#", inStock: true, deliveryDays: 3 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 3999, flipkart: 3899 },
      { date: "2024-02", amazon: 2999, flipkart: 2699 },
      { date: "2024-03", amazon: 2699, flipkart: 2399 }
    ]
  },
  {
    id: "43",
    name: "Thermador Electric Kettle 1.8L",
    brand: "Thermador",
    category: "home",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=500&fit=crop",
    rating: 4.5,
    reviewCount: 3234,
    description: "Thermador stainless steel electric kettle with rapid boiling and auto shut-off.",
    features: ["1.8L Capacity", "Rapid Boiling", "Auto Shut-off", "Cool Touch", "Cordless Design"],
    isFeatured: true,
    prices: [
      { platform: "amazon", price: 1299, originalPrice: 1999, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "flipkart", price: 1199, originalPrice: 1999, url: "#", inStock: true, deliveryDays: 2 },
      { platform: "croma", price: 1399, originalPrice: 1999, url: "#", inStock: true, deliveryDays: 3 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 1999, flipkart: 1899 },
      { date: "2024-02", amazon: 1599, flipkart: 1399 },
      { date: "2024-03", amazon: 1299, flipkart: 1199 }
    ]
  },
  {
    id: "44",
    name: "Black+Decker Microwave Oven 23L",
    brand: "Black+Decker",
    category: "home",
    image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=500&h=500&fit=crop",
    rating: 4.4,
    reviewCount: 2876,
    description: "Black+Decker convection microwave with digital controls and grill function.",
    features: ["23L Capacity", "Convection Cooking", "Grill Function", "Digital Controls", "2 Years Warranty"],
    isTrending: true,
    prices: [
      { platform: "amazon", price: 8999, originalPrice: 12999, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "flipkart", price: 8499, originalPrice: 12999, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "croma", price: 9499, originalPrice: 12999, url: "#", inStock: false, deliveryDays: 5 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 12999, flipkart: 12499 },
      { date: "2024-02", amazon: 10499, flipkart: 9999 },
      { date: "2024-03", amazon: 8999, flipkart: 8499 }
    ]
  },
  {
    id: "45",
    name: "Philips Air Purifier AC1215",
    brand: "Philips",
    category: "home",
    image: "https://images.unsplash.com/photo-1516475429286-465d815a0df7?w=500&h=500&fit=crop",
    rating: 4.6,
    reviewCount: 2134,
    description: "Philips air purifier with HEPA filter and real-time air quality monitoring.",
    features: ["HEPA Filter", "Real-Time Monitoring", "Auto Mode", "Silent Operation", "5-Year Warranty"],
    isFeatured: true,
    isTrending: true,
    prices: [
      { platform: "amazon", price: 34999, originalPrice: 49999, url: "#", inStock: true, deliveryDays: 3 },
      { platform: "flipkart", price: 32999, originalPrice: 49999, url: "#", inStock: true, deliveryDays: 4 },
      { platform: "croma", price: 39999, originalPrice: 49999, url: "#", inStock: true, deliveryDays: 2 }
    ],
    priceHistory: [
      { date: "2024-01", amazon: 49999, flipkart: 48999 },
      { date: "2024-02", amazon: 41999, flipkart: 37999 },
      { date: "2024-03", amazon: 34999, flipkart: 32999 }
    ]
  }
]

export function getLowestPrice(prices: PriceSource[]): PriceSource | undefined {
  const inStockPrices = prices.filter(p => p.inStock)
  if (inStockPrices.length === 0) return prices[0]
  return inStockPrices.reduce((min, p) => p.price < min.price ? p : min, inStockPrices[0])
}

export function calculateSavings(prices: PriceSource[]): number {
  const lowest = getLowestPrice(prices)
  if (!lowest) return 0
  const highest = Math.max(...prices.map(p => p.price))
  return highest - lowest.price
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(price)
}

export function getDiscountPercentage(original: number, current: number): number {
  return Math.round(((original - current) / original) * 100)
}
