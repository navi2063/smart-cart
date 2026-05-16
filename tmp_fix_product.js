const fs = require('fs');
const path = 'app/product/[id]/page.tsx';

// Read current file to find exact strings
const current = fs.readFileSync(path, 'utf8');

// Fix the corrupted file by replacing imports and data fetching
const fixed = current
  // Replace old imports with Supabase ones
  .replace(
    'import {\n  products,\n  getLowestPrice,\n  formatPrice,\n  getDiscountPercentage,\n  platforms,\n  calculateSavings,\n} from "@/lib/data"',
    'import { getProductById, getProducts } from "@/lib/api"\nimport {\n  getLowestPrice,\n  formatPrice,\n  getDiscountPercentage,\n  platforms,\n  calculateSavings,\n  Product,\n} from "@/lib/data"\nimport {\n  addToWishlistSupabase,\n  removeFromWishlistSupabase,\n  isProductWishlistedSupabase,\n} from "@/lib/wishlist"\nimport { createAlert } from "@/lib/alerts"'
  )
  // Replace useAuth if not present
  .replace(
    'const [copied, setCopied] = useState(false)\n  const [selectedImage, setSelectedImage] = useState(0)',
    'const [copied, setCopied] = useState(false)\n  const [product, setProduct] = useState(null)\n  const [relatedProducts, setRelatedProducts] = useState([])\n  const [loading, setLoading] = useState(true)'
  );

fs.writeFileSync(path, fixed, 'utf8');
console.log('Fixed product page');
