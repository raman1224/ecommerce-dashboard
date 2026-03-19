'use client'

import { memo, useCallback, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import type { Product } from '@/types'
import { useAppDispatch } from '@/hooks/useAppSelector'
import { addToCart } from '@/store/slices/cartSlice'
import toast from 'react-hot-toast'

interface ProductCardProps {
  product: Product
  priority?: boolean
}

const ProductCard = memo(({ product, priority = false }: ProductCardProps) => {
  const dispatch = useAppDispatch()
  const [imageError, setImageError] = useState(false)
  const [isAdding, setIsAdding] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

const handleAddToCart = useCallback(async (e: React.MouseEvent) => {
  e.preventDefault()
  e.stopPropagation()
  
  setIsAdding(true)
  try {
    dispatch(addToCart({ product, quantity: 1 }))
  } catch (error) {
    toast.error('Failed to add to cart')
  } finally {
    setIsAdding(false)
  }
}, [dispatch, product])
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -8 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
    >
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative h-64 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
          <Image
            src={imageError ? '/placeholder-image.jpg' : product.image}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-contain p-6 transition-transform duration-500 group-hover:scale-110"
            priority={priority}
            onError={() => setImageError(true)}
          />
          
          {/* Discount Badge */}
          <div className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            -20%
          </div>
          
          {/* Rating Badge */}
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-semibold shadow-lg">
            <span className="text-yellow-400 mr-1">★</span>
            {product.rating.rate.toFixed(1)}
          </div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
            className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/50 to-transparent"
          >
            <button
              onClick={handleAddToCart}
              disabled={isAdding}
              className="w-full bg-white text-gray-900 py-2 rounded-lg font-semibold hover:bg-primary-600 hover:text-white transition-all duration-300 disabled:opacity-50"
            >
              {isAdding ? 'Adding...' : 'Quick Add'}
            </button>
          </motion.div>
        </div>
        
        <div className="p-5">
          <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 min-h-[48px]">
            {product.title}
          </h3>
          
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500 capitalize bg-gray-100 px-3 py-1 rounded-full">
              {product.category}
            </span>
            <div className="flex items-center text-sm text-gray-500">
              <span className="text-yellow-400 mr-1">★</span>
              <span>{product.rating.count} reviews</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <span className="text-2xl font-bold text-primary-600">
                ${product.price.toFixed(2)}
              </span>
              {product.price > 100 && (
                <span className="ml-2 text-sm text-gray-400 line-through">
                  ${(product.price * 1.2).toFixed(2)}
                </span>
              )}
            </div>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleAddToCart}
              disabled={isAdding}
              className="bg-primary-600 text-white p-3 rounded-full hover:bg-primary-700 transition-colors disabled:opacity-50"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.div>
  )
})

ProductCard.displayName = 'ProductCard'

export default ProductCard