// src/components/ui/Skeleton.tsx
'use client'

import { memo } from 'react'

interface SkeletonProps {
  className?: string
  variant?: 'text' | 'circular' | 'rectangular'
  width?: string | number
  height?: string | number
  count?: number
}

const Skeleton = memo(({
  className = '',
  variant = 'text',
  width,
  height,
  count = 1,
}: SkeletonProps) => {
  const baseStyles = 'animate-pulse bg-gray-200 rounded'
  
  const variants = {
    text: 'h-4 rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
  }
  
  const style = {
    width: width ? (typeof width === 'number' ? `${width}px` : width) : undefined,
    height: height ? (typeof height === 'number' ? `${height}px` : height) : undefined,
  }
  
  const skeletons = []
  for (let i = 0; i < count; i++) {
    skeletons.push(
      <div
        key={i}
        className={`${baseStyles} ${variants[variant]} ${className}`}
        style={style}
      />
    )
  }
  
  return <>{skeletons}</>
})

Skeleton.displayName = 'Skeleton'

export default Skeleton