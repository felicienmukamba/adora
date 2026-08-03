import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function GET() {
  try {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 })

    const where = session.user.role === 'TEACHER' ? { teacherId: session.user.id } : {}

    const classSubjects = await prisma.classSubject.findMany({
      where,
      include: { schoolClass: true, subject: true, teacher: { select: { firstName: true, lastName: true } } },
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(classSubjects)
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
    const cs = await prisma.classSubject.create({ data: body })
    return NextResponse.json(cs, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Erreur lors de la création" }, { status: 500 })
  }
}
