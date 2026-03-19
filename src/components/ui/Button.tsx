// // src/components/ui/Button.tsx
// 'use client'

// import { forwardRef, ButtonHTMLAttributes, memo } from 'react'
// import { motion } from 'framer-motion'

// interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
//   variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
//   size?: 'sm' | 'md' | 'lg'
//   isLoading?: boolean
//   fullWidth?: boolean
// }

// const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
//   children,
//   variant = 'primary',
//   size = 'md',
//   isLoading = false,
//   fullWidth = false,
//   className = '',
//   disabled,
//   ...props
// }, ref) => {
//   const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'
  
//   const variants = {
//     primary: 'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500',
//     secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-500',
//     outline: 'border-2 border-primary-600 text-primary-600 hover:bg-primary-50 focus:ring-primary-500',
//     ghost: 'text-gray-600 hover:bg-gray-100 focus:ring-gray-500',
//   }
  
//   const sizes = {
//     sm: 'px-3 py-1.5 text-sm',
//     md: 'px-4 py-2 text-base',
//     lg: 'px-6 py-3 text-lg',
//   }
  
//   const width = fullWidth ? 'w-full' : ''
  
//   return (
//     <motion.button
//       ref={ref}
//       className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${width} ${className}`}
//       disabled={disabled || isLoading}
//       whileTap={{ scale: 0.98 }}
//       whileHover={{ scale: 1.02 }}
//       {...props}
//     >
//       {isLoading ? (
//         <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
//           <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
//           <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
//         </svg>
//       ) : null}
//       {children}
//     </motion.button>
//   )
// })

// Button.displayName = 'Button'

// export default memo(Button)


'use client'

import { forwardRef, memo, ReactNode } from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'

type ButtonProps = HTMLMotionProps<'button'> & {
  children?: ReactNode
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
  fullWidth?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
(
{
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  fullWidth = false,
  className = '',
  disabled,
  ...props
},
ref
) => {

  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-500',
    outline: 'border-2 border-primary-600 text-primary-600 hover:bg-primary-50 focus:ring-primary-500',
    ghost: 'text-gray-600 hover:bg-gray-100 focus:ring-gray-500',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  }

  const width = fullWidth ? 'w-full' : ''

  return (
    <motion.button
      ref={ref}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${width} ${className}`}
      disabled={disabled || isLoading}
      whileTap={{ scale: 0.97 }}
      whileHover={{ scale: 1.03 }}
      {...props}
    >
      {isLoading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
        </svg>
      )}

      {children}
    </motion.button>
  )
})

Button.displayName = 'Button'

export default memo(Button)