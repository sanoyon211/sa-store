import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search as SearchIcon, X, SlidersHorizontal } from 'lucide-react'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import Breadcrumbs from '../components/Breadcrumbs'
import Button from '../components/ui/Button'

const Search = () => {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [suggestions, setSuggestions] = useState([])

  useEffect(() => {
    if (query.trim() === '') {
      setResults([])
      setSuggestions([])
      return
    }

    const filtered = products.filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
    )

    setResults(filtered)
    setSuggestions(filtered.slice(0, 5).map(p => p.name))
  }, [query])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="container-custom pb-20"
    >
      <Breadcrumbs />
      
      <div className="max-w-3xl mx-auto mt-10">
        <div className="relative">
          <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-muted-foreground" size={24} />
          <input 
            type="text" 
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for products, categories..." 
            className="w-full bg-muted/50 border-none rounded-3xl pl-16 pr-16 py-6 text-xl focus:ring-2 focus:ring-primary shadow-lg"
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="absolute right-6 top-1/2 -translate-y-1/2 p-2 hover:bg-muted rounded-full"
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* Suggestions */}
        <AnimatePresence>
          {query && results.length > 0 && results.length < products.length && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-8"
            >
              <div className="flex justify-between items-end mb-8">
                <h2 className="text-2xl font-heading font-bold">Search Results for "{query}"</h2>
                <p className="text-muted-foreground text-sm">{results.length} results found</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {results.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!query && (
          <div className="mt-12 text-center">
            <h3 className="text-muted-foreground font-bold uppercase tracking-widest text-xs mb-6">Popular Searches</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {['Headphones', 'Watch', 'Minimalist', 'Tech', 'Organic'].map(tag => (
                <button 
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="px-6 py-2 bg-muted rounded-full hover:bg-primary hover:text-white transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {query && results.length === 0 && (
          <div className="mt-20 text-center">
            <div className="bg-muted w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <SearchIcon size={32} className="text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold">No results found for "{query}"</h3>
            <p className="text-muted-foreground mt-2">Try checking your spelling or using more general terms.</p>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default Search
