// src/components/auth/AuthModal.tsx
'use client'

import { useState, FormEvent, memo, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '@/contexts/AuthContext'
import Button from '@/components/ui/Button'
import { 
  Mail, 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  AlertCircle, 
  CheckCircle,
  X
} from 'lucide-react'
import toast from 'react-hot-toast'

// Note: GitHub and Google icons aren't in lucide-react by default
// For now, we'll use simple alternatives or you can install react-icons
// npm install react-icons

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  initialMode?: 'login' | 'register'
}

// Simple Google icon component
const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="currentColor"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="currentColor"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
    />
    <path
      fill="currentColor"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
  </svg>
)

// Simple GitHub icon component
const GitHubIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.03-2.682-.103-.253-.447-1.27.098-2.646 0 0 .84-.269 2.75 1.025.8-.223 1.65-.334 2.5-.334.85 0 1.7.111 2.5.334 1.91-1.294 2.75-1.025 2.75-1.025.545 1.376.201 2.393.099 2.646.64.698 1.03 1.591 1.03 2.682 0 3.841-2.34 4.687-4.57 4.933.36.31.68.92.68 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"
    />
  </svg>
)

// Password strength indicator component
const PasswordStrength = ({ password }: { password: string }) => {
  const getStrength = () => {
    let strength = 0
    if (password.length >= 6) strength++
    if (password.length >= 8) strength++
    if (/[A-Z]/.test(password)) strength++
    if (/[0-9]/.test(password)) strength++
    if (/[^A-Za-z0-9]/.test(password)) strength++
    return Math.min(strength, 4)
  }

  const strength = getStrength()
  const strengthText = ['Weak', 'Fair', 'Good', 'Strong', 'Very Strong']
  const strengthColor = [
    'bg-red-500',
    'bg-orange-500',
    'bg-yellow-500',
    'bg-green-500',
    'bg-green-600'
  ]

  if (!password) return null

  return (
    <div className="mt-2">
      <div className="flex gap-1 h-1">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className={`flex-1 rounded-full transition-all ${
              i < strength ? strengthColor[strength - 1] : 'bg-gray-200'
            }`}
          />
        ))}
      </div>
      <p className={`text-xs mt-1 ${strengthColor[strength - 1].replace('bg-', 'text-')}`}>
        {strengthText[strength - 1]} password
      </p>
    </div>
  )
}

// Input field component
const InputField = memo(({ 
  icon: Icon,
  label,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  disabled,
  showToggle,
  autoComplete
}: any) => {
  const [show, setShow] = useState(false)
  const inputType = showToggle ? (show ? 'text' : 'password') : type

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label}
      </label>
      <div className="relative">
        <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type={inputType}
          value={value}
          onChange={onChange}
          className={`w-full pl-10 pr-${showToggle ? '12' : '4'} py-3 border ${
            error ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-primary-500'
          } rounded-xl focus:ring-2 focus:border-transparent transition-all bg-white/50 backdrop-blur-sm`}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete={autoComplete}
        />
        {showToggle && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            {show ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        )}
      </div>
      {error && (
        <p className="mt-1.5 text-xs text-red-500 flex items-center">
          <AlertCircle className="w-3 h-3 mr-1" />
          {error}
        </p>
      )}
    </div>
  )
})

InputField.displayName = 'InputField'

const AuthModal = memo(({ isOpen, onClose, initialMode = 'login' }: AuthModalProps) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const { login, register, error: authError } = useAuth()

  // Login form state
  const [loginData, setLoginData] = useState({
    username: '',
    password: ''
  })

  // Register form state
  const [registerData, setRegisterData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: ''
  })

  // Clear errors when switching modes
  useEffect(() => {
    setErrors({})
  }, [mode])

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      setLoginData({ username: '', password: '' })
      setRegisterData({
        firstName: '', lastName: '', email: '',
        username: '', password: '', confirmPassword: ''
      })
      setErrors({})
    }
  }, [isOpen])

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  const validateRegister = () => {
    const newErrors: Record<string, string> = {}

    if (!registerData.firstName.trim()) {
      newErrors.firstName = 'First name is required'
    }
    if (!registerData.lastName.trim()) {
      newErrors.lastName = 'Last name is required'
    }
    if (!registerData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!validateEmail(registerData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    if (!registerData.username.trim()) {
      newErrors.username = 'Username is required'
    } else if (registerData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters'
    }
    if (!registerData.password) {
      newErrors.password = 'Password is required'
    } else if (registerData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }
    if (registerData.password !== registerData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleLoginSubmit = useCallback(async (e: FormEvent) => {
    e.preventDefault()
    setErrors({})
    setIsLoading(true)
    
    try {
      await login(loginData.username, loginData.password)
      toast.success('Welcome back!')
      onClose()
    } catch (error) {
      toast.error('Invalid username or password')
    } finally {
      setIsLoading(false)
    }
  }, [loginData, login, onClose])

  const handleRegisterSubmit = useCallback(async (e: FormEvent) => {
    e.preventDefault()
    
    if (!validateRegister()) {
      return
    }
    
    setIsLoading(true)
    
    try {
      await register(registerData)
      toast.success('Account created successfully!')
      onClose()
    } catch (error) {
      toast.error('Registration failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }, [registerData, register, onClose])

  const handleSocialLogin = useCallback((provider: string) => {
    toast.success(`${provider} login coming soon!`)
  }, [])

  if (!isOpen) return null

  return (
    <AnimatePresence mode="wait">
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop with blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />
        
        {/* Modal */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>

          {/* Header with gradient */}
          <div className="h-32 bg-gradient-to-r from-primary-600 via-primary-500 to-purple-600 relative">
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2">
              <div className="w-20 h-20 bg-white rounded-2xl shadow-xl flex items-center justify-center">
                <span className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                  E
                </span>
              </div>
            </div>
          </div>

          <div className="px-6 sm:px-8 pt-12 pb-8">
            {/* Title */}
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-2">
              {mode === 'login' ? 'Welcome Back!' : 'Create Account'}
            </h2>
            <p className="text-center text-gray-600 text-sm sm:text-base mb-6 sm:mb-8">
              {mode === 'login' 
                ? 'Sign in to continue your shopping journey' 
                : 'Join us for exclusive deals and offers'}
            </p>

            {/* Error Message */}
            {authError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center space-x-3"
              >
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                <p className="text-sm text-red-600">{authError}</p>
              </motion.div>
            )}

            {/* Form */}
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, x: mode === 'login' ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: mode === 'login' ? 20 : -20 }}
                transition={{ duration: 0.2 }}
              >
                {mode === 'login' ? (
                  <form onSubmit={handleLoginSubmit} className="space-y-4 sm:space-y-5">
                    <InputField
                      icon={User}
                      label="Username"
                      value={loginData.username}
                      onChange={(e: any) => setLoginData({ ...loginData, username: e.target.value })}
                      placeholder="mor_2314"
                      disabled={isLoading}
                      autoComplete="username"
                    />
                    
                    <InputField
                      icon={Lock}
                      label="Password"
                      showToggle
                      value={loginData.password}
                      onChange={(e: any) => setLoginData({ ...loginData, password: e.target.value })}
                      placeholder="••••••••"
                      disabled={isLoading}
                      autoComplete="current-password"
                    />

                    <div className="flex items-center justify-between">
                      <label className="flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 cursor-pointer"
                        />
                        <span className="ml-2 text-sm text-gray-600">Remember me</span>
                      </label>
                      <button 
                        type="button" 
                        onClick={() => toast.success('Password reset coming soon!')}
                        className="text-sm text-primary-600 hover:underline focus:outline-none"
                      >
                        Forgot password?
                      </button>
                    </div>

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      fullWidth
                      isLoading={isLoading}
                      className="mt-4"
                    >
                      Sign In
                    </Button>

                    {/* Demo credentials */}
                    <div className="relative my-6">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300"></div>
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-4 bg-white text-gray-500">Demo Credentials</span>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-4 text-sm">
                      <p className="font-medium text-gray-700 mb-2 flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        Try it out:
                      </p>
                      <div className="space-y-1 text-gray-600">
                        <p>Username: <span className="font-mono text-primary-600 font-medium">mor_2314</span></p>
                        <p>Password: <span className="font-mono text-primary-600 font-medium">83r5^_</span></p>
                      </div>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={handleRegisterSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                      <InputField
                        icon={User}
                        label="First Name"
                        value={registerData.firstName}
                        onChange={(e: any) => setRegisterData({ ...registerData, firstName: e.target.value })}
                        error={errors.firstName}
                        placeholder="John"
                        disabled={isLoading}
                        autoComplete="given-name"
                      />
                      <InputField
                        icon={User}
                        label="Last Name"
                        value={registerData.lastName}
                        onChange={(e: any) => setRegisterData({ ...registerData, lastName: e.target.value })}
                        error={errors.lastName}
                        placeholder="Doe"
                        disabled={isLoading}
                        autoComplete="family-name"
                      />
                    </div>

                    <InputField
                      icon={Mail}
                      label="Email"
                      type="email"
                      value={registerData.email}
                      onChange={(e: any) => setRegisterData({ ...registerData, email: e.target.value })}
                      error={errors.email}
                      placeholder="john@example.com"
                      disabled={isLoading}
                      autoComplete="email"
                    />

                    <InputField
                      icon={User}
                      label="Username"
                      value={registerData.username}
                      onChange={(e: any) => setRegisterData({ ...registerData, username: e.target.value })}
                      error={errors.username}
                      placeholder="johndoe123"
                      disabled={isLoading}
                      autoComplete="username"
                    />

                    <InputField
                      icon={Lock}
                      label="Password"
                      showToggle
                      value={registerData.password}
                      onChange={(e: any) => setRegisterData({ ...registerData, password: e.target.value })}
                      error={errors.password}
                      placeholder="••••••••"
                      disabled={isLoading}
                      autoComplete="new-password"
                    />
                    
                    <PasswordStrength password={registerData.password} />

                    <InputField
                      icon={Lock}
                      label="Confirm Password"
                      showToggle
                      value={registerData.confirmPassword}
                      onChange={(e: any) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                      error={errors.confirmPassword}
                      placeholder="••••••••"
                      disabled={isLoading}
                      autoComplete="new-password"
                    />

                    <div className="mt-6">
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        fullWidth
                        isLoading={isLoading}
                      >
                        Create Account
                      </Button>
                    </div>

                    <div className="bg-blue-50 rounded-xl p-4">
                      <p className="text-xs text-blue-700 flex items-start">
                        <CheckCircle className="w-4 h-4 mr-2 flex-shrink-0 mt-0.5" />
                        <span>
                          By creating an account, you agree to our{' '}
                          <button type="button" onClick={() => toast.success('Terms coming soon!')} className="underline hover:text-blue-800">
                            Terms of Service
                          </button>{' '}
                          and{' '}
                          <button type="button" onClick={() => toast.success('Privacy Policy coming soon!')} className="underline hover:text-blue-800">
                            Privacy Policy
                          </button>.
                        </span>
                      </p>
                    </div>
                  </form>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Social login */}
            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">Or continue with</span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleSocialLogin('Google')}
                  className="flex items-center justify-center px-4 py-2.5 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <GoogleIcon />
                  <span className="ml-2 text-sm font-medium text-gray-700">Google</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSocialLogin('GitHub')}
                  className="flex items-center justify-center px-4 py-2.5 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <GitHubIcon />
                  <span className="ml-2 text-sm font-medium text-gray-700">GitHub</span>
                </button>
              </div>
            </div>

            {/* Toggle mode */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
                <button
                  onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                  className="text-primary-600 font-semibold hover:underline focus:outline-none"
                >
                  {mode === 'login' ? 'Sign up' : 'Sign in'}
                </button>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )  
})

AuthModal.displayName = 'AuthModal'

export default AuthModal