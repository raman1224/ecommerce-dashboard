// src/components/home/NewsletterSection.tsx
import Button from '@/components/ui/Button'

export default function NewsletterSection() {
  return (
    <section className="py-24 bg-gradient-to-r from-primary-600 to-primary-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-white mb-4">
          Stay in the Loop
        </h2>
        <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
          Subscribe to get special offers, free giveaways, and exclusive deals
        </p>
        <form className="max-w-md mx-auto flex gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-6 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-white"
          />
          <Button variant="primary" size="lg" className="bg-white text-primary-600 hover:bg-gray-100 px-8">
            <span className='text-gray-700'>Subscribe</span>
          </Button>
        </form>
      </div>
    </section>
  )
}