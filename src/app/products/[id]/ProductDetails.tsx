// src/app/products/[id]/ProductDetails.tsx
'use client'

import { useState, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import type { Product } from '@/types'
import { useAppDispatch } from '@/hooks/useAppSelector'
import { addToCart } from '@/store/slices/cartSlice'
import { useAuth } from '@/contexts/AuthContext'
import Button from '@/components/ui/Button'
import toast from 'react-hot-toast'

interface ProductDetailsProps {
  product: Product
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const dispatch = useAppDispatch()
  const { isAuthenticated } = useAuth()
  const [quantity, setQuantity] = useState(1)
  const [isAdding, setIsAdding] = useState(false)
  const [selectedImage, setSelectedImage] = useState(product.image)

  const handleAddToCart = useCallback(async () => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to cart')
      return
    }
    
    setIsAdding(true)
    try {
      dispatch(addToCart({ product, quantity }))
      toast.success('Added to cart!')
    } catch (error) {
      toast.error('Failed to add to cart')
    } finally {
      setIsAdding(false)
    }
  }, [dispatch, product, quantity, isAuthenticated])

  const handleQuantityChange = useCallback((delta: number) => {
    setQuantity(prev => Math.max(1, prev + delta))
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-4">
        <Link href="/products" className="text-primary-600 hover:underline">
          ← Back to Products
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="grid md:grid-cols-2 gap-8 p-8">
          {/* Image */}
          <div className="space-y-4">
            <div className="relative h-96 bg-gray-100 rounded-lg overflow-hidden">
              <Image
                src={selectedImage}
                alt={product.title}
                fill
                className="object-contain p-8"
                priority
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              <button
                onClick={() => setSelectedImage(product.image)}
                className={`relative h-20 bg-gray-100 rounded-lg overflow-hidden border-2 ${
                  selectedImage === product.image ? 'border-primary-600' : 'border-transparent'
                }`}
              >
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-contain p-2"
                />
              </button>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {product.title}
              </h1>
              <p className="text-sm text-gray-500 capitalize">{product.category}</p>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <span className="text-yellow-400 text-xl">★</span>
                <span className="ml-1 text-lg font-semibold">
                  {product.rating.rate}
                </span>
                <span className="ml-1 text-gray-500">
                  ({product.rating.count} reviews)
                </span>
              </div>
            </div>

            <div className="border-t border-b py-4">
              <p className="text-gray-700 leading-relaxed">
                {product.description}
              </p>
            </div>

            <div>
              <span className="text-4xl font-bold text-primary-600">
                ${product.price.toFixed(2)}
              </span>
            </div>

            {/* Quantity selector */}
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Quantity:</span>
              <div className="flex items-center border rounded-lg">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-gray-100"
                >
                  -
                </button>
                <span className="w-12 text-center">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to cart button */}
            <Button
              onClick={handleAddToCart}
              variant="primary"
              size="lg"
              fullWidth
              isLoading={isAdding}
            >
              Add to Cart
            </Button>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <svg className="w-6 h-6 mx-auto mb-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
                <p className="text-sm font-medium">Free Shipping</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <svg className="w-6 h-6 mx-auto mb-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <p className="text-sm font-medium">Secure Payment</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related products could go here */}
    </div>
  )
}