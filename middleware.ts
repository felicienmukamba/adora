import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
  function middleware(req) {
    // Allow student routes to pass through without NextAuth
    if (req.nextUrl.pathname.startsWith('/students')) {
      return NextResponse.next()
    }
    
    // Allow public routes
    if (req.nextUrl.pathname === '/' || req.nextUrl.pathname === '/login') {
      return NextResponse.next()
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ req, token }) => {
        // Allow student routes without authentication
        if (req.nextUrl.pathname.startsWith('/students')) {
          return true
        }
        
        // Allow public routes
        if (req.nextUrl.pathname === '/' || req.nextUrl.pathname === '/login') {
          return true
        }

        // Require authentication for dashboard routes
        if (req.nextUrl.pathname.startsWith('/dashboard')) {
          return !!token
        }

        return true
      },
    },
    pages: {
      signIn: '/login',
    },
  }
)

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
