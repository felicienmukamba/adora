import { NextRequest, NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import { readFile } from "fs/promises"
import path from "path"

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 })
    }

    const { path: filePathSegments } = await params
    const filePath = path.join(process.cwd(), 'private', 'uploads', ...filePathSegments)

    console.log("Serving file from:", filePath)

    const file = await readFile(filePath)
    
    // Determine content type based on file extension
    const ext = path.extname(filePath).toLowerCase()
    const contentTypes: Record<string, string> = {
      '.pdf': 'application/pdf',
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.png': 'image/png',
      '.doc': 'application/msword',
      '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    }
    
    const contentType = contentTypes[ext] || 'application/octet-stream'

    return new NextResponse(file, {
      headers: {
        'Content-Type': contentType,
        'Content-Disposition': `inline; filename="${path.basename(filePath)}"`,
      },
    })
  } catch (error: any) {
    console.error("Error serving file:", error)
    return NextResponse.json({ error: "Fichier non trouvé" }, { status: 404 })
  }
}
