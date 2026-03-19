// src/lib/auth/auth-service.ts
export interface User {
  id: number  // Changed from string to number to match your existing type
  email: string
  username: string
  name?: {
    firstname: string
    lastname: string
  }
}

// In-memory user storage
let users: User[] = [
  {
    id: 1,
    email: 'john@example.com',
    username: 'mor_2314',
    name: {
      firstname: 'John',
      lastname: 'Doe'
    }
  }
]

export const authService = {
  async register(userData: {
    email: string
    username: string
    password: string
    firstName: string
    lastName: string
  }): Promise<{ user: User; token: string }> {
    // Check if user exists
    const existingUser = users.find(
      u => u.email === userData.email || u.username === userData.username
    )

    if (existingUser) {
      if (existingUser.email === userData.email) {
        throw new Error('Email already registered')
      }
      if (existingUser.username === userData.username) {
        throw new Error('Username already taken')
      }
    }

    // Create new user with proper structure
    const newUser: User = {
      id: users.length + 1, // Incremental ID
      email: userData.email,
      username: userData.username,
      name: {
        firstname: userData.firstName,
        lastname: userData.lastName
      }
    }

    users.push(newUser)

    // Generate token
    const token = btoa(JSON.stringify({ userId: newUser.id, username: newUser.username }))

    return { user: newUser, token }
  },

  async login(username: string, password: string): Promise<{ user: User; token: string }> {
    const user = users.find(u => u.username === username)

    if (!user) {
      throw new Error('Invalid username or password')
    }

    // For demo purposes, accept the test password
    if (username === 'mor_2314' && password !== '83r5^_') {
      throw new Error('Invalid username or password')
    }

    const token = btoa(JSON.stringify({ userId: user.id, username: user.username }))

    return { user, token }
  },

  verifyToken(token: string): { userId: number; username: string } | null {
    try {
      const decoded = JSON.parse(atob(token))
      return decoded
    } catch {
      return null
    }
  },

  getUserById(id: number): User | undefined {
    return users.find(u => u.id === id)
  }
}