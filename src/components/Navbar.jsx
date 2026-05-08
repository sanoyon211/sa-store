import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, ShoppingCart, Heart, User, Sun, Moon, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useThemeStore } from '../store/useThemeStore'
import { useCartStore } from '../store/useCartStore'
import { useWishlistStore } from '../store/useUserStore'
import CartDrawer from './CartDrawer'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const { theme, toggleTheme } = useThemeStore()
  const cartCount = useCartStore((state) => state.getCartCount())
  const wishlistCount = useWishlistStore((state) => state.wishlist.length)
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setIsScrolled(currentScrollY > 20)
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false) // Scrolling down
      } else {
        setIsVisible(true) // Scrolling up
      }
      setLastScrollY(currentScrollY)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  return (
    <>
      <nav className={`sticky top-0 z-50 transition-all duration-500 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      } ${
        isScrolled ? 'bg-background/80 backdrop-blur-md shadow-sm' : 'bg-background'
      }`}>
        <div className="container-custom py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-heading font-bold text-primary tracking-tighter">
              SA STORE
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/products" className="text-sm font-medium hover:text-primary transition-colors">Shop</Link>
              <Link to="/category/Electronics" className="text-sm font-medium hover:text-primary transition-colors">Electronics</Link>
              <Link to="/category/Apparel" className="text-sm font-medium hover:text-primary transition-colors">Apparel</Link>
            </div>

            <div className="flex items-center space-x-4">
              <button onClick={() => navigate('/search')} className="p-2 hover:bg-muted rounded-full transition-colors">
                <Search size={20} />
              </button>
              <Link to="/wishlist" className="p-2 hover:bg-muted rounded-full transition-colors relative">
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute top-0 right-0 bg-primary text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <button 
                onClick={() => setIsCartOpen(true)}
                className="p-2 hover:bg-muted rounded-full transition-colors relative"
              >
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-primary text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
              <button onClick={toggleTheme} className="p-2 hover:bg-muted rounded-full transition-colors">
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </button>
              <Link to="/auth" className="p-2 hover:bg-muted rounded-full transition-colors">
                <User size={20} />
              </Link>
              
              <button 
                className="md:hidden p-2"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-background border-t"
            >
              <div className="container-custom py-4 flex flex-col space-y-4">
                <Link to="/products" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Shop</Link>
                <Link to="/category/Electronics" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Electronics</Link>
                <Link to="/category/Apparel" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Apparel</Link>
                <Link to="/profile" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>My Account</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  )
}

export default Navbar
