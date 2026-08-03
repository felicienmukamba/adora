import { getServerSession } from "next-auth/next"
import { authOptions, getSession } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { DataTable } from "@/components/ui/data-table"
import { columns } from "@/components/students/columns"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { PlusCircle } from "lucide-react"

export default async function StudentsPage() {
  const session = await getSession()

  // Dans un vrai cas, on vérifierait les permissions, etc.
  const students = await prisma.student.findMany({
    orderBy: { lastName: 'asc' },
    select: {
      id: true,
      registrationNumber: true,
      firstName: true,
      lastName: true,
      gender: true,
      status: true,
    }
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">Registre des Élèves</h2>
          <p className="text-sm text-gray-500 mt-1">Gérez la liste complète des élèves du Collège Adora.</p>
        </div>
        
        <Link href="/dashboard/students/new">
          <Button className="bg-blue-700 hover:bg-blue-800">
            <PlusCircle className="mr-2 h-4 w-4" />
            Nouvel élève
          </Button>
        </Link>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
        <DataTable 
          columns={columns} 
          data={students} 
          searchKey="lastName" 
          searchPlaceholder="Rechercher par nom..." 
        />
      </div>
    </div>
  )
}
