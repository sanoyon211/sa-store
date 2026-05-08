import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ShoppingCart, Trash2 } from 'lucide-react'
import { useWishlistStore } from '../store/useUserStore'
import { useCartStore } from '../store/useCartStore'
import { toast } from 'react-hot-toast'
import ProductCard from '../components/ProductCard'
import Breadcrumbs from '../components/Breadcrumbs'
import Button from '../components/ui/Button'
import { Link } from 'react-router-dom'

const Wishlist = () => {
  const { wishlist, toggleWishlist } = useWishlistStore()
  const addToCart = useCartStore((state) => state.addToCart)

  const handleMoveToCart = (product) => {
    addToCart(product)
    toggleWishlist(product)
    toast.success('Moved to cart!')
  }

  if (wishlist.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="container-custom py-20 text-center"
      >
        <div className="bg-muted w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
          <Heart size={48} className="text-muted-foreground" />
        </div>
        <h2 className="text-3xl font-heading font-bold mb-4">Your wishlist is empty</h2>
        <p className="text-muted-foreground mb-8">Save items you love to your wishlist to buy them later.</p>
        <Link to="/products">
          <Button size="lg">Discover Products</Button>
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="container-custom pb-20"
    >
      <Breadcrumbs />
      <h1 className="text-4xl font-heading font-bold mb-8">My Wishlist</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <AnimatePresence>
          {wishlist.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative group"
            >
              <ProductCard product={product} />
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button 
                  variant="danger" 
                  size="icon" 
                  className="rounded-full shadow-lg"
                  onClick={() => toggleWishlist(product)}
                >
                  <Trash2 size={16} />
                </Button>
              </div>
              <Button 
                className="w-full mt-4 space-x-2"
                onClick={() => handleMoveToCart(product)}
              >
                <ShoppingCart size={16} />
                <span>Move to Cart</span>
              </Button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default Wishlist
