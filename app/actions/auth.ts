'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

// Demo user database - in production, this would be in Prisma
const demoUsers = [
  { id: '1', email: 'jean@adora.edu', password: 'Admin123!', name: 'Jean Mukendi', role: 'admin' },
  { id: '2', email: 'marie@adora.edu', password: 'User123!', name: 'Marie Nsangu', role: 'teacher' },
]

export async function loginAction(email: string, password: string) {
  // Validate input
  if (!email || !password) {
    return { success: false, error: 'Email et mot de passe requis' }
  }

  // Find user (in production, query database with bcrypt)
  const user = demoUsers.find((u) => u.email === email && u.password === password)
  if (!user) {
    return { success: false, error: 'Email ou mot de passe incorrect' }
  }

  // Create session cookie
  const cookieStore = await cookies()
  const sessionToken = Buffer.from(`${user.id}:${Date.now()}`).toString('base64')
  
  cookieStore.set('session', sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 86400 * 7, // 7 days
    path: '/',
  })

  cookieStore.set('user', JSON.stringify({ id: user.id, email: user.email, name: user.name, role: user.role }), {
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 86400 * 7,
    path: '/',
  })

  return { success: true }
}

export async function logoutAction() {
  const cookieStore = await cookies()
  cookieStore.delete('session')
  cookieStore.delete('user')
  redirect('/') // Redirect to login page
}

export async function getCurrentUser() {
  const cookieStore = await cookies()
  const userCookie = cookieStore.get('user')?.value

  if (!userCookie) {
    return null
  }

  try {
    return JSON.parse(userCookie)
  } catch {
    return null
  }
}
