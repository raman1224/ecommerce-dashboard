// import type { Metadata } from 'next'
// import { Inter } from 'next/font/google'
// import './globals.css'
// import { Providers } from '@/app/providers'
// import { Navbar } from '@/components/layout/Navbar'
// import { Footer } from '@/components/layout/Footer'
// import { Toaster } from 'react-hot-toast'

// const inter = Inter({ subsets: ['latin'] })

// export const metadata: Metadata = {
//   title: 'EcoDash - Ecommerce Dashboard',
//   description: 'Ecommerce dashboard with server-side rendering',
//   keywords: 'ecommerce, dashboard, nextjs, typescript',
//   authors: [{ name: 'Your Name' }],
//   openGraph: {
//     title: 'EcoDash - Ecommerce Dashboard',
//     description: 'Ecommerce dashboard with server-side rendering',
//     type: 'website',
//   },
// }

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode
// }) {
//   return (
//     <html lang="en">
//       <body className={inter.className}>
//         <Providers>
//           <div className="min-h-screen flex flex-col">
//             <Navbar />
//             <main className="flex-grow">{children}</main>
//             <Footer />
//           </div>
//           <Toaster 
//             position="top-right"
//             toastOptions={{
//               duration: 3000,
//               style: {
//                 background: '#363636',
//                 color: '#fff',
//               },
//             }}
//           />
//         </Providers>
//       </body>
//     </html>
//   )
// }



// src/app/layout.tsx
import './globals.css'
import { Inter } from 'next/font/google'
import { Providers } from './providers'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
          <Toaster />
        </Providers>
      </body>
    </html>
  )
}