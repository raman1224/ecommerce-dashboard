// src/types/index.ts
export interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating: {
    rate: number
    count: number
  }
}

export interface Category {
  id?: number
  name: string
  image?: string
}

export interface CartItem extends Product {
  quantity: number
}

export interface CartState {
  items: CartItem[]
  total: number
}

export interface FilterState {
  category: string | null
  priceRange: [number, number] | null
  searchQuery: string
  sort: 'asc' | 'desc' | null
}

export interface LoginCredentials {
  username: string
  password: string
}

export interface AuthResponse {
  token: string
}

export interface User {
  id: number
  email: string
  username: string
  name?: {
    firstname: string
    lastname: string
  }
}