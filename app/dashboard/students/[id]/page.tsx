import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Upload, FileText, Download, Calendar, User, Phone, Mail, MapPin, Key } from "lucide-react"
import Link from "next/link"
import { StudentDocuments } from "@/components/student-documents"
import { CreateStudentAccount } from "@/components/create-student-account"

export default async function StudentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getSession()
  const user = session?.user
  const { id } = await params

  const student = await prisma.student.findUnique({
    where: { id },
    include: {
      enrollments: {
        include: {
          schoolClass: true,
          academicYear: true,
        },
        orderBy: { enrollmentDate: 'desc' },
      },
      schoolDocuments: {
        include: {
          documentType: true,
        },
        orderBy: { createdAt: 'desc' },
      },
      createdBy: {
        select: {
          firstName: true,
          lastName: true,
        },
      },
    },
  })

  if (!student) {
    return (
      <DashboardShell user={user} title="Élève introuvable" description="Détail de l'élève">
        <div className="text-center py-12">
          <p className="text-gray-500">Cet élève n'existe pas.</p>
          <Link href="/dashboard/students">
            <Button className="mt-4">Retour à la liste</Button>
          </Link>
        </div>
      </DashboardShell>
    )
  }

  const currentEnrollment = student.enrollments[0]

  return (
    <DashboardShell user={user} title={`Détail élève - ${student.firstName} ${student.lastName}`} description="Informations personnelles et documents de l'élève">
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/students">
            <Button variant="outline" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{student.firstName} {student.lastName}</h1>
            <p className="text-gray-500">Matricule: {student.registrationNumber}</p>
          </div>
          <Badge variant={student.status === 'ACTIVE' ? 'default' : 'secondary'}>
            {student.status === 'ACTIVE' ? 'Actif' : 'Inactif'}
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-4 w-4" />
                Informations personnelles
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-500">Nom:</span>
                <span className="font-medium">{student.lastName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Prénom:</span>
                <span className="font-medium">{student.firstName}</span>
              </div>
              {student.middleName && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Post-nom:</span>
                  <span className="font-medium">{student.middleName}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-500">Sexe:</span>
                <span className="font-medium">{student.gender === 'M' ? 'Masculin' : 'Féminin'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Date de naissance:</span>
                <span className="font-medium">{new Date(student.birthDate).toLocaleDateString('fr-FR')}</span>
              </div>
              {student.birthPlace && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Lieu de naissance:</span>
                  <span className="font-medium">{student.birthPlace}</span>
                </div>
              )}
              {student.nationality && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Nationalité:</span>
                  <span className="font-medium">{student.nationality}</span>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Contact
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {student.phone && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Téléphone:</span>
                  <span className="font-medium">{student.phone}</span>
                </div>
              )}
              {student.address && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Adresse:</span>
                  <span className="font-medium">{student.address}</span>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Inscription actuelle
              </CardTitle>
            </CardHeader>
            <CardContent>
              {currentEnrollment ? (
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Classe:</span>
                    <span className="font-medium">{currentEnrollment.schoolClass.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Année scolaire:</span>
                    <span className="font-medium">{currentEnrollment.academicYear.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Type:</span>
                    <span className="font-medium">{currentEnrollment.enrollmentType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Date:</span>
                    <span className="font-medium">{new Date(currentEnrollment.enrollmentDate).toLocaleDateString('fr-FR')}</span>
                  </div>
                </div>
              ) : (
                <p className="text-gray-500">Aucune inscription en cours</p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <CreateStudentAccount 
            studentId={student.id}
            hasAccount={student.hasAccount}
            accountActive={student.accountActive}
            username={student.username || undefined}
          />
          <StudentDocuments studentId={student.id} documents={student.schoolDocuments} />
        </div>
      </div>
    </DashboardShell>
  )
}
