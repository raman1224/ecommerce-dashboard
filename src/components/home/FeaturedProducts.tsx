// // src/components/home/FeaturedProducts.tsx
// 'use client'

// import Link from 'next/link'
// import Image from 'next/image'
// import { motion } from 'framer-motion'
// import Button from '@/components/ui/Button'
// import type { Product } from '@/types'

// interface FeaturedProductsProps {
//   products: Product[]
// }

// export default function FeaturedProducts({ products }: FeaturedProductsProps) {
//   return (
//     <section className="py-24 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl font-bold gradient-text mb-4">Featured Products</h2>
//           <p className="text-xl text-gray-600">Shop our most popular items</p>
//         </div>
        
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//           {products.map((product, index) => (
//             <motion.div
//               key={product.id}
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: index * 0.1 }}
//             >
//               <Link href={`/products/${product.id}`} className="block group">
//                 <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
//                   <div className="relative h-64 bg-gray-100">
//                     <Image
//                       src={product.image}
//                       alt={product.title}
//                       fill
//                       className="object-contain p-6 group-hover:scale-110 transition-transform duration-500"
//                     />
//                   </div>
//                   <div className="p-6">
//                     <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">
//                       {product.title}
//                     </h3>
//                     <div className="flex justify-between items-center">
//                       <span className="text-2xl font-bold text-primary-600">
//                         ${product.price.toFixed(2)}
//                       </span>
//                       <span className="text-sm text-gray-500">
//                         ★ {product.rating.rate}
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               </Link>
//             </motion.div>
//           ))}
//         </div>
        
//         <div className="text-center mt-12">
//           <Link href="/products">
//             <Button size="lg" variant="outline" className="px-8">
//               View All Products
//             </Button>
//           </Link>
//         </div>
//       </div>
//     </section>
//   )
// }

// src/components/home/FeaturedProducts.tsx
'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'
import ProductCard from '@/components/products/ProductCard' // Import the ProductCard component
import type { Product } from '@/types'

interface FeaturedProductsProps {
  products: Product[]
}

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold gradient-text mb-4"
          >
            Featured Products
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600"
          >
            Shop our most popular items
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="h-full"
            >
              <ProductCard product={product} priority={index < 4} />
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link href="/products">
            <Button size="lg" variant="outline" className="px-8">
              View All Products
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}