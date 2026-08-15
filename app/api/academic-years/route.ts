import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function GET() {
  try {
    // Temporarily disable session check for debugging
    const session = await getSession()
    console.log("Session in academic-years API:", session)

    const years = await prisma.academicYear.findMany({ orderBy: { startDate: 'desc' } })
    console.log("Academic years found:", years.length)
    return NextResponse.json(years)
  } catch (error) {
    console.error("Erreur GET academic-years:", error)
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSession()
    console.log("Session in POST academic-years:", session)
    
    if (!session) {
      console.error("No session found")
      return NextResponse.json({ error: "Non autorisé - Pas de session" }, { status: 401 })
    }
    
    if (!session.user || !session.user.role) {
      console.error("Session user or role missing")
      return NextResponse.json({ error: "Non autorisé - Utilisateur non valide" }, { status: 401 })
    }

    if (session.user.role !== 'SUPER_ADMIN' && session.user.role !== 'ADMIN') {
      console.error("User role not authorized:", session.user.role)
      return NextResponse.json({ error: "Non autorisé - Rôle insuffisant" }, { status: 401 })
    }

    const body = await req.json()
    const { name, startDate, endDate, isCurrent } = body

    // RG02: Si isCurrent, désactiver toutes les autres
    if (isCurrent) {
      await prisma.academicYear.updateMany({
        where: { isCurrent: true },
        data: { isCurrent: false }
      })
    }

    const year = await prisma.academicYear.create({
      data: {
        name,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        isCurrent: isCurrent || false,
      }
    })

    return NextResponse.json(year, { status: 201 })
  } catch (error: any) {
    console.error("Error in POST academic-years:", error)
    return NextResponse.json({ error: error.message || "Erreur lors de la création" }, { status: 500 })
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
    const { name, startDate, endDate, isCurrent, status } = body

    if (isCurrent) {
      await prisma.academicYear.updateMany({
        where: { isCurrent: true, NOT: { id } },
        data: { isCurrent: false }
      })
    }

    const year = await prisma.academicYear.update({
      where: { id },
      data: {
        name,
        startDate: startDate ? new Date(startDate) : undefined,
        endDate: endDate ? new Date(endDate) : undefined,
        isCurrent,
        status,
      }
    })

    return NextResponse.json(year)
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

    // Check if year has enrollments
    const enrollmentCount = await prisma.enrollment.count({ where: { academicYearId: id } })
    if (enrollmentCount > 0) {
      return NextResponse.json({ error: "Impossible de supprimer une année avec des inscriptions" }, { status: 400 })
    }

    await prisma.academicYear.delete({ where: { id } })
    return NextResponse.json({ message: "Année scolaire supprimée avec succès" })
  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}
