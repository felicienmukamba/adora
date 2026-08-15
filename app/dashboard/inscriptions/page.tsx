"use client"

import { getSession } from "@/lib/auth"
import { DashboardShell } from "@/components/dashboard-shell"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle } from "lucide-react"
import { EnrollmentsClient } from "@/components/enrollments-client"

export default async function EnrollmentsPage() {
  const session = await getSession()
  const user = session?.user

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
      <EnrollmentsClient />
    </DashboardShell>
  )
}
