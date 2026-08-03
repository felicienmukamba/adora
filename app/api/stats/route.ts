import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function GET() {
  try {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 })

    // Année scolaire courante
    const currentYear = await prisma.academicYear.findFirst({ where: { isCurrent: true } })

    const [
      totalStudents,
      activeStudents,
      totalEnrollments,
      maleCount,
      femaleCount,
      totalClasses,
      publishedBulletins,
      archivedDocs,
      withdrawnDossiers,
      overdueDossiers,
      enrollmentsByClass,
    ] = await Promise.all([
      prisma.student.count(),
      prisma.student.count({ where: { status: 'ACTIVE' } }),
      currentYear ? prisma.enrollment.count({ where: { academicYearId: currentYear.id } }) : Promise.resolve(0),
      prisma.student.count({ where: { gender: 'M', status: 'ACTIVE' } }),
      prisma.student.count({ where: { gender: 'F', status: 'ACTIVE' } }),
      currentYear ? prisma.schoolClass.count({ where: { academicYearId: currentYear.id } }) : Promise.resolve(0),
      prisma.reportCard.count({ where: { status: 'PUBLISHED' } }),
      prisma.schoolDocument.count(),
      prisma.fileWithdrawal.count({ where: { status: 'WITHDRAWN' } }),
      prisma.fileWithdrawal.count({
        where: {
          status: 'WITHDRAWN',
          expectedReturnDate: { lt: new Date() }
        }
      }),
      currentYear ? prisma.enrollment.groupBy({
        by: ['classId'],
        where: { academicYearId: currentYear.id },
        _count: { id: true },
      }) : Promise.resolve([]),
    ])

    // Enrichir les données par classe
    let enrollmentsByClassName: Array<{ className: string; count: number }> = []
    if (Array.isArray(enrollmentsByClass) && enrollmentsByClass.length > 0) {
      const classIds = enrollmentsByClass.map((e: any) => e.classId)
      const classes = await prisma.schoolClass.findMany({
        where: { id: { in: classIds } },
        select: { id: true, name: true }
      })
      enrollmentsByClassName = enrollmentsByClass.map((e: any) => ({
        className: classes.find((c: any) => c.id === e.classId)?.name || 'Inconnue',
        count: e._count.id,
      }))
    }

    return NextResponse.json({
      totalStudents,
      activeStudents,
      totalEnrollments,
      maleCount,
      femaleCount,
      totalClasses,
      publishedBulletins,
      archivedDocs,
      withdrawnDossiers,
      overdueDossiers,
      enrollmentsByClass: enrollmentsByClassName,
      currentYear: currentYear?.name || 'Non définie',
    })
  } catch (error) {
    console.error("Erreur stats:", error)
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}
