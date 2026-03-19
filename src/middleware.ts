// src/middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
  // For demo purposes, we're not protecting any routes
  // Everyone can access all pages including cart and checkout
  return NextResponse.next()
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [], // Empty matcher means no routes are protected
}