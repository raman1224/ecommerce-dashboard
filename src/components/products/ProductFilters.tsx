// src/components/products/ProductFilters.tsx
'use client'

import { memo, useCallback, useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  X, 
  ChevronDown, 
  ChevronUp,
  SlidersHorizontal,
  Star
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Category } from '@/types'

interface ProductFiltersProps {
  categories: Category[]
  onFilterChange?: () => void
}

// Define the section type
type FilterSection = 'categories' | 'price' | 'rating'

interface FilterContentProps {
  expandedSections: Record<FilterSection, boolean>
  toggleSection: (section: FilterSection) => void
  selectedCategory: string | null
  setSelectedCategory: (category: string | null) => void
  priceRange: [number, number]
  setPriceRange: (range: [number, number]) => void
  selectedRating: number | null
  setSelectedRating: (rating: number | null) => void
  categories: Category[]
  clearFilters: () => void
}

const ProductFilters = memo(({ categories, onFilterChange }: ProductFiltersProps) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [isOpen, setIsOpen] = useState(false)
  const [expandedSections, setExpandedSections] = useState<Record<FilterSection, boolean>>({
    categories: true,
    price: true,
    rating: true
  })
  
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    searchParams.get('category')
  )
  const [priceRange, setPriceRange] = useState<[number, number]>([
    Number(searchParams.get('minPrice')) || 0,
    Number(searchParams.get('maxPrice')) || 1000
  ])
  const [selectedRating, setSelectedRating] = useState<number | null>(
    Number(searchParams.get('rating')) || null
  )

  const updateFilters = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString())
    
    if (selectedCategory) {
      params.set('category', selectedCategory)
    } else {
      params.delete('category')
    }
    
    params.set('minPrice', priceRange[0].toString())
    params.set('maxPrice', priceRange[1].toString())
    
    if (selectedRating) {
      params.set('rating', selectedRating.toString())
    } else {
      params.delete('rating')
    }
    
    router.push(`/products?${params.toString()}`)
    onFilterChange?.()
  }, [selectedCategory, priceRange, selectedRating, router, searchParams, onFilterChange])

  useEffect(() => {
    const timeout = setTimeout(updateFilters, 500)
    return () => clearTimeout(timeout)
  }, [priceRange, updateFilters])

  const clearFilters = useCallback(() => {
    setSelectedCategory(null)
    setPriceRange([0, 1000])
    setSelectedRating(null)
    router.push('/products')
  }, [router])

  const toggleSection = useCallback((section: FilterSection) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }, [])

  return (
    <>
      {/* Mobile Filter Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed bottom-20 right-4 z-40 w-14 h-14 gradient-bg rounded-full shadow-lg flex items-center justify-center text-white"
      >
        <SlidersHorizontal className="w-6 h-6" />
      </button>

      {/* Desktop Filters */}
      <div className="hidden lg:block w-80 flex-shrink-0">
        <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-24">
          <FilterContent
            expandedSections={expandedSections}
            toggleSection={toggleSection}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            selectedRating={selectedRating}
            setSelectedRating={setSelectedRating}
            categories={categories}
            clearFilters={clearFilters}
          />
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-50 lg:hidden"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-50 lg:hidden overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold gradient-text">Filters</h2>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <FilterContent
                  expandedSections={expandedSections}
                  toggleSection={toggleSection}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  priceRange={priceRange}
                  setPriceRange={setPriceRange}
                  selectedRating={selectedRating}
                  setSelectedRating={setSelectedRating}
                  categories={categories}
                  clearFilters={clearFilters}
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
})

const FilterContent = memo(({
  expandedSections,
  toggleSection,
  selectedCategory,
  setSelectedCategory,
  priceRange,
  setPriceRange,
  selectedRating,
  setSelectedRating,
  categories,
  clearFilters
}: FilterContentProps) => {
  return (
    <div className="space-y-6">
      {/* Categories */}
      <div className="border-b border-gray-200 pb-6">
        <button
          onClick={() => toggleSection('categories')}
          className="flex items-center justify-between w-full text-left mb-4"
        >
          <span className="text-lg font-semibold">Categories</span>
          {expandedSections.categories ? (
            <ChevronUp className="w-5 h-5 text-gray-500" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-500" />
          )}
        </button>
        
        <AnimatePresence>
          {expandedSections.categories && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="space-y-2 overflow-hidden"
            >
              <button
                onClick={() => setSelectedCategory(null)}
                className={cn(
                  "block w-full text-left px-4 py-2 rounded-xl transition-all",
                  !selectedCategory
                    ? "bg-primary-50 text-primary-600 font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                )}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={typeof cat === 'string' ? cat : cat.name}
                  onClick={() => setSelectedCategory(typeof cat === 'string' ? cat : cat.name)}
                  className={cn(
                    "block w-full text-left px-4 py-2 rounded-xl capitalize transition-all",
                    selectedCategory === (typeof cat === 'string' ? cat : cat.name)
                      ? "bg-primary-50 text-primary-600 font-medium"
                      : "text-gray-600 hover:bg-gray-50"
                  )}
                >
                  {typeof cat === 'string' ? cat : cat.name}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Price Range */}
      <div className="border-b border-gray-200 pb-6">
        <button
          onClick={() => toggleSection('price')}
          className="flex items-center justify-between w-full text-left mb-4"
        >
          <span className="text-lg font-semibold">Price Range</span>
          {expandedSections.price ? (
            <ChevronUp className="w-5 h-5 text-gray-500" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-500" />
          )}
        </button>
        
        <AnimatePresence>
          {expandedSections.price && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="space-y-4 overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">${priceRange[0]}</span>
                <span className="text-sm text-gray-600">${priceRange[1]}</span>
              </div>
              <input
                type="range"
                min="0"
                max="1000"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                className="w-full"
              />
              <input
                type="range"
                min="0"
                max="1000"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                className="w-full"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Rating */}
      <div className="border-b border-gray-200 pb-6">
        <button
          onClick={() => toggleSection('rating')}
          className="flex items-center justify-between w-full text-left mb-4"
        >
          <span className="text-lg font-semibold">Rating</span>
          {expandedSections.rating ? (
            <ChevronUp className="w-5 h-5 text-gray-500" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-500" />
          )}
        </button>
        
        <AnimatePresence>
          {expandedSections.rating && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="space-y-2 overflow-hidden"
            >
              {[4, 3, 2, 1].map((rating) => (
                <button
                  key={rating}
                  onClick={() => setSelectedRating(selectedRating === rating ? null : rating)}
                  className={cn(
                    "flex items-center space-x-2 px-4 py-2 rounded-xl w-full transition-all",
                    selectedRating === rating
                      ? "bg-primary-50 text-primary-600"
                      : "text-gray-600 hover:bg-gray-50"
                  )}
                >
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "w-4 h-4",
                          i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                        )}
                      />
                    ))}
                  </div>
                  <span>& Up</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Clear Filters */}
      <button
        onClick={clearFilters}
        className="w-full px-6 py-3 border-2 border-primary-600 text-primary-600 rounded-xl font-medium hover:bg-primary-50 transition-all"
      >
        Clear All Filters
      </button>
    </div>
  )
})

FilterContent.displayName = 'FilterContent'
ProductFilters.displayName = 'ProductFilters'

export default ProductFilters