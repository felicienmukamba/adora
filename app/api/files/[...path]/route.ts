import { NextRequest, NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'
import { getStudentSession } from '@/lib/student-auth'
import prisma from '@/lib/prisma'
import path from 'path'
import fs from 'fs'

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const resolvedParams = await params
  const filePath = resolvedParams.path.join('/')
  const fullPath = path.join(process.cwd(), 'private', 'uploads', filePath)

  // Check if file exists
  if (!fs.existsSync(fullPath)) {
    return NextResponse.json({ error: 'File not found' }, { status: 404 })
  }

  // Check admin authentication
  const token = await getToken({ 
    req, 
    secret: process.env.NEXTAUTH_SECRET 
  })

  if (token) {
    // Admin user - allow access
    const fileBuffer = fs.readFileSync(fullPath)
    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `inline; filename="${path.basename(filePath)}"`,
      },
    })
  }

  // Check student authentication
  const studentSession = await getStudentSession()
  
  if (studentSession) {
    // Student - verify the document belongs to them
    const student = await prisma.student.findUnique({
      where: { id: studentSession.studentId },
      include: { schoolDocuments: true }
    })

    if (!student) {
      return NextResponse.json({ error: 'Student not found' }, { status: 401 })
    }

    // Check if this file belongs to the student
    const hasAccess = student.schoolDocuments.some(doc => 
      doc.fileUrl.includes(filePath) || doc.fileName === path.basename(filePath)
    )

    if (hasAccess) {
      const fileBuffer = fs.readFileSync(fullPath)
      return new NextResponse(fileBuffer, {
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `inline; filename="${path.basename(filePath)}"`,
        },
      })
    }

    return NextResponse.json({ error: 'Access denied' }, { status: 403 })
  }

  // No authentication
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
}
