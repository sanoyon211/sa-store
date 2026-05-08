import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingCart, Heart, Eye } from 'lucide-react'
import { useCartStore } from '../store/useCartStore'
import { useWishlistStore } from '../store/useUserStore'
import { toast } from 'react-hot-toast'
import StarRating from './StarRating'
import Button from './ui/Button'

const ProductCard = ({ product }) => {
  const addToCart = useCartStore((state) => state.addToCart)
  const { toggleWishlist, isInWishlist } = useWishlistStore()
  const inWishlist = isInWishlist(product.id)

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product)
    toast.success(`${product.name} added to cart!`)
  }

  const handleToggleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product)
    toast(inWishlist ? 'Removed from wishlist' : 'Added to wishlist', {
      icon: inWishlist ? '💔' : '❤️',
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative bg-card rounded-xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300"
    >
      <Link to={`/product/${product.id}`} className="block">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Discount Badge */}
          {product.discount > 0 && (
            <div className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">
              -{product.discount}%
            </div>
          )}

          {/* Quick Actions Overlay */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
            <Button
              size="icon"
              variant="secondary"
              onClick={handleToggleWishlist}
              className={`rounded-full ${inWishlist ? 'text-red-500' : ''}`}
            >
              <Heart size={18} fill={inWishlist ? 'currentColor' : 'none'} />
            </Button>
            <Link to={`/product/${product.id}`}>
              <Button size="icon" variant="secondary" className="rounded-full">
                <Eye size={18} />
              </Button>
            </Link>
          </div>
        </div>

        {/* Info */}
        <div className="p-4 space-y-2">
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{product.category}</p>
          <h3 className="font-heading font-semibold text-sm line-clamp-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <StarRating rating={product.rating} count={product.reviewCount} />
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center space-x-2">
              <span className="font-bold text-lg">${product.price}</span>
              {product.discount > 0 && (
                <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
              )}
            </div>
            <Button
              size="icon"
              variant="primary"
              onClick={handleAddToCart}
              className="rounded-full h-9 w-9 shadow-lg hover:scale-110"
            >
              <ShoppingCart size={16} />
            </Button>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default ProductCard
