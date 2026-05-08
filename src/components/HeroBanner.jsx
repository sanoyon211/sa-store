import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from './ui/Button'

const HeroBanner = () => {
  return (
    <section className="relative h-[600px] flex items-center overflow-hidden bg-muted">
      {/* Background Image/Gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-background to-transparent z-10" />
        <img 
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1600" 
          alt="Hero"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-xl space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
              Spring Collection 2026
            </span>
            <h1 className="text-5xl md:text-7xl font-heading font-black mt-4 leading-[1.1]">
              Elevate Your <span className="text-primary">Lifestyle</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-muted-foreground"
          >
            Discover our curated selection of premium essentials designed for the modern explorer. Quality craftsmanship meets contemporary design.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex space-x-4"
          >
            <Link to="/products">
              <Button size="lg" className="group">
                Shop Now
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </Button>
            </Link>
            <Link to="/category/Electronics">
              <Button variant="outline" size="lg">
                View Collection
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Floating Elements Animation */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="hidden lg:block absolute top-20 right-[20%] w-32 h-32 bg-primary/20 rounded-3xl blur-2xl"
      />
    </section>
  )
}

export default HeroBanner
