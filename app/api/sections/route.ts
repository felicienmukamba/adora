import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function GET() {
  try {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 })

    const sections = await prisma.schoolSection.findMany({ orderBy: { name: 'asc' } })
    return NextResponse.json(sections)
  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSession()
    if (!session || (session.user.role !== 'SUPER_ADMIN' && session.user.role !== 'ADMIN')) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 })
    }

    const body = await req.json()
    const section = await prisma.schoolSection.create({ data: body })
    return NextResponse.json(section, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Erreur lors de la création" }, { status: 500 })
  }
}

export async function PUT(req: Request) {
  try {
    const session = await getSession()
    if (!session || (session.user.role !== 'SUPER_ADMIN' && session.user.role !== 'ADMIN')) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')
    if (!id) return NextResponse.json({ error: "ID requis" }, { status: 400 })

    const body = await req.json()
    const section = await prisma.schoolSection.update({ where: { id }, data: body })
    return NextResponse.json(section)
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

    // Check if section has classes
    const classCount = await prisma.schoolClass.count({ where: { sectionId: id } })
    if (classCount > 0) {
      return NextResponse.json({ error: "Impossible de supprimer une section avec des classes" }, { status: 400 })
    }

    await prisma.schoolSection.delete({ where: { id } })
    return NextResponse.json({ message: "Section supprimée avec succès" })
  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}
