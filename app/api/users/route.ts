import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"
import bcrypt from "bcryptjs"

export async function GET(req: Request) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')

    if (id) {
      const user = await prisma.user.findUnique({
        where: { id },
        include: { role: true }
      })
      if (!user) return NextResponse.json({ error: "Utilisateur introuvable" }, { status: 404 })
      const { passwordHash, ...safeUser } = user
      return NextResponse.json(safeUser)
    }

    const users = await prisma.user.findMany({
      include: { role: true },
      orderBy: { createdAt: 'desc' }
    })

    // Ne jamais retourner les mots de passe (RG15)
    const safeUsers = users.map(({ passwordHash, ...rest }) => rest)
    return NextResponse.json(safeUsers)
  } catch (error) {
    console.error("Error fetching users:", error)
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSession()
    if (!session || session.user.role !== 'SUPER_ADMIN') {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 })
    }

    const body = await req.json()
    const { firstName, lastName, username, email, password, phone, roleId } = body

    const passwordHash = await bcrypt.hash(password, 10)

    const user = await prisma.user.create({
      data: { firstName, lastName, username, email, passwordHash, phone, roleId }
    })

    const { passwordHash: _, ...safeUser } = user
    return NextResponse.json(safeUser, { status: 201 })
  } catch (error: any) {
    if (error?.code === 'P2002') {
      return NextResponse.json(
        { error: "Ce nom d'utilisateur ou cet email est déjà utilisé." },
        { status: 400 }
      )
    }
    return NextResponse.json({ error: "Erreur lors de la création" }, { status: 500 })
  }
}

export async function PUT(req: Request) {
  try {
    const session = await getSession()
    if (!session || session.user.role !== 'SUPER_ADMIN') {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')
    const action = searchParams.get('action')
    if (!id) return NextResponse.json({ error: "ID requis" }, { status: 400 })

    if (action === 'toggle-active') {
      const user = await prisma.user.findUnique({ where: { id } })
      if (!user) return NextResponse.json({ error: "Utilisateur introuvable" }, { status: 404 })

      const updated = await prisma.user.update({
        where: { id },
        data: { isActive: !user.isActive }
      })
      const { passwordHash: _, ...safeUser } = updated
      return NextResponse.json(safeUser)
    }

    if (action === 'reset-password') {
      const body = await req.json()
      const passwordHash = await bcrypt.hash(body.password, 10)
      await prisma.user.update({ where: { id }, data: { passwordHash } })
      return NextResponse.json({ message: "Mot de passe réinitialisé avec succès" })
    }

    const body = await req.json()
    const { passwordHash: _, ...updateData } = body
    const updated = await prisma.user.update({ where: { id }, data: updateData })
    const { passwordHash: __, ...safeUser } = updated
    return NextResponse.json(safeUser)
  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  try {
    const session = await getSession()
    if (!session || session.user.role !== 'SUPER_ADMIN') {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')
    if (!id) return NextResponse.json({ error: "ID requis" }, { status: 400 })

    // Prevent deletion of the current user
    if (id === session.user.id) {
      return NextResponse.json({ error: "Vous ne pouvez pas supprimer votre propre compte" }, { status: 400 })
    }

    await prisma.user.delete({ where: { id } })
    return NextResponse.json({ message: "Utilisateur supprimé avec succès" })
  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}
