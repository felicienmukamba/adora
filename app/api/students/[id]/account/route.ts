import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"
import bcrypt from "bcryptjs"

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession()
    if (!session) {
      console.error("Student account creation: No session")
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 })
    }

    const { id } = await params
    const body = await req.json()
    const { username, password } = body

    console.log("Creating student account:", { studentId: id, username })

    if (!username || !password) {
      console.error("Missing required fields:", { username: !!username, password: !!password })
      return NextResponse.json({ error: "Nom d'utilisateur et mot de passe requis" }, { status: 400 })
    }

    // Validate username format
    if (username.length < 3) {
      return NextResponse.json({ error: "Le nom d'utilisateur doit contenir au moins 3 caractères" }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ error: "Le mot de passe doit contenir au moins 6 caractères" }, { status: 400 })
    }

    // Check if student exists
    const student = await prisma.student.findUnique({
      where: { id }
    })

    if (!student) {
      console.error("Student not found:", id)
      return NextResponse.json({ error: "Élève non trouvé" }, { status: 404 })
    }

    console.log("Student found:", { id: student.id, name: `${student.firstName} ${student.lastName}` })

    // Check if username is already taken
    const existingUser = await prisma.student.findUnique({
      where: { username }
    })

    if (existingUser && existingUser.id !== id) {
      console.error("Username already taken by:", existingUser.id)
      return NextResponse.json({ error: "Nom d'utilisateur déjà utilisé" }, { status: 400 })
    }

    // Hash password with bcrypt
    console.log("Hashing password...")
    const passwordHash = await bcrypt.hash(password, 10)
    console.log("Password hashed successfully")

    // Update student with account credentials
    const updatedStudent = await prisma.student.update({
      where: { id },
      data: {
        username,
        passwordHash,
        hasAccount: true,
        accountActive: true
      }
    })

    console.log("Student account created successfully:", { 
      id: updatedStudent.id, 
      username: updatedStudent.username,
      hasAccount: updatedStudent.hasAccount,
      accountActive: updatedStudent.accountActive
    })

    return NextResponse.json({
      success: true,
      student: {
        id: updatedStudent.id,
        username: updatedStudent.username,
        firstName: updatedStudent.firstName,
        lastName: updatedStudent.lastName
      }
    })
  } catch (error: any) {
    console.error("Error creating student account:", error)
    console.error("Error details:", error.message, error.stack)
    return NextResponse.json({ 
      error: "Erreur lors de la création du compte",
      details: error.message 
    }, { status: 500 })
  }
}
