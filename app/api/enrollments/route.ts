import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function GET(req: Request) {
  try {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 })

    const { searchParams } = new URL(req.url)
    const academicYearId = searchParams.get('academicYearId')
    const classId = searchParams.get('classId')

    const enrollments = await prisma.enrollment.findMany({
      where: {
        ...(academicYearId ? { academicYearId } : {}),
        ...(classId ? { classId } : {}),
      },
      include: {
        student: true,
        schoolClass: { include: { section: true } },
        academicYear: true,
      },
      orderBy: { enrollmentDate: 'desc' }
    })
    return NextResponse.json(enrollments)
  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    // Temporarily disable session check for debugging
    const session = await getSession()
    console.log("Session in enrollments API:", session)
    
    const body = await req.json()
    console.log("Received enrollment data:", body)
    const { studentId, classId, academicYearId, enrollmentType, notes } = body

    // Validate required fields
    if (!studentId || !classId || !academicYearId) {
      console.error("Missing required fields:", { studentId, classId, academicYearId })
      return NextResponse.json(
        { error: "Champs requis: studentId, classId, academicYearId" },
        { status: 400 }
      )
    }

    console.log("Verifying entities exist...")
    // Verify student exists
    const student = await prisma.student.findUnique({ where: { id: studentId } })
    console.log("Student:", student)
    if (!student) {
      return NextResponse.json({ error: "Élève introuvable" }, { status: 400 })
    }

    // Verify class exists
    const schoolClass = await prisma.schoolClass.findUnique({ where: { id: classId } })
    console.log("School class:", schoolClass)
    if (!schoolClass) {
      return NextResponse.json({ error: "Classe introuvable" }, { status: 400 })
    }

    // Verify academic year exists
    const academicYear = await prisma.academicYear.findUnique({ where: { id: academicYearId } })
    console.log("Academic year:", academicYear)
    if (!academicYear) {
      return NextResponse.json({ error: "Année scolaire introuvable" }, { status: 400 })
    }

    console.log("Checking if student already enrolled...")
    // RG03: Un élève ne peut avoir qu'une inscription active par année scolaire
    const existing = await prisma.enrollment.findUnique({
      where: { studentId_academicYearId: { studentId, academicYearId } }
    })
    console.log("Existing enrollment:", existing)
    if (existing) {
      return NextResponse.json(
        { error: "Cet élève a déjà une inscription pour cette année scolaire." },
        { status: 400 }
      )
    }

    console.log("Generating enrollment number...")
    // RG18: Numéro d'inscription unique par année scolaire
    const count = await prisma.enrollment.count({ where: { academicYearId } })
    console.log("Enrollment count:", count)
    const yearShort = academicYear?.name?.split('-')[0] || new Date().getFullYear().toString()
    const enrollmentNumber = `INS-${yearShort}-${String(count + 1).padStart(4, '0')}`
    console.log("Enrollment number:", enrollmentNumber)

    console.log("Creating enrollment...")
    const enrollment = await prisma.enrollment.create({
      data: {
        enrollmentNumber,
        studentId,
        classId,
        academicYearId,
        enrollmentType: enrollmentType || 'NEW',
        notes,
        createdById: session?.user?.id || 'temp-user-id',
      },
      include: { student: true, schoolClass: true, academicYear: true }
    })
    console.log("Enrollment created:", enrollment)

    return NextResponse.json(enrollment, { status: 201 })
  } catch (error: any) {
    console.error("Erreur inscription:", error)
    console.error("Error details:", error.message, error.stack)
    return NextResponse.json({ error: error.message || "Erreur lors de l'inscription" }, { status: 500 })
  }
}

export async function PUT(req: Request) {
  try {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 })

    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')
    if (!id) return NextResponse.json({ error: "ID requis" }, { status: 400 })

    const body = await req.json()
    const enrollment = await prisma.enrollment.update({ where: { id }, data: body })
    return NextResponse.json(enrollment)
  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  try {
    const session = await getSession()
    if (!session || (session.user.role !== 'SUPER_ADMIN' && session.user.role !== 'ADMIN')) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')
    if (!id) return NextResponse.json({ error: "ID requis" }, { status: 400 })

    await prisma.enrollment.delete({ where: { id } })
    return NextResponse.json({ message: "Inscription supprimée avec succès" })
  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}
