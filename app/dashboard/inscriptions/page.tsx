import { getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { DashboardShell } from "@/components/dashboard-shell"
import { DataTable } from "@/components/ui/data-table"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle } from "lucide-react"

export default async function EnrollmentsPage() {
  const session = await getSession()
  const user = session?.user

  try {
    const enrollments = await prisma.enrollment.findMany({
      include: {
        student: true,
        schoolClass: true,
        academicYear: true,
      },
      orderBy: { enrollmentDate: 'desc' }
    })

    const data = enrollments.map((e) => ({
      id: e.id,
      enrollmentNumber: e.enrollmentNumber,
      studentName: `${e.student.lastName} ${e.student.firstName}`,
      className: e.schoolClass.name,
      academicYear: e.academicYear.name,
      enrollmentType: e.enrollmentType,
      status: e.status,
    }))

    return (
      <DashboardShell
        user={user}
        title="Registre des inscriptions"
        description="Consultez et gérez les inscriptions scolaires."
        actions={
          <Link href="/dashboard/inscriptions/new">
            <Button className="bg-blue-700 hover:bg-blue-800">
              <PlusCircle className="mr-2 h-4 w-4" /> Nouvelle inscription
            </Button>
          </Link>
        }
      >
        <DataTable
          columns={[]}
          data={data}
          searchKey=""
          searchPlaceholder="Rechercher par nom d'élève..."
        />
      </DashboardShell>
    )
  } catch (error) {
    console.error("Error fetching enrollments:", error)
    return (
      <DashboardShell
        user={user}
        title="Registre des inscriptions"
        description="Consultez et gérez les inscriptions scolaires."
      >
        <div className="text-center py-12 text-red-600">
          Erreur lors du chargement des inscriptions. Veuillez réessayer.
        </div>
      </DashboardShell>
    )
  }
}
