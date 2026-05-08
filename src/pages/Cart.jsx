import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus } from 'lucide-react'
import { useCartStore } from '../store/useCartStore'
import Button from '../components/ui/Button'
import Breadcrumbs from '../components/Breadcrumbs'

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCartStore()
  const totalPrice = getTotalPrice()
  const shippingThreshold = 100
  const shippingFee = totalPrice >= shippingThreshold ? 0 : 15
  const grandTotal = totalPrice + shippingFee

  if (cart.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="container-custom py-20 text-center"
      >
        <div className="bg-muted w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag size={48} className="text-muted-foreground" />
        </div>
        <h2 className="text-3xl font-heading font-bold mb-4">Your cart is empty</h2>
        <p className="text-muted-foreground mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/products">
          <Button size="lg">Start Shopping</Button>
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
      <h1 className="text-4xl font-heading font-bold mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence>
            {cart.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex flex-col sm:flex-row items-center bg-card border rounded-2xl p-4 gap-6"
              >
                <div className="w-24 h-24 bg-muted rounded-xl overflow-hidden flex-shrink-0">
                  <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-grow space-y-1 text-center sm:text-left">
                  <h3 className="font-bold hover:text-primary transition-colors">
                    <Link to={`/product/${item.id}`}>{item.name}</Link>
                  </h3>
                  <p className="text-xs text-muted-foreground uppercase">{item.category}</p>
                  <p className="font-bold text-lg text-primary">${item.price}</p>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="flex items-center border rounded-lg">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 hover:bg-muted"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-10 text-center font-bold">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 hover:bg-muted"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-muted-foreground hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <div className="space-y-6">
          <div className="bg-muted/30 border rounded-2xl p-6 space-y-6">
            <h3 className="text-xl font-bold">Order Summary</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-bold">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-bold">{shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}</span>
              </div>
              {totalPrice < shippingThreshold && (
                <p className="text-[10px] text-primary bg-primary/10 p-2 rounded">
                  Add ${(shippingThreshold - totalPrice).toFixed(2)} more for FREE shipping!
                </p>
              )}
              <div className="border-t pt-4 flex justify-between text-xl">
                <span className="font-bold">Total</span>
                <span className="font-bold text-primary">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <Link to="/checkout" className="block w-full">
              <Button className="w-full h-14 space-x-2">
                <span>Checkout</span>
                <ArrowRight size={20} />
              </Button>
            </Link>
          </div>

          <div className="bg-card border rounded-2xl p-6">
            <h4 className="font-bold mb-4">Promo Code</h4>
            <div className="flex space-x-2">
              <input 
                type="text" 
                placeholder="Enter code" 
                className="bg-muted border-none px-4 py-2 rounded-lg flex-grow focus:ring-1 focus:ring-primary"
              />
              <Button variant="outline">Apply</Button>
            </div>
            <p className="text-[10px] text-muted-foreground mt-2 italic">Try "SAVE10" for 10% off (mock)</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Cart
