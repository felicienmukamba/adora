import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function GET(req: Request) {
  try {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 })

    const { searchParams } = new URL(req.url)
    const studentId = searchParams.get('studentId')
    const periodId = searchParams.get('periodId')
    const status = searchParams.get('status')

    const reportCards = await prisma.reportCard.findMany({
      where: {
        ...(studentId ? { studentId } : {}),
        ...(periodId ? { periodId } : {}),
        ...(status ? { status } : {}),
      },
      include: {
        student: true,
        enrollment: { include: { schoolClass: true } },
        period: true,
      },
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(reportCards)
  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSession()
    if (!session || (session.user.role !== 'SUPER_ADMIN' && session.user.role !== 'ADMIN' && session.user.role !== 'DIRECTOR')) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 })
    }

    const body = await req.json()
    const { classId, periodId } = body

    // Récupérer toutes les inscriptions de cette classe
    const enrollments = await prisma.enrollment.findMany({
      where: { classId, status: 'ACTIVE' },
      include: { student: true }
    })

    // Pour chaque élève, calculer le bulletin
    const classSubjects = await prisma.classSubject.findMany({
      where: { classId },
      include: { subject: true }
    })

    const results: Array<{ studentId: string; total: number; max: number; avg: number; pct: number }> = []

    for (const enrollment of enrollments) {
      const grades = await prisma.grade.findMany({
        where: {
          studentId: enrollment.studentId,
          periodId,
          classSubjectId: { in: classSubjects.map((cs: { id: any }) => cs.id) }
        },
        include: { classSubject: true }
      })

      let totalScore = 0
      let totalMaximum = 0

      for (const grade of grades) {
        const coef = grade.classSubject.coefficient
        totalScore += grade.score * coef
        totalMaximum += grade.maximumScore * coef
      }

      const percentage = totalMaximum > 0 ? (totalScore / totalMaximum) * 100 : 0
      const average = totalMaximum > 0 ? (totalScore / totalMaximum) * 20 : 0

      results.push({
        studentId: enrollment.studentId,
        total: totalScore,
        max: totalMaximum,
        avg: Math.round(average * 100) / 100,
        pct: Math.round(percentage * 100) / 100,
      })
    }

    // RG19: Calcul du rang
    results.sort((a, b) => b.pct - a.pct)

    const reportCards = []
    for (let i = 0; i < results.length; i++) {
      const r = results[i]
      const enrollment = enrollments.find((e: { studentId: string }) => e.studentId === r.studentId)!

      const rc = await prisma.reportCard.upsert({
        where: {
          studentId_periodId: { studentId: r.studentId, periodId }
        },
        update: {
          totalScore: r.total,
          totalMaximum: r.max,
          average: r.avg,
          percentage: r.pct,
          rank: i + 1,
        },
        create: {
          studentId: r.studentId,
          enrollmentId: enrollment.id,
          periodId,
          totalScore: r.total,
          totalMaximum: r.max,
          average: r.avg,
          percentage: r.pct,
          rank: i + 1,
          status: 'DRAFT',
          generatedById: session.user.id,
        }
      })
      reportCards.push(rc)
    }

    return NextResponse.json({ generated: reportCards.length, reportCards }, { status: 201 })
  } catch (error: any) {
    console.error("Erreur génération bulletins:", error)
    return NextResponse.json({ error: "Erreur lors de la génération" }, { status: 500 })
  }
}

export async function PUT(req: Request) {
  try {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 })

    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')
    const action = searchParams.get('action')
    if (!id) return NextResponse.json({ error: "ID requis" }, { status: 400 })

    const reportCard = await prisma.reportCard.findUnique({ where: { id } })
    if (!reportCard) return NextResponse.json({ error: "Bulletin introuvable" }, { status: 404 })

    // RG08: Bulletin validé ne peut être supprimé
    if (action === 'validate') {
      const updated = await prisma.reportCard.update({
        where: { id },
        data: {
          status: 'VALIDATED',
          validatedById: session.user.id,
          validatedAt: new Date(),
        }
      })
      return NextResponse.json(updated)
    }

    if (action === 'publish') {
      const updated = await prisma.reportCard.update({
        where: { id },
        data: {
          status: 'PUBLISHED',
          publishedAt: new Date(),
        }
      })
      return NextResponse.json(updated)
    }

    const body = await req.json()
    const updated = await prisma.reportCard.update({ where: { id }, data: body })
    return NextResponse.json(updated)
  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}
