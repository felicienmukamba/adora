import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { SignJWT } from "jose"

const JWT_SECRET = new TextEncoder().encode(process.env.NEXTAUTH_SECRET || 'your-secret-key')

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { username, password } = body

    if (!username || !password) {
      return NextResponse.json({ error: "Nom d'utilisateur et mot de passe requis" }, { status: 400 })
    }

    // Find student by username
    const student = await prisma.student.findUnique({
      where: { username }
    })

    if (!student) {
      return NextResponse.json({ error: "Identifiants invalides" }, { status: 401 })
    }

    // Check if account is active
    if (!student.accountActive) {
      return NextResponse.json({ error: "Compte désactivé. Contactez l'administration." }, { status: 403 })
    }

    // Verify password
    if (!student.passwordHash) {
      return NextResponse.json({ error: "Aucun mot de passe défini" }, { status: 401 })
    }

    const isValidPassword = await bcrypt.compare(password, student.passwordHash)

    if (!isValidPassword) {
      return NextResponse.json({ error: "Identifiants invalides" }, { status: 401 })
    }

    // Update last login
    await prisma.student.update({
      where: { id: student.id },
      data: { lastLoginAt: new Date() }
    })

    // Create JWT token
    const token = await new SignJWT({
      studentId: student.id,
      username: student.username,
      role: 'STUDENT'
    })
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('7d')
      .sign(JWT_SECRET)

    // Set cookie
    const response = NextResponse.json({
      success: true,
      student: {
        id: student.id,
        username: student.username,
        firstName: student.firstName,
        lastName: student.lastName,
        registrationNumber: student.registrationNumber
      }
    })

    response.cookies.set('student_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7 // 7 days
    })

    return response
  } catch (error: any) {
    console.error("Student login error:", error)
    return NextResponse.json({ error: "Erreur lors de la connexion" }, { status: 500 })
  }
}
