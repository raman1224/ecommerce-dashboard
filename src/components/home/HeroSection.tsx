// src/components/home/HeroSection.tsx
'use client'

import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Sparkles, Shield, Truck, Star, ChevronDown } from 'lucide-react'
import Button from '@/components/ui/Button'
import { useRef, useEffect, useState } from 'react'

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [particles, setParticles] = useState<{ x: number; y: number; size: number }[]>([])

  // Scroll animations
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 0.5, 0])

  useEffect(() => {
    // Generate particles with responsive sizing
    const isMobile = window.innerWidth < 768
    const particleCount = isMobile ? 10 : 20
    
    const generated = [...Array(particleCount)].map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * (isMobile ? 2 : 4) + 1,
    }))
    setParticles(generated)

    // Handle mouse movement for parallax effect
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section
      ref={ref}
      className="relative min-h-[90vh] sm:min-h-[85vh] lg:min-h-screen flex items-center justify-center overflow-hidden pt-6 sm:pt-16 lg:pt-0"
    >
      {/* Background with animated gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-800 to-purple-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-500/20 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-primary-500/20 via-transparent to-transparent" />
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Animated orbs with mouse parallax */}
      <motion.div
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
        }}
        transition={{ type: 'spring', stiffness: 50, damping: 30 }}
        style={{ y, opacity }}
        className="absolute top-10 left-5 sm:top-20 sm:left-10 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse"
      />
      <motion.div
        animate={{
          x: -mousePosition.x * 0.5,
          y: -mousePosition.y * 0.5,
        }}
        style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "20%"]) }}
        className="absolute bottom-10 right-5 sm:bottom-20 sm:right-10 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-primary-500/30 rounded-full blur-3xl animate-pulse animation-delay-2000"
      />

      {/* Floating particles with optimized mobile performance */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute bg-white/20 rounded-full"
            style={{
              width: p.size,
              height: p.size,
              x: p.x,
              y: p.y,
            }}
            animate={{
              y: [null, -20, 20, -20],
              x: [null, 20, -20, 20],
            }}
            transition={{
              duration: Math.random() * 8 + 8,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 w-full max-w-7xl mx-auto py-8 sm:py-12 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 sm:mb-6"
        >
          <span className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm border border-white/20">
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-300" />
            <span className="hidden xs:inline">Premium Ecommerce Experience</span>
            <span className="xs:hidden">Premium Store</span>
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-3 sm:mb-4 lg:mb-6 px-2"
        >
          <span className="block bg-clip-text text-transparent bg-gradient-to-r from-white via-primary-200 to-purple-200">
            Discover
          </span>
          <span className="block bg-clip-text text-transparent bg-gradient-to-r from-primary-300 to-purple-300 text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl mt-1 sm:mt-2">
            Your Perfect Style
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-sm sm:text-base md:text-lg lg:text-xl mb-6 sm:mb-8 lg:mb-12 max-w-2xl mx-auto text-gray-200 px-4"
        >
          <span className="hidden sm:inline">
            Experience the future of online shopping with curated collections,
            exclusive deals, and seamless checkout.
          </span>
          <span className="sm:hidden">
            Shop curated collections with exclusive deals & seamless checkout.
          </span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col xs:flex-row gap-3 sm:gap-4 justify-center items-center px-4"
        >
          <Link href="/products" className="w-full xs:w-auto">
            <Button className="w-full xs:w-auto bg-white text-primary-600 hover:bg-gray-100 px-6 sm:px-8 py-2.5 sm:py-3 lg:py-4 text-sm sm:text-base lg:text-lg group">
              <span className='text-gray-800'>Start Shopping</span>
              <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>

          <Link href="/about" className="w-full xs:w-auto">
            <Button
              variant="outline"
              className="w-full xs:w-auto border-white text-white hover:bg-white/10 px-6 sm:px-8 py-2.5 sm:py-3 lg:py-4 text-sm sm:text-base lg:text-lg"
            >
              Learn More
            </Button>
          </Link>
        </motion.div>

        {/* Stats with improved mobile layout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mt-8 sm:mt-12 lg:mt-16 px-2"
        >
          <div className="flex flex-col xs:flex-row items-center justify-center space-y-1 xs:space-y-0 xs:space-x-3 bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4">
            <Truck className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-primary-300 flex-shrink-0" />
            <div className="text-center xs:text-left">
              <div className="text-sm sm:text-base lg:text-xl font-bold">Free Shipping</div>
              <div className="text-xs sm:text-sm text-gray-300">On orders $50+</div>
            </div>
          </div>

          <div className="flex flex-col xs:flex-row items-center justify-center space-y-1 xs:space-y-0 xs:space-x-3 bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4">
            <Shield className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-primary-300 flex-shrink-0" />
            <div className="text-center xs:text-left">
              <div className="text-sm sm:text-base lg:text-xl font-bold">Secure Payment</div>
              <div className="text-xs sm:text-sm text-gray-300">100% protected</div>
            </div>
          </div>

          <div className="flex flex-col xs:flex-row items-center justify-center space-y-1 xs:space-y-0 xs:space-x-3 bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 xs:col-span-2 sm:col-span-1">
            <Star className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-primary-300 flex-shrink-0" />
            <div className="text-center xs:text-left">
              <div className="text-sm sm:text-base lg:text-xl font-bold">Premium Quality</div>
              <div className="text-xs sm:text-sm text-gray-300">Hand-picked items</div>
            </div>
          </div>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-6 sm:mt-8 text-xs sm:text-sm text-gray-400"
        >
          <span className="flex items-center">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-2" />
            50K+ Happy Customers
          </span>
          <span className="flex items-center">
            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2" />
            10K+ Products
          </span>
          <span className="flex items-center">
            <span className="w-1.5 h-1.5 bg-purple-400 rounded-full mr-2" />
            24/7 Support
          </span>
        </motion.div>
      </div>

      {/* Scroll indicator - hidden on very small screens */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-4 sm:bottom-6 lg:bottom-8 left-1/2 -translate-x-1/2 hidden sm:block"
      >
        <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/30 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-1.5 sm:w-1.5 sm:h-2 bg-white rounded-full mt-2"
          />
        </div>
        <span className="sr-only">Scroll down</span>
      </motion.div>
    </section>
  )
}