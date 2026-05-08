import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ShieldCheck, Truck, RotateCcw, CreditCard } from 'lucide-react'
import HeroBanner from '../components/HeroBanner'
import CategoryGrid from '../components/CategoryGrid'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import Button from '../components/ui/Button'
import TestimonialSlider from '../components/TestimonialSlider'

const features = [
  { icon: Truck, title: 'Free Shipping', desc: 'On orders over $100' },
  { icon: ShieldCheck, title: 'Secure Payment', desc: '100% secure payment' },
  { icon: RotateCcw, title: 'Easy Returns', desc: '30-day return policy' },
  { icon: CreditCard, title: 'Best Prices', desc: 'Guaranteed best prices' },
]

const Home = () => {
  const featuredProducts = products.slice(0, 4)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-transition-wrapper"
    >
      <HeroBanner />

      {/* Features Section */}
      <section className="py-12 border-b">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((item, index) => (
              <div key={index} className="flex flex-col items-center text-center space-y-2">
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                  <item.icon size={24} />
                </div>
                <h4 className="font-bold text-sm">{item.title}</h4>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CategoryGrid />

      {/* Featured Products */}
      <section className="py-20 bg-muted/30">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold">Featured Products</h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Our handpicked selection of top-performing products that our customers love.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link to="/products">
              <Button size="lg" variant="outline">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <TestimonialSlider />

      {/* Promo Banner */}
      <section className="py-20">
        <div className="container-custom">
          <div className="relative rounded-3xl overflow-hidden h-[400px]">
            <img 
              src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=1600" 
              className="absolute inset-0 w-full h-full object-cover"
              alt="Promo"
            />
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-center p-8">
              <div className="max-w-2xl space-y-6">
                <h2 className="text-4xl md:text-6xl font-heading font-bold text-white">
                  Get <span className="text-primary">20% Off</span> Your First Order
                </h2>
                <p className="text-white/80 text-lg">
                  Subscribe to our newsletter and stay updated with the latest trends and exclusive offers.
                </p>
                <form className="flex max-w-md mx-auto">
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="flex-grow bg-white border-none px-6 py-4 rounded-l-xl focus:ring-0 text-black"
                  />
                  <Button className="rounded-l-none rounded-r-xl px-8 h-auto">
                    Subscribe
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  )
}

export default Home
