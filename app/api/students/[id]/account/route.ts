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
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 })
    }

    const { id } = await params
    const body = await req.json()
    const { username, password } = body

    if (!username || !password) {
      return NextResponse.json({ error: "Nom d'utilisateur et mot de passe requis" }, { status: 400 })
    }

    // Check if student exists
    const student = await prisma.student.findUnique({
      where: { id }
    })

    if (!student) {
      return NextResponse.json({ error: "Élève non trouvé" }, { status: 404 })
    }

    // Check if username is already taken
    const existingUser = await prisma.student.findUnique({
      where: { username }
    })

    if (existingUser && existingUser.id !== id) {
      return NextResponse.json({ error: "Nom d'utilisateur déjà utilisé" }, { status: 400 })
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10)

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
    return NextResponse.json({ error: "Erreur lors de la création du compte" }, { status: 500 })
  }
}
