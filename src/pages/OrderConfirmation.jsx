import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle, Package, ArrowRight } from 'lucide-react'
import Button from '../components/ui/Button'

const OrderConfirmation = () => {
  const orderNumber = Math.floor(Math.random() * 900000) + 100000

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="container-custom py-20 text-center"
    >
      <div className="max-w-lg mx-auto bg-card border rounded-3xl p-12 shadow-2xl">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
          className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <CheckCircle size={48} />
        </motion.div>
        
        <h1 className="text-4xl font-heading font-bold mb-4">Order Confirmed!</h1>
        <p className="text-muted-foreground mb-8 text-lg">
          Thank you for your purchase. We've received your order and we'll start processing it right away.
        </p>

        <div className="bg-muted p-6 rounded-2xl mb-8 flex justify-between items-center text-left">
          <div>
            <p className="text-xs font-bold uppercase text-muted-foreground">Order Number</p>
            <p className="text-xl font-mono font-bold">#AG-{orderNumber}</p>
          </div>
          <div className="bg-primary/10 p-3 rounded-xl text-primary">
            <Package size={24} />
          </div>
        </div>

        <div className="space-y-4">
          <Link to="/products" className="block">
            <Button size="lg" className="w-full">Continue Shopping</Button>
          </Link>
          <Link to="/profile" className="block">
            <Button variant="ghost" size="lg" className="w-full">View My Orders</Button>
          </Link>
        </div>
      </div>

      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-12 text-muted-foreground"
      >
        A confirmation email has been sent to your inbox.
      </motion.p>
    </motion.div>
  )
}

export default OrderConfirmation
