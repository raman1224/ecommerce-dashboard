

// src/contexts/AuthContext.tsx
'use client'

import { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react'
import Cookies from 'js-cookie'
import { authService, type User } from '@/lib/auth/auth-service'
import toast from 'react-hot-toast'

interface AuthContextType {
  user: User | null
  token: string | null
  login: (username: string, password: string) => Promise<void>
  register: (userData: RegisterData) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

interface RegisterData {
  email: string
  username: string
  password: string
  firstName: string
  lastName: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const savedToken = Cookies.get('token')
    const savedUser = Cookies.get('user')
    
    if (savedToken && savedUser) {
      try {
        const verified = authService.verifyToken(savedToken)
        if (verified) {
          setToken(savedToken)
          setUser(JSON.parse(savedUser))
        } else {
          Cookies.remove('token')
          Cookies.remove('user')
        }
      } catch {
        Cookies.remove('token')
        Cookies.remove('user')
      }
    }
  }, [])

  const login = useCallback(async (username: string, password: string) => {
    setIsLoading(true)
    setError(null)
    
    try {
      const { user, token } = await authService.login(username, password)
      
      Cookies.set('token', token, { expires: 7, secure: true, sameSite: 'strict' })
      Cookies.set('user', JSON.stringify(user), { expires: 7, secure: true, sameSite: 'strict' })
      
      setToken(token)
      setUser(user)
      toast.success(`Welcome back, ${user.name?.firstname || 'User'}!`)
    } catch (error: any) {
      setError(error.message)
      toast.error(error.message)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [])

  const register = useCallback(async (userData: RegisterData) => {
    setIsLoading(true)
    setError(null)
    
    try {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(userData.email)) {
        throw new Error('Please enter a valid email address')
      }

      if (userData.password.length < 6) {
        throw new Error('Password must be at least 6 characters long')
      }

      const { user, token } = await authService.register(userData)
      
      Cookies.set('token', token, { expires: 7, secure: true, sameSite: 'strict' })
      Cookies.set('user', JSON.stringify(user), { expires: 7, secure: true, sameSite: 'strict' })
      
      setToken(token)
      setUser(user)
      toast.success(`Welcome to EcoDash, ${user.name?.firstname}!`)
    } catch (error: any) {
      setError(error.message)
      toast.error(error.message)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    Cookies.remove('token')
    Cookies.remove('user')
    setToken(null)
    setUser(null)
    toast.success('Logged out successfully')
  }, [])

  return (
    <AuthContext.Provider value={{
      user,
      token,
      login,
      register,
      logout,
      isAuthenticated: !!token,
      isLoading,
      error,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}