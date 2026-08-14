import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { SignJWT } from "jose"

const JWT_SECRET = new TextEncoder().encode(process.env.NEXTAUTH_SECRET || 'your-secret-key')

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { username, password } = body

    console.log("Student login attempt:", { username })

    if (!username || !password) {
      console.error("Missing credentials:", { username: !!username, password: !!password })
      return NextResponse.json({ error: "Nom d'utilisateur et mot de passe requis" }, { status: 400 })
    }

    // Find student by username
    console.log("Looking up student:", username)
    const student = await prisma.student.findUnique({
      where: { username }
    })

    if (!student) {
      console.error("Student not found:", username)
      return NextResponse.json({ error: "Identifiants invalides" }, { status: 401 })
    }

    console.log("Student found:", { 
      id: student.id, 
      username: student.username, 
      hasAccount: student.hasAccount,
      accountActive: student.accountActive,
      hasPasswordHash: !!student.passwordHash
    })

    // Check if account is active
    if (!student.accountActive) {
      console.error("Account inactive:", student.id)
      return NextResponse.json({ error: "Compte désactivé. Contactez l'administration." }, { status: 403 })
    }

    // Verify password
    if (!student.passwordHash) {
      console.error("No password hash for student:", student.id)
      return NextResponse.json({ error: "Aucun mot de passe défini" }, { status: 401 })
    }

    console.log("Verifying password...")
    const isValidPassword = await bcrypt.compare(password, student.passwordHash)
    console.log("Password valid:", isValidPassword)

    if (!isValidPassword) {
      console.error("Invalid password for student:", student.id)
      return NextResponse.json({ error: "Identifiants invalides" }, { status: 401 })
    }

    // Update last login
    console.log("Updating last login...")
    await prisma.student.update({
      where: { id: student.id },
      data: { lastLoginAt: new Date() }
    })

    // Create JWT token
    console.log("Creating JWT token...")
    const token = await new SignJWT({
      studentId: student.id,
      username: student.username,
      role: 'STUDENT'
    })
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('7d')
      .sign(JWT_SECRET)

    console.log("JWT token created successfully")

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

    console.log("Student login successful:", { id: student.id, username: student.username })
    return response
  } catch (error: any) {
    console.error("Student login error:", error)
    console.error("Error details:", error.message, error.stack)
    return NextResponse.json({ 
      error: "Erreur lors de la connexion",
      details: error.message 
    }, { status: 500 })
  }
}
