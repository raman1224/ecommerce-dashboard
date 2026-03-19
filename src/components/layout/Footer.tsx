// src/components/layout/Footer.tsx
'use client'

import Link from 'next/link'
import { memo, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiHeart, 
  FiGithub, 
  FiTwitter, 
  FiLinkedin, 
  FiMail,
  FiPhone,
  FiMapPin,
  FiArrowUp,
  FiShoppingBag,
  FiChevronRight
} from 'react-icons/fi'
import { FaRegCopyright } from 'react-icons/fa'
import Image from 'next/image'

export const Footer = memo(() => {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail('')
      setTimeout(() => setIsSubscribed(false), 3000)
    }
  }

  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  const linkHoverVariants = {
    hover: { 
      x: 5,
      transition: { type: 'spring', stiffness: 300 }
    }
  }

  const socialLinks = [
    { icon: FiGithub, href: 'https://github.com', label: 'GitHub' },
    { icon: FiTwitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: FiLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: FiHeart, href: 'https://patreon.com', label: 'Support' },
  ]

  const quickLinks = [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Products' },
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact' }
    ]

  const categories = [
    { href: '/products?category=electronics', label: 'Electronics', icon: '📱' },
    { href: '/products?category=jewelery', label: 'Jewelry', icon: '💍' },
    { href: "/products?category=men's clothing", label: "Men's Clothing", icon: '👔' },
    { href: "/products?category=women's clothing", label: "Women's Clothing", icon: '👗' },
    { href: '/products?category=accessories', label: 'Accessories', icon: '👜' },
  ]

  return (
    <>
      <motion.footer 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={footerVariants}
        className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white mt-auto overflow-hidden"
      >
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }} />
        </div>

        {/* Floating orbs */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full filter blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full filter blur-3xl animate-pulse delay-1000" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          {/* Main grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Brand section - spans 3 columns on large screens */}
            <motion.div variants={itemVariants} className="lg:col-span-3 space-y-4">
              <div className="flex items-center space-x-2">
  <Image
    src="/logo.png" 
    alt="EcoDash Logo"
    width={48}
    height={48}
    className="object-contain"
    priority
  />                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  EcoDash
                </h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Your premier ecommerce dashboard for managing products and orders. 
                Experience the future of online retail management.
              </p>
              
              {/* Newsletter signup */}
              <div className="pt-4">
                <h4 className="text-sm font-semibold mb-3">Subscribe to our newsletter</h4>
                <form onSubmit={handleSubscribe} className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-4 py-2 pr-24 bg-gray-700/50 border border-gray-600 rounded-lg text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    required
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="absolute right-1 top-1 px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded-md text-xs font-medium transition-colors"
                  >
                    Subscribe
                  </motion.button>
                </form>
                <AnimatePresence>
                  {isSubscribed && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-green-400 text-xs mt-2"
                    >
                      ✓ Successfully subscribed!
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Quick Links - spans 2 columns */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <h4 className="text-lg font-semibold mb-4 relative inline-block">
                Quick Links
                <span className="absolute -bottom-1 left-0 w-12 h-0.5 bg-blue-500 rounded-full" />
              </h4>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <motion.li key={link.href} variants={linkHoverVariants} whileHover="hover">
                    <Link 
                      href={link.href} 
                      className="group flex items-center text-gray-400 hover:text-white text-sm transition-colors"
                    >
                      <FiChevronRight className="w-4 h-4 mr-1 opacity-0 group-hover:opacity-100 transition-all" />
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Categories - spans 2 columns */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <h4 className="text-lg font-semibold mb-4 relative inline-block">
                Categories
                <span className="absolute -bottom-1 left-0 w-12 h-0.5 bg-purple-500 rounded-full" />
              </h4>
              <ul className="space-y-2">
                {categories.map((category) => (
                  <motion.li key={category.href} variants={linkHoverVariants} whileHover="hover">
                    <Link 
                      href={category.href} 
                      className="group flex items-center text-gray-400 hover:text-white text-sm transition-colors"
                    >
                      <span className="mr-2 text-base">{category.icon}</span>
                      {category.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info - spans 3 columns */}
            <motion.div variants={itemVariants} className="lg:col-span-3">
              <h4 className="text-lg font-semibold mb-4 relative inline-block">
                Contact Info
                <span className="absolute -bottom-1 left-0 w-12 h-0.5 bg-green-500 rounded-full" />
              </h4>
              <ul className="space-y-3">
                <motion.li variants={linkHoverVariants} whileHover="hover" className="flex items-start space-x-3 text-gray-400 hover:text-white transition-colors">
                  <FiMail className="w-5 h-5 mt-0.5 flex-shrink-0 text-blue-400" />
                  <span className="text-sm">support@ecodash.com</span>
                </motion.li>
                <motion.li variants={linkHoverVariants} whileHover="hover" className="flex items-start space-x-3 text-gray-400 hover:text-white transition-colors">
                  <FiPhone className="w-5 h-5 mt-0.5 flex-shrink-0 text-purple-400" />
                  <span className="text-sm">+977 97XXXXXXXX</span>
                </motion.li>
                <motion.li variants={linkHoverVariants} whileHover="hover" className="flex items-start space-x-3 text-gray-400 hover:text-white transition-colors">
                  <FiMapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-green-400" />
                  <span className="text-sm">Machapokhari<br />Kathmandu, Nepal</span>
                </motion.li>
              </ul>

              {/* Social links */}
              <div className="mt-6">
                <h5 className="text-sm font-semibold mb-3">Follow Us</h5>
                <div className="flex space-x-3">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -3, scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 bg-gray-700/50 rounded-lg hover:bg-gray-600 transition-colors group"
                      aria-label={social.label}
                    >
                      <social.icon className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom bar */}
          <motion.div 
            variants={itemVariants}
            className="border-t border-gray-700/50 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4"
          >
            <div className="flex items-center space-x-1 text-sm text-gray-400">
              <FaRegCopyright className="w-3 h-3" />
              <span>{new Date().getFullYear()} EcoDash. All rights reserved.</span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-400">
              <Link href="/" className="hover:text-white transition-colors hover:underline underline-offset-4">
                Privacy Policy
              </Link>
              <Link href="/" className="hover:text-white transition-colors hover:underline underline-offset-4">
                Terms of Service
              </Link>
              <Link href="/" className="hover:text-white transition-colors hover:underline underline-offset-4">
                Cookie Policy
              </Link>
              <Link href="/" className="hover:text-white transition-colors hover:underline underline-offset-4">
                Sitemap
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.footer>

      {/* Scroll to top button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg z-50 transition-colors"
            aria-label="Scroll to top"
          >
            <FiArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
})

Footer.displayName = 'Footer'