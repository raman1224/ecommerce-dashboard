

// src/components/cart/CartDrawer.tsx
'use client'

import { memo, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { 
  X, 
  ShoppingBag, 
  Plus, 
  Minus, 
  Trash2, 
  ArrowRight,
  Shield,
  Truck,
  Tag
} from 'lucide-react'
import { useAppSelector, useAppDispatch } from '@/hooks/useAppSelector'
import { toggleCart, removeFromCart, updateQuantity, clearCart } from '@/store/slices/cartSlice'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const CartDrawer = memo(() => {
  const dispatch = useAppDispatch()
  const { items, isOpen, total } = useAppSelector((state) => state.cart)

  const handleQuantityChange = useCallback((id: number, quantity: number) => {
    if (quantity < 1) return
    dispatch(updateQuantity({ id, quantity }))
  }, [dispatch])

  const handleRemove = useCallback((id: number) => {
    dispatch(removeFromCart(id))
  }, [dispatch])

  const itemCount = useMemo(() => 
    items.reduce((sum, item) => sum + item.quantity, 0), [items]
  )

  const subtotal = useMemo(() => 
    items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]
  )

  const shipping = subtotal > 50 ? 0 : 5.99
  const tax = subtotal * 0.1
  const finalTotal = subtotal + shipping + tax

  if (!isOpen) return null

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black z-50"
        onClick={() => dispatch(toggleCart())}
      />

      {/* Drawer */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="fixed right-0 top-0 bottom-0 w-full sm:w-96 lg:w-[450px] bg-white z-50 shadow-2xl flex flex-col"
      >
        {/* Header */}
        <div className="p-6 border-b bg-gradient-to-r from-primary-50 to-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center">
  <Image
    src="/logo.png"   
    alt="EcoDash Logo"
    width={78}
    height={78}
    className="object-contain"
    priority
  />              </div>
              <div>
                <h2 className="text-2xl font-bold gradient-text">Your Cart</h2>
                <p className="text-sm text-gray-600">
                  {itemCount} {itemCount === 1 ? 'item' : 'items'}
                </p>
              </div>
            </div>
            <button
              onClick={() => dispatch(toggleCart())}
              className="p-2 hover:bg-white/80 rounded-xl transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-32 h-32 bg-gray-100 rounded-2xl flex items-center justify-center mb-6">
                <ShoppingBag className="w-16 h-16 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Your cart is empty</h3>
              <p className="text-gray-600 mb-8 max-w-xs">
                Looks like you haven't added anything to your cart yet
              </p>
              <Link href="/products">
                <Button 
                  onClick={() => dispatch(toggleCart())}
                  variant="primary"
                  size="lg"
                  className="px-8"
                >
                  Start Shopping
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="flex space-x-4 group relative"
                >
                  {/* Image */}
                  <Link 
                    href={`/products/${item.id}`}
                    onClick={() => dispatch(toggleCart())}
                    className="relative w-24 h-24 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-contain p-3 group-hover:scale-110 transition-transform duration-300"
                    />
                  </Link>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <Link 
                      href={`/products/${item.id}`}
                      onClick={() => dispatch(toggleCart())}
                      className="text-sm font-medium text-gray-900 hover:text-primary-600 line-clamp-2 mb-1"
                    >
                      {item.title}
                    </Link>
                    
                    <p className="text-sm text-gray-500 mb-2 capitalize">{item.category}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border rounded-lg">
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 rounded-l-lg transition-colors"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 rounded-r-lg transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      
                      <p className="font-semibold text-primary-600">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {/* Remove button */}
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="absolute top-0 right-0 p-1 text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="p-6 border-t bg-gray-50"
          >
            {/* Order Summary */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Shipping</span>
                {shipping === 0 ? (
                  <span className="text-green-600 font-medium">Free</span>
                ) : (
                  <span className="font-medium">${shipping.toFixed(2)}</span>
                )}
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tax</span>
                <span className="font-medium">${tax.toFixed(2)}</span>
              </div>
              {shipping > 0 && (
                <div className="bg-blue-50 rounded-lg p-3 flex items-start space-x-2">
                  <Truck className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-blue-700">
                    Add ${(50 - subtotal).toFixed(2)} more for free shipping
                  </p>
                </div>
              )}
              <div className="border-t border-gray-200 pt-3">
                <div className="flex justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="text-xl font-bold text-primary-600">
                    ${finalTotal.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
      <Link href="/checkout" onClick={() => dispatch(toggleCart())}>
        <Button variant="primary" size="lg" fullWidth className="group">
          Proceed to Checkout
          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Button>
      </Link>
      
      <Link href="/cart" onClick={() => dispatch(toggleCart())}>
        <Button variant="outline" size="lg" fullWidth>
          View Full Cart
        </Button>
      </Link>
    </div>

            {/* Trust Badges */}
            <div className="mt-6 flex items-center justify-center space-x-4 text-xs text-gray-500">
              <div className="flex items-center space-x-1">
                <Shield className="w-4 h-4" />
                <span>Secure Payment</span>
              </div>
              <div className="flex items-center space-x-1">
                <Tag className="w-4 h-4" />
                <span>Best Price</span>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  )
})

CartDrawer.displayName = 'CartDrawer'

export default CartDrawer