// src/app/page.tsx
import { Metadata } from 'next'
import { Suspense } from 'react'
import dynamic from 'next/dynamic'
import { productApi } from '@/lib/api/endpoints'

const HeroSection = dynamic(() => import('@/components/home/HeroSection'))
const FeaturesSection = dynamic(() => import('@/components/home/FeaturesSection'))
const FeaturedProducts = dynamic(() => import('@/components/home/FeaturedProducts'))
const NewsletterSection = dynamic(() => import('@/components/home/NewsletterSection'))

export const metadata: Metadata = {
  title: 'EcoDash - Premium Ecommerce Experience',
  description: 'Discover amazing products at unbeatable prices',
}

async function getFeaturedProducts() {
  try {
    const products = await productApi.getAll()
    return products.slice(0, 8)
  } catch (error) {
    return []
  }
}

export default async function HomePage() {
  const featuredProducts = await getFeaturedProducts()

  return (
    <div className="min-h-screen">
      
      <HeroSection />

      <Suspense fallback={<div className="p-10 text-center">Loading features...</div>}>
        <FeaturesSection />
      </Suspense>

      <Suspense fallback={<div className="p-10 text-center">Loading products...</div>}>
        <FeaturedProducts products={featuredProducts} />
      </Suspense>

      <Suspense fallback={<div className="p-10 text-center">Loading newsletter...</div>}>
        <NewsletterSection />
      </Suspense>

    </div>
  )
}