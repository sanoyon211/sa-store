import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import Breadcrumbs from '../components/Breadcrumbs'
import NotFound from './NotFound'

const Category = () => {
  const { category } = useParams()
  
  const filteredProducts = products.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  )

  if (filteredProducts.length === 0) {
    return <NotFound />
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="container-custom pb-20"
    >
      <Breadcrumbs />
      
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-heading font-bold capitalize mb-4">{category}</h1>
        <p className="text-muted-foreground">Discover our exclusive collection of {category.toLowerCase()}.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </motion.div>
  )
}

export default Category
