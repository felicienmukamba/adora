import { cookies } from 'next/headers'
import { jwtVerify } from 'jose'

const JWT_SECRET = new TextEncoder().encode(process.env.NEXTAUTH_SECRET || 'your-secret-key')

export async function getStudentSession() {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('student_token')

    if (!token) {
      return null
    }

    const { payload } = await jwtVerify(token.value, JWT_SECRET)

    return {
      studentId: payload.studentId as string,
      username: payload.username as string,
      role: payload.role as string
    }
  } catch (error) {
    console.error('Error verifying student token:', error)
    return null
  }
}
