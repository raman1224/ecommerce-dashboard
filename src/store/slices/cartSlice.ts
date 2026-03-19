// src/store/slices/cartSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { CartItem, Product } from '@/types'
import toast from 'react-hot-toast'

interface CartState {
  items: CartItem[]
  isOpen: boolean
  total: number
}

const loadCartFromStorage = (): CartItem[] => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('cart')
    return saved ? JSON.parse(saved) : []
  }
  return []
}

const calculateTotal = (items: CartItem[]): number => {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}

const initialState: CartState = {
  items: loadCartFromStorage(),
  isOpen: false,
  total: calculateTotal(loadCartFromStorage()),
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<{ product: Product; quantity: number }>) => {
      const { product, quantity } = action.payload
      const existingItem = state.items.find(item => item.id === product.id)
      
      if (existingItem) {
        existingItem.quantity += quantity
        toast.success(`Added another ${product.title} to cart!`)
      } else {
        state.items.push({ ...product, quantity })
        toast.success(`${product.title} added to cart!`)
      }
      
      state.total = calculateTotal(state.items)
      localStorage.setItem('cart', JSON.stringify(state.items))
    },
    
    removeFromCart: (state, action: PayloadAction<number>) => {
      const item = state.items.find(item => item.id === action.payload)
      state.items = state.items.filter(item => item.id !== action.payload)
      state.total = calculateTotal(state.items)
      localStorage.setItem('cart', JSON.stringify(state.items))
      
      if (item) {
        toast.success(`${item.title} removed from cart`)
      }
    },
    
    updateQuantity: (state, action: PayloadAction<{ id: number; quantity: number }>) => {
      const { id, quantity } = action.payload
      const item = state.items.find(item => item.id === id)
      if (item) {
        item.quantity = quantity
        state.total = calculateTotal(state.items)
        localStorage.setItem('cart', JSON.stringify(state.items))
      }
    },
    
    clearCart: (state) => {
      state.items = []
      state.total = 0
      localStorage.removeItem('cart')
      toast.success('Cart cleared')
    },
    
    toggleCart: (state) => {
      state.isOpen = !state.isOpen
    },
  },
})

export const { addToCart, removeFromCart, updateQuantity, clearCart, toggleCart } = cartSlice.actions
export default cartSlice.reducer