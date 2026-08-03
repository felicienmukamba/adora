import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function GET(req: Request) {
  try {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 })

    const { searchParams } = new URL(req.url)
    const studentId = searchParams.get('studentId')
    const classSubjectId = searchParams.get('classSubjectId')
    const periodId = searchParams.get('periodId')
    const classId = searchParams.get('classId')

    const grades = await prisma.grade.findMany({
      where: {
        ...(studentId ? { studentId } : {}),
        ...(classSubjectId ? { classSubjectId } : {}),
        ...(periodId ? { periodId } : {}),
        ...(classId ? { classSubject: { classId } } : {}),
      },
      include: {
        student: true,
        classSubject: { include: { subject: true, schoolClass: true } },
        period: true,
        enteredBy: { select: { firstName: true, lastName: true } },
      },
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(grades)
  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 })

    const body = await req.json()
    const { studentId, classSubjectId, periodId, score, maximumScore, evaluationType, comment } = body

    // RG05: Note >= 0 et <= maximum
    if (score < 0 || score > maximumScore) {
      return NextResponse.json(
        { error: `La note doit être entre 0 et ${maximumScore}` },
        { status: 400 }
      )
    }

    // RG06: Enseignant ne saisit que pour ses cours
    if (session.user.role === 'TEACHER') {
      const classSubject = await prisma.classSubject.findUnique({
        where: { id: classSubjectId }
      })
      if (classSubject?.teacherId !== session.user.id) {
        return NextResponse.json(
          { error: "Vous ne pouvez saisir des notes que pour vos propres cours." },
          { status: 403 }
        )
      }
    }

    // RG07: Période ouverte
    const period = await prisma.evaluationPeriod.findUnique({ where: { id: periodId } })
    if (!period?.isOpen) {
      return NextResponse.json(
        { error: "La période d'évaluation est fermée." },
        { status: 400 }
      )
    }

    const grade = await prisma.grade.upsert({
      where: {
        studentId_classSubjectId_periodId_evaluationType: {
          studentId, classSubjectId, periodId, evaluationType
        }
      },
      update: { score, maximumScore, comment },
      create: {
        studentId,
        classSubjectId,
        periodId,
        score,
        maximumScore,
        evaluationType,
        comment,
        enteredById: session.user.id,
      }
    })

    return NextResponse.json(grade, { status: 201 })
  } catch (error: any) {
    console.error("Erreur saisie note:", error)
    return NextResponse.json({ error: "Erreur lors de la saisie" }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  try {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 })

    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')
    if (!id) return NextResponse.json({ error: "ID requis" }, { status: 400 })

    await prisma.grade.delete({ where: { id } })
    return NextResponse.json({ message: "Note supprimée avec succès" })
  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}
