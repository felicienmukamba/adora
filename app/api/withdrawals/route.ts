import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function GET(req: Request) {
  try {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 })

    const { searchParams } = new URL(req.url)
    const studentId = searchParams.get('studentId')
    const status = searchParams.get('status')

    const withdrawals = await prisma.fileWithdrawal.findMany({
      where: {
        ...(studentId ? { studentId } : {}),
        ...(status ? { status } : {}),
      },
      include: {
        student: true,
        document: true,
        authorizedBy: { select: { firstName: true, lastName: true } },
      },
      orderBy: { withdrawalDate: 'desc' }
    })
    return NextResponse.json(withdrawals)
  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 })

    const body = await req.json()
    const { 
      studentId, documentId, requesterName, requesterType, 
      requesterPhone, reason, expectedReturnDate, conditionOnWithdrawal 
    } = body

    // RG10: Vérifier que le document n'est pas déjà retiré
    if (documentId) {
      const existing = await prisma.fileWithdrawal.findFirst({
        where: { documentId, status: 'WITHDRAWN' }
      })
      if (existing) {
        return NextResponse.json(
          { error: "Ce document est déjà retiré. Il doit être retourné avant un nouveau retrait." },
          { status: 400 }
        )
      }
    }

    const withdrawal = await prisma.fileWithdrawal.create({
      data: {
        studentId,
        documentId: documentId || undefined,
        requesterName,
        requesterType,
        requesterPhone,
        reason,
        expectedReturnDate: expectedReturnDate ? new Date(expectedReturnDate) : undefined,
        conditionOnWithdrawal,
        status: 'WITHDRAWN',
        authorizedById: session.user.id,
      },
      include: { student: true, document: true }
    })

    return NextResponse.json(withdrawal, { status: 201 })
  } catch (error: any) {
    console.error("Erreur retrait:", error)
    return NextResponse.json({ error: "Erreur lors de l'enregistrement du retrait" }, { status: 500 })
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

    if (action === 'return') {
      const body = await req.json()
      const updated = await prisma.fileWithdrawal.update({
        where: { id },
        data: {
          status: 'RETURNED',
          actualReturnDate: new Date(),
          conditionOnReturn: body.conditionOnReturn,
          returnedToId: session.user.id,
        }
      })
      return NextResponse.json(updated)
    }

    const body = await req.json()
    const updated = await prisma.fileWithdrawal.update({ where: { id }, data: body })
    return NextResponse.json(updated)
  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}
