'use client'

import { memo, useCallback, useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Home, 
  ShoppingBag, 
  Info, 
  Phone, 
  Menu, 
  X, 
  ShoppingCart,
  User,
  LogOut,
  Search
} from 'lucide-react'
import { useAppSelector, useAppDispatch } from '@/hooks/useAppSelector'
import { toggleCart } from '@/store/slices/cartSlice'
import { useAuth } from '@/contexts/AuthContext'
import CartDrawer from '@/components/cart/CartDrawer'
import AuthModal from '@/components/auth/AuthModal'
import { cn } from '@/lib/utils'
import Image from 'next/image'

const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/products', label: 'Shop', icon: ShoppingBag },
  { href: '/about', label: 'About', icon: Info },
  { href: '/contact', label: 'Contact', icon: Phone },
]

export const Navbar = memo(() => {
  const pathname = usePathname()
  const dispatch = useAppDispatch()
  const { user, isAuthenticated, logout } = useAuth()
  const { items } = useAppSelector((state) => state.cart)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login')
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  const cartItemsCount = items.reduce((sum, item) => sum + item.quantity, 0)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleAuthClick = useCallback((mode: 'login' | 'register') => {
    setAuthMode(mode)
    setIsAuthModalOpen(true)
    setIsMobileMenuOpen(false)
  }, [])

  return (
    <>
      {/* Desktop Navbar */}
      <header className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500",
        isScrolled ? "glass shadow-lg" : "bg-transparent"
      )}>
        <nav className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="w-12 h-12 gradient-bg rounded-2xl shadow-lg flex items-center justify-center"
              >
  <Image
    src="/logo.png"  
    alt="EcoDash Logo"
    width={48}
    height={48}
    className="object-contain"
    priority
  />              </motion.div>
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-2xl font-bold gradient-text hidden sm:block"
              >
                EcoDash
              </motion.span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => {
                const Icon = link.icon
                const isActive = pathname === link.href
                
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300",
                      "hover:bg-primary-50 hover:text-primary-600 group",
                      isActive ? "text-primary-600 bg-primary-50" : "text-gray-700"
                    )}
                  >
                    <span className="flex items-center space-x-2">
                      <Icon className="w-4 h-4" />
                      <span>{link.label}</span>
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="navbar-active"
                        className="absolute bottom-0 left-0 right-0 h-0.5 gradient-bg rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                )
              })}
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-2">
              {/* Search Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 rounded-xl hover:bg-gray-100 transition-colors relative group"
              >
                <Search className="w-5 h-5 text-gray-700 group-hover:text-primary-600" />
              </motion.button>

             

              {/* Cart */}
            <Link href="/cart">
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="p-2 rounded-xl hover:bg-gray-100 transition-colors relative group"
  >
    <ShoppingCart className="w-5 h-5 text-gray-700 group-hover:text-primary-600" />
    {cartItemsCount > 0 && (
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="absolute -top-1 -right-1 w-5 h-5 gradient-bg rounded-full text-white text-xs flex items-center justify-center"
      >
        {cartItemsCount}
      </motion.span>
    )}
  </motion.button>
</Link>

              {/* User Menu */}
              {isAuthenticated ? (
                <div className="relative group">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center space-x-2 p-2 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <div className="w-8 h-8 gradient-bg rounded-full flex items-center justify-center text-white font-bold">
                      {user?.name?.firstname?.[0] || user?.username?.[0] || 'U'}
                    </div>
                  </motion.button>
                  
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-right">
                    <div className="p-2">
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-semibold">{user?.name?.firstname} {user?.name?.lastname}</p>
                        <p className="text-xs text-gray-500">@{user?.username}</p>
                      </div>
                      <Link href="/profile" className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg">
                        <User className="w-4 h-4" />
                        <span>Profile</span>
                      </Link>
                      <button
                        onClick={logout}
                        className="flex items-center space-x-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg w-full"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="hidden sm:flex items-center space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={() => handleAuthClick('login')}
                    className="px-4 py-2 text-sm font-medium text-primary-600 hover:text-primary-700"
                  >
                    Login
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleAuthClick('register')}
                    className="px-4 py-2 gradient-bg text-white rounded-xl text-sm font-medium shadow-lg shadow-primary-600/30 hover:shadow-xl transition-all"
                  >
                    Register
                  </motion.button>
                </div>
              )}

              {/* Mobile Menu Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors"
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </motion.button>
            </div>
          </div>

          {/* Search Bar */}
          <AnimatePresence>
            {isSearchOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden pb-4"
              >
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden bg-white border-t border-gray-100"
            >
              <div className="container mx-auto px-4 py-4 space-y-2">
                {navLinks.map((link) => {
                  const Icon = link.icon
                  const isActive = pathname === link.href
                  
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        "flex items-center space-x-3 px-4 py-3 rounded-xl transition-all",
                        isActive 
                          ? "bg-primary-50 text-primary-600" 
                          : "text-gray-700 hover:bg-gray-50"
                      )}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{link.label}</span>
                    </Link>
                  )
                })}
                
                {!isAuthenticated && (
                  <div className="grid grid-cols-2 gap-2 pt-4 border-t border-gray-100">
                    <button
                      onClick={() => handleAuthClick('login')}
                      className="px-4 py-3 text-center text-primary-600 font-medium border-2 border-primary-600 rounded-xl hover:bg-primary-50 transition-all"
                    >
                      Login
                    </button>
                    <button
                      onClick={() => handleAuthClick('register')}
                      className="px-4 py-3 text-center text-white font-medium gradient-bg rounded-xl hover:shadow-lg transition-all"
                    >
                      Register
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 glass border-t border-gray-200">
        <div className="flex items-center justify-around py-2">
          {navLinks.map((link) => {
            const Icon = link.icon
            const isActive = pathname === link.href
            
            return (
              <Link
                key={link.href}
                href={link.href}
                className="flex flex-col items-center space-y-1 p-2"
              >
                <div className={cn(
                  "p-2 rounded-xl transition-all",
                  isActive ? "bg-primary-50 text-primary-600" : "text-gray-600"
                )}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className={cn(
                  "text-xs font-medium",
                  isActive ? "text-primary-600" : "text-gray-600"
                )}>
                  {link.label}
                </span>
              </Link>
            )
          })}
          
          <button
            onClick={() => dispatch(toggleCart())}
            className="flex flex-col items-center space-y-1 p-2 relative"
          >
            <div className="p-2 rounded-xl text-gray-600">
              <ShoppingCart className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-gray-600">Cart</span>
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 right-2 w-5 h-5 gradient-bg rounded-full text-white text-xs flex items-center justify-center">
                {cartItemsCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Spacer for fixed navbar */}
      <div className="h-20 md:h-24" />
      <div className="md:hidden h-16" />

      <CartDrawer />
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authMode}
      />
    </>
  )
})

Navbar.displayName = 'Navbar'