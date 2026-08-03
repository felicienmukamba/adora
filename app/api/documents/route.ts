import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { writeFile, mkdir } from "fs/promises"
import path from "path"

const ALLOWED_TYPES = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png']
const MAX_SIZE = 5 * 1024 * 1024 // 5 MB

export async function GET(req: Request) {
  try {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 })

    const { searchParams } = new URL(req.url)
    const studentId = searchParams.get('studentId')
    const academicYearId = searchParams.get('academicYearId')
    const documentTypeId = searchParams.get('documentTypeId')

    const docs = await prisma.schoolDocument.findMany({
      where: {
        ...(studentId ? { studentId } : {}),
        ...(academicYearId ? { academicYearId } : {}),
        ...(documentTypeId ? { documentTypeId } : {}),
      },
      include: {
        student: true,
        documentType: true,
        uploadedBy: { select: { firstName: true, lastName: true } },
      },
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(docs)
  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: "Non autorisé" }, { status: 401 })

    const formData = await req.formData()
    const file = formData.get('file') as File
    const studentId = formData.get('studentId') as string
    const documentTypeCode = formData.get('documentTypeId') as string
    const title = formData.get('title') as string
    const description = formData.get('description') as string
    const academicYearId = formData.get('academicYearId') as string

    console.log("Document upload request:", { studentId, documentTypeCode, title, fileName: file?.name })

    if (!file || !studentId || !documentTypeCode || !title) {
      console.error("Missing required fields:", { hasFile: !!file, hasStudentId: !!studentId, hasDocumentTypeCode: !!documentTypeCode, hasTitle: !!title })
      return NextResponse.json({ error: "Champs obligatoires manquants" }, { status: 400 })
    }

    // Trouver le documentType par son code
    const documentType = await prisma.documentType.findUnique({
      where: { code: documentTypeCode }
    })

    if (!documentType) {
      console.error("Document type not found:", documentTypeCode)
      return NextResponse.json({ error: "Type de document non trouvé" }, { status: 400 })
    }

    console.log("Found document type:", documentType.id, documentType.name)

    // Vérification du type MIME
    if (!ALLOWED_TYPES.includes(file.type)) {
      console.error("Invalid file type:", file.type)
      return NextResponse.json(
        { error: "Format de fichier non autorisé. Formats acceptés : PDF, JPG, JPEG, PNG" },
        { status: 400 }
      )
    }

    // Vérification de la taille
    if (file.size > MAX_SIZE) {
      console.error("File too large:", file.size)
      return NextResponse.json(
        { error: "Le fichier est trop volumineux (max 5 Mo)" },
        { status: 400 }
      )
    }

    // RG13: Stocker dans un espace sécurisé
    const uploadDir = path.join(process.cwd(), 'private', 'uploads', studentId)
    console.log("Creating upload directory:", uploadDir)
    await mkdir(uploadDir, { recursive: true })

    const ext = file.name.split('.').pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${ext}`
    const filePath = path.join(uploadDir, fileName)

    console.log("Saving file to:", filePath)
    const bytes = await file.arrayBuffer()
    await writeFile(filePath, Buffer.from(bytes))

    console.log("Creating document record in database")
    const doc = await prisma.schoolDocument.create({
      data: {
        studentId,
        documentTypeId: documentType.id,
        title,
        description,
        academicYearId: academicYearId || undefined,
        fileName: file.name,
        fileUrl: `/private/uploads/${studentId}/${fileName}`,
        mimeType: file.type,
        fileSize: file.size,
        uploadedById: session.user.id,
      }
    })

    console.log("Document created successfully:", doc.id)
    return NextResponse.json(doc, { status: 201 })
  } catch (error: any) {
    console.error("Erreur upload document:", error)
    console.error("Error details:", error.message, error.stack)
    return NextResponse.json({ error: "Erreur lors de l'envoi du document", details: error.message }, { status: 500 })
  }
}
