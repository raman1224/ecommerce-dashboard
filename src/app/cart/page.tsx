// src/app/cart/page.tsx
'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight,
  Shield,
  Truck,
  Tag
} from 'lucide-react'
import { useAppSelector, useAppDispatch } from '@/hooks/useAppSelector'
import { removeFromCart, updateQuantity, clearCart } from '@/store/slices/cartSlice'
import Button from '@/components/ui/Button'

export default function CartPage() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { items, total } = useAppSelector((state) => state.cart)

  const subtotal = total
  const shipping = subtotal > 50 ? 0 : 5.99
  const tax = subtotal * 0.1
  const finalTotal = subtotal + shipping + tax

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-20">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl shadow-2xl p-12 text-center"
          >
            <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <ShoppingBag className="w-16 h-16 text-gray-400" />
            </div>
            <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
            <p className="text-gray-600 mb-8">
              Looks like you haven't added anything to your cart yet
            </p>
            <Link href="/products">
              <Button variant="primary" size="lg">
                Start Shopping
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-4xl font-bold gradient-text mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <div className="flex space-x-4">
                  <Link href={`/products/${item.id}`}>
                    <div className="relative w-24 h-24 bg-gray-100 rounded-xl overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-contain p-3"
                      />
                    </div>
                  </Link>

                  <div className="flex-1">
                    <Link href={`/products/${item.id}`}>
                      <h3 className="font-semibold text-lg hover:text-primary-600">
                        {item.title}
                      </h3>
                    </Link>
                    <p className="text-sm text-gray-500 capitalize mb-2">{item.category}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border rounded-lg">
                        <button
                          onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                          className="w-8 h-8 flex items-center justify-center hover:bg-gray-50"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-10 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                          className="w-8 h-8 flex items-center justify-center hover:bg-gray-50"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary-600">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                        <p className="text-sm text-gray-500">
                          ${item.price.toFixed(2)} each
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="mt-4 text-sm text-red-500 hover:text-red-700 flex items-center"
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Remove
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}

            <div className="flex justify-between">
              <button
                onClick={() => dispatch(clearCart())}
                className="text-gray-500 hover:text-red-500 text-sm"
              >
                Clear Cart
              </button>
              <Link href="/products" className="text-primary-600 hover:text-primary-700 text-sm">
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-24">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  {shipping === 0 ? (
                    <span className="text-green-600 font-medium">Free</span>
                  ) : (
                    <span className="font-medium">${shipping.toFixed(2)}</span>
                  )}
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-medium">${tax.toFixed(2)}</span>
                </div>
                {shipping > 0 && (
                  <div className="bg-yellow-50 rounded-lg p-3 flex items-start space-x-2">
                    <Truck className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-yellow-700">
                      Add ${(50 - subtotal).toFixed(2)} more for free shipping
                    </p>
                  </div>
                )}
              </div>

              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span className="gradient-text">${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <Button
                onClick={() => router.push('/checkout')}
                variant="primary"
                size="lg"
                fullWidth
                className="mb-4"
              >
                Proceed to Checkout
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>

              <div className="space-y-3">
                <div className="flex items-center text-xs text-gray-500">
                  <Shield className="w-4 h-4 mr-2" />
                  <span>Secure checkout powered by EcoDash</span>
                </div>
                <div className="flex items-center text-xs text-gray-500">
                  <Tag className="w-4 h-4 mr-2" />
                  <span>Apply coupon code at checkout</span>
                </div>
              </div>

              {/* Payment Methods Preview */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-3">We accept:</p>
                <div className="flex space-x-2">
                  <div className="w-12 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-xs font-bold">
                    VISA
                  </div>
                  <div className="w-12 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-xs font-bold">
                    MC
                  </div>
                  <div className="w-12 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-xs font-bold">
                    eSewa
                  </div>
                  <div className="w-12 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-xs font-bold">
                    IME
                  </div>
                  <div className="w-12 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-xs font-bold">
                    PP
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}