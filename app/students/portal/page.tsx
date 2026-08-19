import { redirect } from "next/navigation"
import { getStudentSession } from "@/lib/student-auth"
import prisma from "@/lib/prisma"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { FileText, Download, GraduationCap, Calendar, User, LogOut } from "lucide-react"
import Link from "next/link"

export default async function StudentPortalPage() {
  const session = await getStudentSession()

  if (!session) {
    redirect('/students/login')
  }

  const student = await prisma.student.findUnique({
    where: { id: session.studentId },
    include: {
      enrollments: {
        include: {
          schoolClass: true,
          academicYear: true,
        },
        orderBy: { enrollmentDate: 'desc' },
        take: 1,
      },
      schoolDocuments: {
        include: {
          documentType: true,
        },
        orderBy: { createdAt: 'desc' },
      },
    },
  })

  if (!student) {
    redirect('/students/login')
  }

  const currentEnrollment = student.enrollments[0]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-8 w-8 text-blue-600" />
              <span className="font-bold text-xl">Collège Adora</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                {student.firstName} {student.lastName}
              </span>
              <Link href="/students/login">
                <Button variant="outline" size="sm">
                  <LogOut className="mr-2 h-4 w-4" />
                  Déconnexion
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Bienvenue, {student.firstName} !</h1>
          <p className="text-gray-600 mt-2">Espace personnel - Collège Adora</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Informations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div>
                <p className="text-sm text-gray-600">Matricule</p>
                <p className="font-medium">{student.registrationNumber}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Classe actuelle</p>
                <p className="font-medium">
                  {currentEnrollment?.schoolClass.name || 'Non inscrit'}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Année scolaire</p>
                <p className="font-medium">
                  {currentEnrollment?.academicYear.name || '-'}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Inscription
              </CardTitle>
            </CardHeader>
            <CardContent>
              {currentEnrollment ? (
                <div className="space-y-2">
                  <div>
                    <p className="text-sm text-gray-600">Date d'inscription</p>
                    <p className="font-medium">
                      {new Date(currentEnrollment.enrollmentDate).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Statut</p>
                    <Badge variant={currentEnrollment.status === 'ACTIVE' ? 'default' : 'secondary'}>
                      {currentEnrollment.status}
                    </Badge>
                  </div>
                </div>
              ) : (
                <p className="text-gray-500">Aucune inscription en cours</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Documents
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-600">{student.schoolDocuments.length}</p>
                <p className="text-sm text-gray-600">Documents disponibles</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Mes documents</CardTitle>
            <CardDescription>Accédez à vos bulletins, certificats et autres documents scolaires</CardDescription>
          </CardHeader>
          <CardContent>
            {student.schoolDocuments.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                Aucun document disponible
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Document</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {student.schoolDocuments.map((doc) => (
                    <TableRow key={doc.id}>
                      <TableCell className="font-medium">{doc.title}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{doc.documentType.name}</Badge>
                      </TableCell>
                      <TableCell>
                        {new Date(doc.createdAt).toLocaleDateString('fr-FR')}
                      </TableCell>
                      <TableCell>
                        <a
                          href={doc.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button variant="outline" size="sm">
                            <Download className="mr-2 h-4 w-4" />
                            Télécharger
                          </Button>
                        </a>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
