// src/app/products/ProductsClient.tsx
'use client'

import { useState, useMemo, useEffect, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import dynamic from 'next/dynamic'
import type { Product, Category } from '@/types'
import { useAppSelector, useAppDispatch } from '@/hooks/useAppSelector'
import { setCategory, setPriceRange, setSearchQuery, setSort } from '@/store/slices/filterSlice'
import { ProductSkeleton } from '@/components/ui/ProductSkeleton'

const ProductGrid = dynamic(() => import('@/components/products/ProductGrid'), {
  ssr: false,
  loading: () => <ProductSkeleton count={8} />
})

const ProductFilters = dynamic(() => import('@/components/products/ProductFilters'), {
  ssr: false
})

const Pagination = dynamic(() => import('@/components/products/Pagination'), {
  ssr: false
})

interface ProductsClientProps {
  initialProducts: Product[]
  categories: Category[]
  searchParams: { [key: string]: string | string[] | undefined }
}

const ITEMS_PER_PAGE = 8

export default function ProductsClient({ 
  initialProducts, 
  categories,
  searchParams 
}: ProductsClientProps) {
  const dispatch = useAppDispatch()
  const params = useSearchParams()
  const [currentPage, setCurrentPage] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  
  const { category, priceRange, searchQuery, sort } = useAppSelector((state) => state.filter)

  // Sync URL params with Redux on mount
  useEffect(() => {
    const category = params.get('category')
    const sort = params.get('sort') as 'asc' | 'desc' | null
    const search = params.get('search')
    const minPrice = params.get('minPrice')
    const maxPrice = params.get('maxPrice')
    const page = params.get('page')

    if (category) dispatch(setCategory(category))
    if (sort) dispatch(setSort(sort))
    if (search) dispatch(setSearchQuery(search))
    if (minPrice && maxPrice) {
      dispatch(setPriceRange([Number(minPrice), Number(maxPrice)]))
    }
    if (page) setCurrentPage(Number(page))
  }, [params, dispatch])

  // Filter products
  const filteredProducts = useMemo(() => {
    setIsLoading(true)
    let filtered = [...initialProducts]

    if (category) {
      filtered = filtered.filter(p => p.category === category)
    }

    if (priceRange) {
      const [min, max] = priceRange
      filtered = filtered.filter(p => p.price >= min && p.price <= max)
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query)
      )
    }

    if (sort === 'asc') {
      filtered.sort((a, b) => a.price - b.price)
    } else if (sort === 'desc') {
      filtered.sort((a, b) => b.price - a.price)
    }

    setIsLoading(false)
    return filtered
  }, [initialProducts, category, priceRange, searchQuery, sort])

  // Pagination
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    const end = start + ITEMS_PER_PAGE
    return filteredProducts.slice(start, end)
  }, [filteredProducts, currentPage])

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [category, priceRange, searchQuery, sort])

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProductSkeleton count={8} />
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        <ProductFilters categories={categories} />

        <div className="flex-1">
          <div className="mb-4 text-sm text-gray-600">
            Showing {paginatedProducts.length} of {filteredProducts.length} products
          </div>

          <ProductGrid products={paginatedProducts} />

          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </div>
      </div>
    </div>
  )
}