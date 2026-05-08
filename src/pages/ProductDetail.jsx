import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingCart, Heart, Share2, ShieldCheck, Truck, RotateCcw } from 'lucide-react'
import { products } from '../data/products'
import { useCartStore } from '../store/useCartStore'
import { useWishlistStore } from '../store/useUserStore'
import { toast } from 'react-hot-toast'
import ImageGallery from '../components/ImageGallery'
import StarRating from '../components/StarRating'
import Breadcrumbs from '../components/Breadcrumbs'
import ProductCard from '../components/ProductCard'
import Button from '../components/ui/Button'

import { useRecentlyViewedStore } from '../store/useRecentlyViewedStore'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const addToCart = useCartStore((state) => state.addToCart)
  const { toggleWishlist, isInWishlist } = useWishlistStore()
  const { recentlyViewed, addProduct } = useRecentlyViewedStore()

  useEffect(() => {
    const found = products.find((p) => p.id === parseInt(id))
    if (found) {
      setProduct(found)
      addProduct(found) // Add to recently viewed
      window.scrollTo(0, 0)
    } else {
      navigate('/404')
    }
  }, [id, navigate, addProduct])

  if (!product) return null

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
    toast.success(`${quantity} ${product.name} added to cart!`)
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="container-custom pb-20"
    >
      <Breadcrumbs />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-4">
        {/* Gallery */}
        <ImageGallery images={product.images} />

        {/* Info */}
        <div className="space-y-8">
          <div className="space-y-4">
            <span className="text-primary font-bold uppercase tracking-widest text-xs">
              {product.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold">{product.name}</h1>
            <div className="flex items-center space-x-4">
              <StarRating rating={product.rating} count={product.reviewCount} />
              <span className="text-muted-foreground">|</span>
              <span className={`text-sm font-medium ${product.stock > 0 ? 'text-green-500' : 'text-red-500'}`}>
                {product.stock > 0 ? `In Stock (${product.stock} units)` : 'Out of Stock'}
              </span>
            </div>
            <div className="flex items-center space-x-4 pt-2">
              <span className="text-3xl font-bold">${product.price}</span>
              {product.discount > 0 && (
                <>
                  <span className="text-xl text-muted-foreground line-through">${product.originalPrice}</span>
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    SAVE {product.discount}%
                  </span>
                </>
              )}
            </div>
          </div>

          <p className="text-muted-foreground leading-relaxed">
            {product.description}
          </p>

          <div className="space-y-4 pt-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center border rounded-lg h-12">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-4 hover:bg-muted transition-colors"
                >
                  -
                </button>
                <span className="w-12 text-center font-bold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                  className="px-4 hover:bg-muted transition-colors"
                >
                  +
                </button>
              </div>
              <Button 
                onClick={handleAddToCart}
                className="flex-grow h-12 space-x-2"
                disabled={product.stock === 0}
              >
                <ShoppingCart size={20} />
                <span>Add to Cart</span>
              </Button>
              <Button 
                variant="outline" 
                size="icon" 
                className={`h-12 w-12 rounded-lg ${isInWishlist(product.id) ? 'text-red-500' : ''}`}
                onClick={() => toggleWishlist(product)}
              >
                <Heart size={20} fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 border-t">
              <div className="flex items-center space-x-3 text-xs">
                <Truck className="text-primary" size={20} />
                <span>Free delivery on orders over $100</span>
              </div>
              <div className="flex items-center space-x-3 text-xs">
                <RotateCcw className="text-primary" size={20} />
                <span>30 days easy returns</span>
              </div>
              <div className="flex items-center space-x-3 text-xs">
                <ShieldCheck className="text-primary" size={20} />
                <span>2 years warranty policy</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 pt-20 border-t">
          <h2 className="text-3xl font-heading font-bold mb-8">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentlyViewed.length > 1 && (
        <section className="mt-20 pt-20 border-t">
          <h2 className="text-3xl font-heading font-bold mb-8">Recently Viewed</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {recentlyViewed.filter(p => p.id !== product.id).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </motion.div>
  )
}

export default ProductDetail
