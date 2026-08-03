import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function GET(req: Request) {
  try {
    // Temporarily disable session check for debugging
    const session = await getSession()
    console.log("Session in students API:", session)

    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')

    if (id) {
      const student = await prisma.student.findUnique({
        where: { id }
      })
      if (!student) {
        return NextResponse.json({ error: "Élève introuvable" }, { status: 404 })
      }
      return NextResponse.json(student)
    }

    const students = await prisma.student.findMany({
      orderBy: { lastName: 'asc' }
    })
    console.log("Students found:", students.length)
    return NextResponse.json(students)
  } catch (error) {
    console.error("Erreur GET students:", error)
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSession()
    
    if (!session) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 })
    }

    const body = await req.json()
    const { 
      firstName, lastName, middleName, gender, birthDate, birthPlace, 
      nationality, address, phone, fatherName, motherName, 
      guardianName, guardianPhone, previousSchool, medicalNotes 
    } = body

    // Génération du matricule (simple: MAT-YYYY-XXXX)
    const year = new Date().getFullYear()
    const count = await prisma.student.count()
    const registrationNumber = `MAT-${year}-${String(count + 1).padStart(4, '0')}`

    const student = await prisma.student.create({
      data: {
        registrationNumber,
        firstName,
        lastName,
        middleName,
        gender,
        birthDate: new Date(birthDate),
        birthPlace,
        nationality,
        address,
        phone,
        fatherName,
        motherName,
        guardianName,
        guardianPhone,
        previousSchool,
        medicalNotes,
        createdById: session.user.id
      }
    })

    return NextResponse.json(student, { status: 201 })
  } catch (error: any) {
    console.error("Erreur création élève:", error)
    return NextResponse.json(
      { error: "Erreur lors de l'enregistrement de l'élève" },
      { status: 500 }
    )
  }
}

export async function PUT(req: Request) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')
    if (!id) {
      return NextResponse.json({ error: "ID requis" }, { status: 400 })
    }

    const body = await req.json()
    
    const student = await prisma.student.update({
      where: { id },
      data: {
        ...body,
        birthDate: body.birthDate ? new Date(body.birthDate) : undefined,
      }
    })
    
    return NextResponse.json(student)
  } catch (error: any) {
    console.error("Erreur modification élève:", error)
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
    if (!id) {
      return NextResponse.json({ error: "ID requis" }, { status: 400 })
    }

    // Suppression logique selon les règles de gestion (RG09)
    const student = await prisma.student.update({
      where: { id },
      data: { status: 'INACTIVE' }
    })
    
    return NextResponse.json(student)
  } catch (error: any) {
    console.error("Erreur suppression logique élève:", error)
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}
