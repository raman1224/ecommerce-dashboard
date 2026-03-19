// src/lib/api/endpoints.ts
import { apiClient } from './client'
import type { Product, Category, LoginCredentials, AuthResponse } from '@/types'

export const productApi = {
  getAll: (sort?: 'asc' | 'desc') => 
    apiClient.get<Product[]>('/products', { params: sort ? { sort } : {} }),
    
  getById: (id: number) => 
    apiClient.get<Product>(`/products/${id}`),
    
  getCategories: () => 
    apiClient.get<Category[]>('/products/categories'),
    
  getByCategory: (category: string) => 
    apiClient.get<Product[]>(`/products/category/${category}`),
}

export const authApi = {
  login: (credentials: LoginCredentials) => 
    apiClient.post<AuthResponse>('/auth/login', credentials),
}