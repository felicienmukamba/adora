import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function GET() {
  try {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 })

    const documentTypes = await prisma.documentType.findMany({
      orderBy: { name: 'asc' }
    })
    
    return NextResponse.json(documentTypes)
  } catch (error) {
    console.error("Error fetching document types:", error)
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}
