import { useState } from 'react'
import { X, ChevronDown, ChevronUp } from 'lucide-react'
import { categories } from '../data/products'

const FilterSidebar = ({ filters, setFilters, isOpen, onClose }) => {
  const [expanded, setExpanded] = useState({
    category: true,
    price: true,
    rating: true
  })

  const toggleExpand = (section) => {
    setExpanded(prev => ({ ...prev, [section]: !prev[section] }))
  }

  const handleCategoryChange = (cat) => {
    setFilters(prev => ({ ...prev, category: cat }))
  }

  const handlePriceChange = (e) => {
    setFilters(prev => ({ ...prev, maxPrice: parseInt(e.target.value) }))
  }

  const handleRatingChange = (rating) => {
    setFilters(prev => ({ ...prev, minRating: rating }))
  }

  return (
    <div className={`fixed inset-0 z-50 lg:relative lg:inset-auto lg:z-0 transition-transform duration-300 lg:translate-x-0 ${
      isOpen ? 'translate-x-0' : '-translate-x-full'
    }`}>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 lg:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      <div className="relative bg-background w-80 lg:w-full h-full lg:h-auto overflow-y-auto p-6 border-r lg:border-none">
        <div className="flex justify-between items-center mb-8 lg:hidden">
          <h2 className="text-xl font-bold">Filters</h2>
          <button onClick={onClose}><X size={24} /></button>
        </div>

        {/* Category Filter */}
        <div className="mb-8 border-b pb-6">
          <button 
            onClick={() => toggleExpand('category')}
            className="flex justify-between items-center w-full font-bold mb-4"
          >
            Categories
            {expanded.category ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
          
          {expanded.category && (
            <div className="space-y-2">
              {categories.map((cat) => (
                <label key={cat} className="flex items-center space-x-3 cursor-pointer group">
                  <input
                    type="radio"
                    name="category"
                    checked={filters.category === cat}
                    onChange={() => handleCategoryChange(cat)}
                    className="w-4 h-4 text-primary focus:ring-primary border-muted"
                  />
                  <span className={`text-sm transition-colors ${filters.category === cat ? 'text-primary font-bold' : 'group-hover:text-primary'}`}>
                    {cat}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Price Filter */}
        <div className="mb-8 border-b pb-6">
          <button 
            onClick={() => toggleExpand('price')}
            className="flex justify-between items-center w-full font-bold mb-4"
          >
            Price Range
            {expanded.price ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
          
          {expanded.price && (
            <div className="space-y-4">
              <input
                type="range"
                min="0"
                max="500"
                step="10"
                value={filters.maxPrice}
                onChange={handlePriceChange}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>$0</span>
                <span>Max: ${filters.maxPrice}</span>
              </div>
            </div>
          )}
        </div>

        {/* Rating Filter */}
        <div className="mb-8 border-b pb-6">
          <button 
            onClick={() => toggleExpand('rating')}
            className="flex justify-between items-center w-full font-bold mb-4"
          >
            Minimum Rating
            {expanded.rating ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
          
          {expanded.rating && (
            <div className="space-y-2">
              {[4, 3, 2, 1].map((rating) => (
                <label key={rating} className="flex items-center space-x-3 cursor-pointer group">
                  <input
                    type="radio"
                    name="rating"
                    checked={filters.minRating === rating}
                    onChange={() => handleRatingChange(rating)}
                    className="w-4 h-4 text-primary focus:ring-primary border-muted"
                  />
                  <span className="text-sm flex items-center">
                    {rating}+ Stars
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>

        <button 
          onClick={() => setFilters({ category: 'All', maxPrice: 500, minRating: 0 })}
          className="w-full py-3 text-sm font-bold border rounded-lg hover:bg-muted transition-colors"
        >
          Reset All Filters
        </button>
      </div>
    </div>
  )
}

export default FilterSidebar
