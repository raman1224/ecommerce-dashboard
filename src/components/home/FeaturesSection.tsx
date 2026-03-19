// src/components/home/FeaturesSection.tsx
'use client'

import { motion } from 'framer-motion'

const features = [
  {
    icon: '🚚',
    title: 'Free Shipping',
    description: 'Free shipping on all orders over $50'
  },
  {
    icon: '🔒',
    title: 'Secure Payments',
    description: '100% secure transactions with encryption'
  },
  {
    icon: '⭐',
    title: 'Premium Quality',
    description: 'Hand-picked products from trusted sellers'
  }
]

export default function FeaturesSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4">Why Choose Us</h2>
          <p className="text-xl text-gray-600">Experience the best online shopping platform</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}