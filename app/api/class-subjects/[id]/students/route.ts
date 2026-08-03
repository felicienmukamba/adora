import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 })

    const { id } = await params

    const classSubject = await prisma.classSubject.findUnique({
      where: { id },
      include: { schoolClass: true }
    })
    if (!classSubject) return NextResponse.json({ error: "Non trouvé" }, { status: 404 })

    const enrollments = await prisma.enrollment.findMany({
      where: { classId: classSubject.classId, status: 'ACTIVE' },
      include: { student: true },
      orderBy: { student: { lastName: 'asc' } }
    })

    const students = enrollments.map((e: { student: { id: any; lastName: any; firstName: any; registrationNumber: any } }) => ({
      id: e.student.id,
      name: `${e.student.lastName} ${e.student.firstName}`,
      registrationNumber: e.student.registrationNumber,
    }))

    return NextResponse.json(students)
  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}
