import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Allow all API routes without authentication check
  if (pathname.startsWith('/api')) {
    return NextResponse.next()
  }

  // Allow private file uploads without authentication
  if (pathname.startsWith('/private/uploads')) {
    return NextResponse.next()
  }

  // Vérifier les routes étudiantes
  if (pathname.startsWith('/students/portal')) {
    const studentToken = request.cookies.get('student_token');
    if (!studentToken) {
      return NextResponse.redirect(new URL('/students/login', request.url));
    }
    return NextResponse.next();
  }
  
  if (pathname === '/students/login') {
    const studentToken = request.cookies.get('student_token');
    if (studentToken) {
      return NextResponse.redirect(new URL('/students/portal', request.url));
    }
    return NextResponse.next();
  }

  if (pathname.startsWith('/students')) {
    return NextResponse.next();
  }
  
  // Public routes that don't require authentication
  const publicRoutes = ['/login', '/register']
  const isPublicRoute = publicRoutes.some(route => pathname.startsWith(route))
  
  // Allow public routes
  if (isPublicRoute) {
    return NextResponse.next()
  }
  
  const token = await getToken({ 
    req: request, 
    secret: process.env.NEXTAUTH_SECRET 
  })
  
  // Redirect to login if not authenticated
  if (!token) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('callbackUrl', pathname)
    return NextResponse.redirect(loginUrl)
  }
  
  // Role-based access control
  const userRole = token.role as string
  
  // Admin-only routes
  const adminRoutes = ['/dashboard/utilisateurs', '/dashboard/parametres', '/dashboard/settings']
  const isAdminRoute = adminRoutes.some(route => pathname.startsWith(route))
  
  if (isAdminRoute && userRole !== 'SUPER_ADMIN' && userRole !== 'ADMIN') {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|public).*)',
  ],
}
