import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ChevronRight, CreditCard, Truck, User, ArrowLeft } from 'lucide-react'
import { useCartStore } from '../store/useCartStore'
import Button from '../components/ui/Button'
import { toast } from 'react-hot-toast'

const steps = [
  { id: 1, title: 'Shipping', icon: Truck },
  { id: 2, title: 'Payment', icon: CreditCard },
  { id: 3, title: 'Review', icon: Check }
]

const Checkout = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const { cart, getTotalPrice, clearCart } = useCartStore()
  const navigate = useNavigate()
  
  const totalPrice = getTotalPrice()
  const shipping = totalPrice > 100 ? 0 : 15
  const total = totalPrice + shipping

  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zip: '',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const nextStep = () => {
    if (currentStep === 1) {
      if (!formData.email || !formData.address || !formData.city) {
        toast.error('Please fill in all shipping details')
        return
      }
    }
    if (currentStep === 2) {
      if (!formData.cardNumber || !formData.cvv) {
        toast.error('Please fill in payment details')
        return
      }
    }
    if (currentStep < 3) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const handlePlaceOrder = () => {
    const loadingToast = toast.loading('Processing your order...')
    setTimeout(() => {
      toast.dismiss(loadingToast)
      clearCart()
      navigate('/order-confirmation')
    }, 2000)
  }

  if (cart.length === 0 && currentStep !== 4) {
    navigate('/cart')
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="container-custom py-12"
    >
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-heading font-bold mb-8 text-center">Checkout</h1>

        {/* Stepper */}
        <div className="flex justify-between items-center mb-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-muted -translate-y-1/2 z-0" />
          {steps.map((step) => (
            <div key={step.id} className="relative z-10 flex flex-col items-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-300 ${
                currentStep >= step.id ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'
              }`}>
                <step.icon size={20} />
              </div>
              <span className={`text-xs mt-2 font-bold ${currentStep >= step.id ? 'text-primary' : 'text-muted-foreground'}`}>
                {step.title}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form Area */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <h3 className="text-xl font-bold">Shipping Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Email Address</label>
                      <input name="email" value={formData.email} onChange={handleChange} type="email" className="w-full mt-1 bg-muted/50 border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary" placeholder="email@example.com" />
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase text-muted-foreground">First Name</label>
                      <input name="firstName" value={formData.firstName} onChange={handleChange} className="w-full mt-1 bg-muted/50 border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary" />
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase text-muted-foreground">Last Name</label>
                      <input name="lastName" value={formData.lastName} onChange={handleChange} className="w-full mt-1 bg-muted/50 border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary" />
                    </div>
                    <div className="col-span-2">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Address</label>
                      <input name="address" value={formData.address} onChange={handleChange} className="w-full mt-1 bg-muted/50 border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary" />
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase text-muted-foreground">City</label>
                      <input name="city" value={formData.city} onChange={handleChange} className="w-full mt-1 bg-muted/50 border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary" />
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase text-muted-foreground">ZIP Code</label>
                      <input name="zip" value={formData.zip} onChange={handleChange} className="w-full mt-1 bg-muted/50 border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary" />
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <h3 className="text-xl font-bold">Payment Details</h3>
                  <div className="space-y-4">
                    <div className="p-4 border-2 border-primary rounded-xl bg-primary/5 flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <CreditCard size={24} className="text-primary" />
                        <div>
                          <p className="font-bold">Credit / Debit Card</p>
                          <p className="text-xs text-muted-foreground">Secure checkout powered by Stripe</p>
                        </div>
                      </div>
                      <Check size={20} className="text-primary" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className="col-span-2">
                        <label className="text-xs font-bold uppercase text-muted-foreground">Name on Card</label>
                        <input name="cardName" value={formData.cardName} onChange={handleChange} className="w-full mt-1 bg-muted/50 border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary" />
                      </div>
                      <div className="col-span-2">
                        <label className="text-xs font-bold uppercase text-muted-foreground">Card Number</label>
                        <input name="cardNumber" value={formData.cardNumber} onChange={handleChange} className="w-full mt-1 bg-muted/50 border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary" placeholder="0000 0000 0000 0000" />
                      </div>
                      <div>
                        <label className="text-xs font-bold uppercase text-muted-foreground">Expiry Date</label>
                        <input name="expiry" value={formData.expiry} onChange={handleChange} className="w-full mt-1 bg-muted/50 border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary" placeholder="MM/YY" />
                      </div>
                      <div>
                        <label className="text-xs font-bold uppercase text-muted-foreground">CVV</label>
                        <input name="cvv" value={formData.cvv} onChange={handleChange} className="w-full mt-1 bg-muted/50 border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary" placeholder="123" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <h3 className="text-xl font-bold">Review Order</h3>
                  <div className="bg-muted/30 p-6 rounded-2xl space-y-4">
                    <div className="flex justify-between border-b pb-4">
                      <div>
                        <p className="text-xs font-bold uppercase text-muted-foreground">Shipping to</p>
                        <p className="mt-1">{formData.firstName} {formData.lastName}</p>
                        <p className="text-sm">{formData.address}, {formData.city}, {formData.zip}</p>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => setCurrentStep(1)}>Edit</Button>
                    </div>
                    <div className="flex justify-between">
                      <div>
                        <p className="text-xs font-bold uppercase text-muted-foreground">Payment Method</p>
                        <p className="mt-1">Card ending in •••• {formData.cardNumber.slice(-4)}</p>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => setCurrentStep(2)}>Edit</Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex justify-between mt-12">
              <Button 
                variant="ghost" 
                onClick={prevStep} 
                disabled={currentStep === 1}
                className="space-x-2"
              >
                <ArrowLeft size={18} />
                <span>Back</span>
              </Button>
              {currentStep < 3 ? (
                <Button onClick={nextStep} className="px-10">
                  Next Step
                </Button>
              ) : (
                <Button onClick={handlePlaceOrder} className="px-10 bg-green-600 hover:bg-green-700">
                  Place Order
                </Button>
              )}
            </div>
          </div>

          {/* Sidebar Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card border rounded-2xl p-6 sticky top-28">
              <h3 className="font-bold mb-6">Order Summary</h3>
              <div className="space-y-4 max-h-[300px] overflow-y-auto mb-6 pr-2">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{item.quantity}x {item.name}</span>
                    <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-2 border-t pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-2">
                  <span>Total</span>
                  <span className="text-primary">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Checkout
