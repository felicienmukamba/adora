import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function GET(req: Request) {
  try {
    // Temporarily disable session check for debugging
    const session = await getSession()
    console.log("Session in classes API:", session)

    const { searchParams } = new URL(req.url)
    const academicYearId = searchParams.get('academicYearId')

    const classes = await prisma.schoolClass.findMany({
      where: academicYearId ? { academicYearId } : undefined,
      include: {
        section: true,
        academicYear: true,
        _count: { select: { enrollments: true } }
      },
      orderBy: { name: 'asc' }
    })
    console.log("Classes found:", classes.length)
    return NextResponse.json(classes)
  } catch (error) {
    console.error("Erreur GET classes:", error)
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
    const { name, level, cycle, capacity, sectionId, academicYearId, mainTeacherId } = body

    const schoolClass = await prisma.schoolClass.create({
      data: { name, level, cycle, capacity, sectionId, academicYearId, mainTeacherId }
    })
    return NextResponse.json(schoolClass, { status: 201 })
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
    const schoolClass = await prisma.schoolClass.update({ where: { id }, data: body })
    return NextResponse.json(schoolClass)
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

    // Check if class has enrollments
    const enrollmentCount = await prisma.enrollment.count({ where: { classId: id } })
    if (enrollmentCount > 0) {
      return NextResponse.json({ error: "Impossible de supprimer une classe avec des élèves inscrits" }, { status: 400 })
    }

    await prisma.schoolClass.delete({ where: { id } })
    return NextResponse.json({ message: "Classe supprimée avec succès" })
  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}
