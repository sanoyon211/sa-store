import { motion, AnimatePresence } from 'framer-motion'
import { X, ShoppingBag, Trash2, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCartStore } from '../store/useCartStore'
import Button from './ui/Button'

const CartDrawer = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, getTotalPrice } = useCartStore()
  const totalPrice = getTotalPrice()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-[100] backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-background z-[101] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <ShoppingBag size={20} className="text-primary" />
                <h2 className="text-xl font-bold">Your Cart ({cart.length})</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {cart.length > 0 ? (
                cart.map((item) => (
                  <div key={item.id} className="flex space-x-4">
                    <div className="w-20 h-20 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                      <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-bold text-sm line-clamp-1">{item.name}</h4>
                      <p className="text-xs text-muted-foreground">{item.quantity} x ${item.price}</p>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-xs text-red-500 mt-2 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                    <p className="font-bold">${(item.quantity * item.price).toFixed(2)}</p>
                  </div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <ShoppingBag size={48} className="text-muted-foreground opacity-20" />
                  <p className="text-muted-foreground">Your cart is empty</p>
                  <Button variant="outline" onClick={onClose}>Start Shopping</Button>
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t bg-muted/30 space-y-4">
                <div className="flex justify-between items-center text-lg">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-bold text-primary">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Link to="/cart" className="w-full" onClick={onClose}>
                    <Button variant="outline" className="w-full">View Cart</Button>
                  </Link>
                  <Link to="/checkout" className="w-full" onClick={onClose}>
                    <Button className="w-full space-x-2">
                      <span>Checkout</span>
                      <ArrowRight size={16} />
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default CartDrawer
