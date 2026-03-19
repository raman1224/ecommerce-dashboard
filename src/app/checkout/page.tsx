// src/app/checkout/page.tsx
'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  Truck, 
  Shield, 
  CreditCard, 
  Smartphone,
  Building,
  Wallet,
  ChevronRight,
  CheckCircle,
  Lock,
  AlertCircle
} from 'lucide-react'
import { useAppSelector } from '@/hooks/useAppSelector'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'

type PaymentMethod = 'card' | 'esewa' | 'ime' | 'bank' | 'paypal'

interface PaymentOption {
  id: PaymentMethod
  name: string
  icon: any
  description: string
  color: string
}

const paymentOptions: PaymentOption[] = [
  {
    id: 'card',
    name: 'Credit/Debit Card',
    icon: CreditCard,
    description: 'Pay with Visa, MasterCard, or American Express',
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 'esewa',
    name: 'eSewa',
    icon: Smartphone,
    description: 'Pay using eSewa wallet',
    color: 'from-green-500 to-green-600'
  },
  {
    id: 'ime',
    name: 'IME Pay',
    icon: Smartphone,
    description: 'Pay using IME Pay app',
    color: 'from-purple-500 to-purple-600'
  },
  {
    id: 'bank',
    name: 'Bank Transfer',
    icon: Building,
    description: 'Direct bank transfer',
    color: 'from-orange-500 to-orange-600'
  },
  {
    id: 'paypal',
    name: 'PayPal',
    icon: Wallet,
    description: 'Pay with PayPal account',
    color: 'from-indigo-500 to-indigo-600'
  }
]

export default function CheckoutPage() {
  const router = useRouter()
  const { items, total } = useAppSelector((state) => state.cart)
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)

  // Redirect if cart is empty
  useEffect(() => {
    if (items.length === 0 && !orderComplete) {
      router.push('/products')
    }
  }, [items.length, router, orderComplete])

  const subtotal = total
  const shipping = subtotal > 50 ? 0 : 5.99
  const tax = subtotal * 0.1
  const finalTotal = subtotal + shipping + tax

  const handlePaymentSelect = (method: PaymentMethod) => {
    setSelectedPayment(method)
  }

  const handleContinue = () => {
    if (step === 1 && selectedPayment) {
      setStep(2)
    } else if (step === 2) {
      setStep(3)
    }
  }

  const handlePlaceOrder = async () => {
    setIsProcessing(true)
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsProcessing(false)
    setOrderComplete(true)
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-gray-50 py-20">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl shadow-2xl p-12 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="w-24 h-24 gradient-bg rounded-full flex items-center justify-center mx-auto mb-8"
            >
              <CheckCircle className="w-12 h-12 text-white" />
            </motion.div>
            
            <h1 className="text-4xl font-bold mb-4">Order Placed!</h1>
            <p className="text-xl text-gray-600 mb-8">
              Thank you for your purchase. Your order has been confirmed.
            </p>
            
            <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-left">
              <p className="text-sm text-gray-600 mb-2">Order Number</p>
              <p className="text-2xl font-mono font-bold">#ECO-{Math.floor(Math.random() * 1000000)}</p>
            </div>
            
            <div className="space-y-4">
              <Link href="/products">
                <Button variant="primary" size="lg" fullWidth>
                  Continue Shopping
                </Button>
              </Link>
              <Link href="/orders">
                <Button variant="outline" size="lg" fullWidth>
                  View Order
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/cart" className="flex items-center text-gray-600 hover:text-primary-600">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Cart
          </Link>
          <h1 className="text-3xl font-bold gradient-text">Checkout</h1>
          <div className="w-20"></div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all",
                step >= s 
                  ? "gradient-bg text-white shadow-lg" 
                  : "bg-gray-200 text-gray-600"
              )}>
                {step > s ? <CheckCircle className="w-5 h-5" /> : s}
              </div>
              {s < 3 && (
                <div className={cn(
                  "w-24 h-1 mx-2 transition-all",
                  step > s ? "gradient-bg" : "bg-gray-200"
                )} />
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step 1: Payment Method */}
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-2xl shadow-xl p-8"
                >
                  <h2 className="text-2xl font-bold mb-6">Select Payment Method</h2>
                  
                  <div className="space-y-4">
                    {paymentOptions.map((option) => {
                      const Icon = option.icon
                      const isSelected = selectedPayment === option.id
                      
                      return (
                        <motion.div
                          key={option.id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handlePaymentSelect(option.id)}
                          className={cn(
                            "relative p-6 rounded-xl border-2 cursor-pointer transition-all",
                            isSelected 
                              ? "border-primary-600 bg-primary-50" 
                              : "border-gray-200 hover:border-primary-300"
                          )}
                        >
                          <div className="flex items-center space-x-4">
                            <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${option.color} flex items-center justify-center`}>
                              <Icon className="w-7 h-7 text-white" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-lg">{option.name}</h3>
                              <p className="text-sm text-gray-600">{option.description}</p>
                            </div>
                            {isSelected && (
                              <div className="w-6 h-6 gradient-bg rounded-full flex items-center justify-center">
                                <CheckCircle className="w-4 h-4 text-white" />
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>

                  <div className="mt-8">
                    <Button
                      onClick={handleContinue}
                      variant="primary"
                      size="lg"
                      fullWidth
                      disabled={!selectedPayment}
                    >
                      Continue to Billing
                      <ChevronRight className="ml-2 w-5 h-5" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Billing Information */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-2xl shadow-xl p-8"
                >
                  <h2 className="text-2xl font-bold mb-6">Billing Information</h2>
                  
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          First Name
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
                          placeholder="John"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Last Name
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
                          placeholder="Doe"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
                        placeholder="+1 234 567 8900"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Address
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
                        placeholder="123 Main St"
                      />
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          City
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
                          placeholder="New York"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          State
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
                          placeholder="NY"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          ZIP Code
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
                          placeholder="10001"
                        />
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="saveInfo"
                        className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                      />
                      <label htmlFor="saveInfo" className="text-sm text-gray-600">
                        Save this information for next time
                      </label>
                    </div>
                  </form>

                  <div className="flex space-x-4 mt-8">
                    <Button
                      onClick={() => setStep(1)}
                      variant="outline"
                      size="lg"
                      className="flex-1"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={handleContinue}
                      variant="primary"
                      size="lg"
                      className="flex-1"
                    >
                      Review Order
                      <ChevronRight className="ml-2 w-5 h-5" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Review & Confirm */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-2xl shadow-xl p-8"
                >
                  <h2 className="text-2xl font-bold mb-6">Review Your Order</h2>
                  
                  <div className="space-y-6">
                    {/* Payment Method Summary */}
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-sm text-gray-600 mb-2">Payment Method</p>
                      <div className="flex items-center space-x-3">
                        {selectedPayment && (
                          <>
                            {(() => {
                              const option = paymentOptions.find(o => o.id === selectedPayment)
                              const Icon = option?.icon
                              return (
                                <>
                                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${option?.color} flex items-center justify-center`}>
                                    {Icon && <Icon className="w-5 h-5 text-white" />}
                                  </div>
                                  <span className="font-medium">{option?.name}</span>
                                </>
                              )
                            })()}
                          </>
                        )}
                      </div>
                    </div>

                    {/* Order Items */}
                    <div>
                      <h3 className="font-semibold mb-4">Order Items</h3>
                      <div className="space-y-4 max-h-96 overflow-y-auto">
                        {items.map((item) => (
                          <div key={item.id} className="flex space-x-4">
                            <div className="relative w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                              <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-contain p-2"
                              />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium line-clamp-1">{item.title}</p>
                              <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                            </div>
                            <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Security Notice */}
                    <div className="bg-blue-50 rounded-xl p-4 flex items-start space-x-3">
                      <Lock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-blue-900">Secure Checkout</p>
                        <p className="text-xs text-blue-700">
                          Your payment information is encrypted and secure
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-4 mt-8">
                    <Button
                      onClick={() => setStep(2)}
                      variant="outline"
                      size="lg"
                      className="flex-1"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={handlePlaceOrder}
                      variant="primary"
                      size="lg"
                      className="flex-1"
                      isLoading={isProcessing}
                    >
                      {isProcessing ? 'Processing...' : 'Place Order'}
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                {items.slice(0, 3).map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600 line-clamp-1">
                      {item.title} × {item.quantity}
                    </span>
                    <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                {items.length > 3 && (
                  <p className="text-xs text-gray-500">+{items.length - 3} more items</p>
                )}
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-3">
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
                    <AlertCircle className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-yellow-700">
                      Add ${(50 - subtotal).toFixed(2)} more for free shipping
                    </p>
                  </div>
                )}
              </div>

              <div className="border-t border-gray-200 pt-4 mt-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="gradient-text">${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center text-xs text-gray-500">
                  <Shield className="w-4 h-4 mr-2" />
                  <span>Buyer protection by EcoDash</span>
                </div>
                <div className="flex items-center text-xs text-gray-500">
                  <Truck className="w-4 h-4 mr-2" />
                  <span>Estimated delivery: 3-5 business days</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}