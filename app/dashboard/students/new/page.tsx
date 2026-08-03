import { StudentForm } from "@/components/students/student-form"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

export default function NewStudentPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <Link href="/dashboard/students" className="text-gray-500 hover:text-gray-700">
          <ChevronLeft className="h-5 w-5" />
        </Link>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">Ajouter un élève</h2>
          <p className="text-sm text-gray-500 mt-1">Remplissez le formulaire ci-dessous pour inscrire un nouvel élève.</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <StudentForm />
      </div>
    </div>
  )
}
