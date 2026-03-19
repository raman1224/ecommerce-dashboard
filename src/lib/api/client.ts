type FetchOptions = RequestInit & {
  params?: Record<string, string | number | boolean>
}

class ApiClient {
  private baseURL: string

  constructor() {
    this.baseURL = 'https://fakestoreapi.com'
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const error = await response.json().catch(() => ({}))
      throw new Error(error.message || `HTTP error! status: ${response.status}`)
    }
    return response.json()
  }

  private buildUrl(endpoint: string, options?: FetchOptions): string {
    const url = new URL(`${this.baseURL}${endpoint}`)
    
    if (options?.params) {
      Object.entries(options.params).forEach(([key, value]) => {
        url.searchParams.append(key, String(value))
      })
    }
    
    return url.toString()
  }

  async get<T>(endpoint: string, options?: FetchOptions): Promise<T> {
    try {
      const url = this.buildUrl(endpoint, options)
      const response = await fetch(url, {
        ...options,
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
        next: { revalidate: 3600 }, // Cache for 1 hour
      })
      
      return this.handleResponse<T>(response)
    } catch (error) {
      console.error('API GET Error:', error)
      throw error
    }
  }

  async post<T>(endpoint: string, data?: any, options?: FetchOptions): Promise<T> {
    try {
      const url = this.buildUrl(endpoint, options)
      const response = await fetch(url, {
        ...options,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
        body: JSON.stringify(data),
      })
      
      return this.handleResponse<T>(response)
    } catch (error) {
      console.error('API POST Error:', error)
      throw error
    }
  }

  async put<T>(endpoint: string, data?: any, options?: FetchOptions): Promise<T> {
    try {
      const url = this.buildUrl(endpoint, options)
      const response = await fetch(url, {
        ...options,
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
        body: JSON.stringify(data),
      })
      
      return this.handleResponse<T>(response)
    } catch (error) {
      console.error('API PUT Error:', error)
      throw error
    }
  }

  async delete<T>(endpoint: string, options?: FetchOptions): Promise<T> {
    try {
      const url = this.buildUrl(endpoint, options)
      const response = await fetch(url, {
        ...options,
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
      })
      
      return this.handleResponse<T>(response)
    } catch (error) {
      console.error('API DELETE Error:', error)
      throw error
    }
  }
}

export const apiClient = new ApiClient()