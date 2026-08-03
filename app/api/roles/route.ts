import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function GET() {
  try {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 })

    const roles = await prisma.role.findMany({
      include: { _count: { select: { users: true, permissions: true } } },
      orderBy: { name: 'asc' }
    })
    return NextResponse.json(roles)
  } catch (error) {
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
    const role = await prisma.role.create({ data: body })
    return NextResponse.json(role, { status: 201 })
  } catch (error) {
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
    if (!id) return NextResponse.json({ error: "ID requis" }, { status: 400 })

    const body = await req.json()
    const role = await prisma.role.update({ where: { id }, data: body })
    return NextResponse.json(role)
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

    // Check if role has users
    const userCount = await prisma.user.count({ where: { roleId: id } })
    if (userCount > 0) {
      return NextResponse.json({ error: "Impossible de supprimer un rôle avec des utilisateurs" }, { status: 400 })
    }

    await prisma.role.delete({ where: { id } })
    return NextResponse.json({ message: "Rôle supprimé avec succès" })
  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}
