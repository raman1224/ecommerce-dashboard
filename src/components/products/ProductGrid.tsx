// src/components/products/ProductGrid.tsx
'use client'

import { memo, useMemo } from 'react'
import dynamic from 'next/dynamic'
import type { Product } from '@/types'
import Skeleton from '@/components/ui/Skeleton'

const ProductCard = dynamic(() => import('@/components/ui/ProductCard'), {
  loading: () => (
    <div className="bg-white rounded-xl p-4">
      <Skeleton variant="rectangular" height={200} />
      <Skeleton variant="text" width="80%" className="mt-4" />
      <Skeleton variant="text" width="60%" />
      <div className="flex justify-between mt-4">
        <Skeleton variant="text" width={60} />
        <Skeleton variant="text" width={40} />
      </div>
    </div>
  ),
  ssr: true,
})

interface ProductGridProps {
  products: Product[]
  isLoading?: boolean
}

const ProductGrid = memo(({ products, isLoading = false }: ProductGridProps) => {
  const gridClassName = useMemo(() => {
    return 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
  }, [])

  if (isLoading) {
    return (
      <div className={gridClassName}>
        {[...Array(8)].map((_, i) => (
          <div key={i} className="bg-white rounded-xl p-4">
            <Skeleton variant="rectangular" height={200} />
            <Skeleton variant="text" width="80%" className="mt-4" />
            <Skeleton variant="text" width="60%" />
            <div className="flex justify-between mt-4">
              <Skeleton variant="text" width={60} />
              <Skeleton variant="text" width={40} />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (!products.length) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No products found</p>
      </div>
    )
  }

  return (
    <div className={gridClassName}>
      {products.map((product, index) => (
        <ProductCard 
          key={product.id} 
          product={product} 
          priority={index < 4}
        />
      ))}
    </div>
  )
})

ProductGrid.displayName = 'ProductGrid'

export default ProductGrid