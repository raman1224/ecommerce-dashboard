'use client'

import Image from 'next/image'
import {
  Users,
  Award,
  ShoppingBag,
  Clock,
  Shield,
  Headphones,
  ArrowRight,
} from 'lucide-react'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import { motion } from 'framer-motion'

// ✅ ICON MAP (fix for stringify error)
const iconMap = {
  users: Users,
  shopping: ShoppingBag,
  clock: Clock,
  award: Award,
  shield: Shield,
  headphones: Headphones,
}

// ✅ DATA (use string instead of component)
const stats = [
  { label: 'Happy Customers', value: '50K+', icon: 'users' },
  { label: 'Products Sold', value: '100K+', icon: 'shopping' },
  { label: 'Years Experience', value: '5+', icon: 'clock' },
  { label: 'Awards Won', value: '12', icon: 'award' },
]

const values = [
  {
    title: 'Quality First',
    description:
      'We hand-pick every product to ensure the highest quality standards.',
    icon: 'shield',
  },
  {
    title: 'Customer Focus',
    description:
      "Your satisfaction is our top priority. We're here 24/7 to help.",
    icon: 'headphones',
  },
  {
    title: 'Fast Delivery',
    description:
      'Quick and reliable shipping to get your orders to you faster.',
    icon: 'clock',
  },
  {
    title: 'Best Prices',
    description:
      'Competitive prices and regular deals to save you money.',
    icon: 'award',
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1557821552-17105176677c"
            alt="About Hero"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 to-primary-800/90" />
        </div>

        <div className="relative z-10 text-center text-white px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            Our Story
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto text-gray-200"
          >
            Building the future of e-commerce, one satisfied customer at a time
          </motion.p>
        </div>
      </section>

      {/* STATS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = iconMap[stat.icon as keyof typeof iconMap]

              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-gray-600">{stat.label}</div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-4xl font-bold mb-6">
                Our <span className="gradient-text">Mission</span>
              </h2>

              <p className="text-lg text-gray-600 mb-6">
                At EcoDash, we're on a mission to revolutionize the online
                shopping experience.
              </p>

              <Link href="/products">
                <Button variant="primary" size="lg">
                  Explore Products
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative h-[400px] rounded-3xl overflow-hidden"
            >
              <Image
                src="https://images.unsplash.com/photo-1556742044-3c52d6e88c62"
                alt="Mission"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold gradient-text mb-4">
              Our Values
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = iconMap[value.icon as keyof typeof iconMap]

              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-50 rounded-2xl p-8 text-center"
                >
                  <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">
                    {value.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}