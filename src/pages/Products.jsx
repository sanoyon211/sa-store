import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Filter, Grid, List, SlidersHorizontal } from 'lucide-react'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import FilterSidebar from '../components/FilterSidebar'
import Breadcrumbs from '../components/Breadcrumbs'
import Button from '../components/ui/Button'

const Products = () => {
  const [filteredProducts, setFilteredProducts] = useState(products)
  const [sortBy, setSortBy] = useState('newest')
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [filters, setFilters] = useState({
    category: 'All',
    maxPrice: 500,
    minRating: 0
  })

  useEffect(() => {
    let result = products.filter(p => {
      const categoryMatch = filters.category === 'All' || p.category === filters.category
      const priceMatch = p.price <= filters.maxPrice
      const ratingMatch = p.rating >= filters.minRating
      return categoryMatch && priceMatch && ratingMatch
    })

    // Sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      default:
        result.sort((a, b) => b.id - a.id) // Newest
    }

    setFilteredProducts(result)
  }, [filters, sortBy])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="container-custom pb-20"
    >
      <Breadcrumbs />

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar - Desktop */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <FilterSidebar filters={filters} setFilters={setFilters} />
        </aside>

        {/* Product Listing */}
        <div className="flex-grow">
          {/* Controls */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-heading font-bold">Shop All</h1>
              <p className="text-sm text-muted-foreground mt-1">Showing {filteredProducts.length} results</p>
            </div>

            <div className="flex items-center space-x-4 w-full md:w-auto">
              <Button 
                variant="outline" 
                size="sm" 
                className="lg:hidden flex-grow md:flex-none"
                onClick={() => setIsFilterOpen(true)}
              >
                <Filter size={16} className="mr-2" /> Filters
              </Button>

              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-background border border-input rounded-lg px-4 py-2 text-sm focus:ring-primary focus:border-primary flex-grow md:flex-none"
              >
                <option value="newest">Sort by: Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {/* Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="bg-muted p-6 rounded-full mb-4">
                <SlidersHorizontal size={48} className="text-muted-foreground" />
              </div>
              <h3 className="text-xl font-bold">No products found</h3>
              <p className="text-muted-foreground mt-2">Try adjusting your filters to find what you're looking for.</p>
              <Button 
                variant="primary" 
                className="mt-6"
                onClick={() => setFilters({ category: 'All', maxPrice: 500, minRating: 0 })}
              >
                Clear All Filters
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Sidebar */}
      <FilterSidebar 
        filters={filters} 
        setFilters={setFilters} 
        isOpen={isFilterOpen} 
        onClose={() => setIsFilterOpen(false)} 
      />
    </motion.div>
  )
}

export default Products
