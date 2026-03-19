// src/app/products/page.tsx
import { Suspense } from 'react'
import { Metadata } from 'next'
import { productApi } from '@/lib/api/endpoints'
import ProductsClient from './ProductsClient'
import { ProductSkeleton } from '@/components/ui/ProductSkeleton'

export const metadata: Metadata = {
  title: 'Products | EcoDash',
  description: 'Browse our wide selection of products',
}

async function getProducts(searchParams: { [key: string]: string | string[] | undefined }) {
  try {
    const sort = searchParams.sort as 'asc' | 'desc' | undefined
    const products = await productApi.getAll(sort)
    
    // Apply client-side filters if needed (for SSR initial load)
    let filteredProducts = [...products]
    
    if (searchParams.category) {
      filteredProducts = filteredProducts.filter(
        p => p.category === searchParams.category
      )
    }
    
    if (searchParams.search) {
      const search = (searchParams.search as string).toLowerCase()
      filteredProducts = filteredProducts.filter(p =>
        p.title.toLowerCase().includes(search)
      )
    }
    
    if (searchParams.minPrice && searchParams.maxPrice) {
      const min = Number(searchParams.minPrice)
      const max = Number(searchParams.maxPrice)
      filteredProducts = filteredProducts.filter(
        p => p.price >= min && p.price <= max
      )
    }
    
    // Apply sorting
    if (sort === 'asc') {
      filteredProducts.sort((a, b) => a.price - b.price)
    } else if (sort === 'desc') {
      filteredProducts.sort((a, b) => b.price - a.price)
    }
    
    return filteredProducts
  } catch (error) {
    console.error('Failed to fetch products:', error)
    return []
  }
}

async function getCategories() {
  try {
    return await productApi.getCategories()
  } catch (error) {
    console.error('Failed to fetch categories:', error)
    return []
  }
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const [products, categories] = await Promise.all([
    getProducts(searchParams),
    getCategories(),
  ])

  return (
    <Suspense fallback={<ProductSkeleton count={8} />}>
      <ProductsClient 
        initialProducts={products}
        categories={categories}
        searchParams={searchParams}
      />
    </Suspense>
  )
}