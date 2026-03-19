// src/components/products/ProductCard.tsx
'use client'

import { memo, useCallback, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import type { Product } from '@/types'
import { useAppDispatch } from '@/hooks/useAppSelector'
import { addToCart } from '@/store/slices/cartSlice'
import toast from 'react-hot-toast'
import { ShoppingCart, Eye, Star, Heart } from 'lucide-react'

interface ProductCardProps {
  product: Product
  priority?: boolean
}

const ProductCard = memo(({ product, priority = false }: ProductCardProps) => {
  const dispatch = useAppDispatch()
  const [imageError, setImageError] = useState(false)
  const [isAdding, setIsAdding] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  const handleAddToCart = useCallback(async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    setIsAdding(true)
    try {
      dispatch(addToCart({ product, quantity: 1 }))
      toast.success('Added to cart!')
    } catch (error) {
      toast.error('Failed to add to cart')
    } finally {
      setIsAdding(false)
    }
  }, [dispatch, product])

  const handleLike = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsLiked(!isLiked)
    toast.success(isLiked ? 'Removed from wishlist' : 'Added to wishlist')
  }, [isLiked])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -8 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden h-full flex flex-col"
    >
      <Link href={`/products/${product.id}`} className="block flex-1 flex flex-col">
        {/* Image Container - Fixed height */}
        <div className="relative h-56 sm:h-64 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden flex-shrink-0">
          <Image
            src={imageError ? '/images/placeholder.jpg' : product.image}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-contain p-4 sm:p-6 transition-transform duration-500 group-hover:scale-110"
            priority={priority}
            onError={() => setImageError(true)}
          />
          
          {/* Discount Badge */}
          <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full z-10">
            -20%
          </div>
          
          {/* Rating Badge */}
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1 text-xs sm:text-sm font-semibold shadow-lg z-10">
            <span className="text-yellow-400 mr-1">★</span>
            {product.rating.rate.toFixed(1)}
          </div>

          {/* Wishlist Button */}
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0 }}
            onClick={handleLike}
            className="absolute bottom-3 left-3 bg-white p-2 rounded-full shadow-lg hover:bg-red-50 transition-colors z-10"
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
          </motion.button>

          {/* Quick Actions Overlay */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center gap-3"
              >
                <motion.button
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleAddToCart}
                  disabled={isAdding}
                  className="bg-white text-primary-600 p-3 rounded-full hover:bg-primary-600 hover:text-white transition-colors shadow-lg"
                >
                  <ShoppingCart className="w-5 h-5" />
                </motion.button>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <Link href={`/products/${product.id}`}>
                    <button className="bg-white text-gray-600 p-3 rounded-full hover:bg-gray-800 hover:text-white transition-colors shadow-lg">
                      <Eye className="w-5 h-5" />
                    </button>
                  </Link>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        {/* Content Container - Flex grow to fill remaining space */}
        <div className="p-4 sm:p-5 flex-1 flex flex-col">
          {/* Title with fixed min-height and line-clamp */}
          <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 min-h-[3rem] sm:min-h-[3.5rem] text-sm sm:text-base">
            {product.title}
          </h3>
          
          {/* Category and Reviews - Fixed height */}
          <div className="flex items-center justify-between mb-3 min-h-[2rem]">
            <span className="text-xs sm:text-sm text-gray-500 capitalize bg-gray-100 px-2 sm:px-3 py-1 rounded-full">
              {product.category.length > 15 
                ? `${product.category.substring(0, 15)}...` 
                : product.category}
            </span>
            <div className="flex items-center text-xs sm:text-sm text-gray-500">
              <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 mr-1 fill-yellow-400" />
              <span>({product.rating.count})</span>
            </div>
          </div>
          
          {/* Price Section - Always at bottom */}
          <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-100">
            <div>
              <span className="text-xl sm:text-2xl font-bold text-primary-600">
                ${product.price.toFixed(2)}
              </span>
              {product.price > 100 && (
                <span className="ml-2 text-xs sm:text-sm text-gray-400 line-through">
                  ${(product.price * 1.2).toFixed(2)}
                </span>
              )}
            </div>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleAddToCart}
              disabled={isAdding}
              className="bg-primary-600 text-white p-2 sm:p-3 rounded-full hover:bg-primary-700 transition-colors disabled:opacity-50"
              aria-label="Add to cart"
            >
              <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.div>
  )
})

ProductCard.displayName = 'ProductCard'

export default ProductCard