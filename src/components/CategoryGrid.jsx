import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Laptop, Watch, Shirt, Home, ArrowRight } from 'lucide-react'

const categories = [
  { name: 'Electronics', icon: Laptop, color: 'bg-blue-500', count: '120+ Products', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=600' },
  { name: 'Accessories', icon: Watch, color: 'bg-amber-500', count: '80+ Products', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600' },
  { name: 'Apparel', icon: Shirt, color: 'bg-rose-500', count: '200+ Products', image: 'https://images.unsplash.com/photo-1445205170230-053b830c6050?auto=format&fit=crop&q=80&w=600' },
  { name: 'Home Decor', icon: Home, color: 'bg-emerald-500', count: '50+ Products', image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&q=80&w=600' },
]

const CategoryGrid = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container-custom">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold">Shop by Category</h2>
            <p className="text-muted-foreground mt-2">Find exactly what you're looking for</p>
          </div>
          <Link to="/products" className="text-primary font-medium flex items-center hover:underline group">
            Browse All <ArrowRight size={18} className="ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-[300px] rounded-2xl overflow-hidden cursor-pointer"
            >
              <Link to={`/category/${cat.name}`}>
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                  <div className={`${cat.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <cat.icon size={24} />
                  </div>
                  <h3 className="text-2xl font-bold">{cat.name}</h3>
                  <p className="text-sm opacity-80">{cat.count}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CategoryGrid
