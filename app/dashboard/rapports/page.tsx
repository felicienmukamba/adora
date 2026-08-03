import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { DashboardShell } from "@/components/dashboard-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, GraduationCap, FileText, Archive, AlertTriangle, BookOpen } from "lucide-react"

export default async function RapportsPage() {
  const session = await getServerSession(authOptions)
  const user = session?.user

  const currentYear = await prisma.academicYear.findFirst({ where: { isCurrent: true } })

  const [
    totalStudents,
    activeStudents,
    maleCount,
    femaleCount,
    totalEnrollments,
    totalClasses,
    publishedBulletins,
    archivedDocs,
    withdrawnCount,
    overdueCount,
  ] = await Promise.all([
    prisma.student.count(),
    prisma.student.count({ where: { status: 'ACTIVE' } }),
    prisma.student.count({ where: { gender: 'M', status: 'ACTIVE' } }),
    prisma.student.count({ where: { gender: 'F', status: 'ACTIVE' } }),
    currentYear ? prisma.enrollment.count({ where: { academicYearId: currentYear.id } }) : Promise.resolve(0),
    currentYear ? prisma.schoolClass.count({ where: { academicYearId: currentYear.id } }) : Promise.resolve(0),
    prisma.reportCard.count({ where: { status: 'PUBLISHED' } }),
    prisma.schoolDocument.count(),
    prisma.fileWithdrawal.count({ where: { status: 'WITHDRAWN' } }),
    prisma.fileWithdrawal.count({ where: { status: 'OVERDUE' } }),
  ])

  // Inscriptions par classe
  let enrollmentsByClass: Array<{ name: string; count: number }> = []
  if (currentYear) {
    const grouped = await prisma.enrollment.groupBy({
      by: ['classId'],
      where: { academicYearId: currentYear.id },
      _count: { id: true },
    })
    const classIds = grouped.map(g => g.classId)
    const classes = await prisma.schoolClass.findMany({
      where: { id: { in: classIds } },
      select: { id: true, name: true }
    })
    enrollmentsByClass = grouped.map(g => ({
      name: classes.find(c => c.id === g.classId)?.name || 'Inconnue',
      count: g._count.id,
    }))
  }

  const stats = [
    { label: "Total élèves", value: totalStudents, icon: Users, color: "bg-blue-50 text-blue-700" },
    { label: "Élèves actifs", value: activeStudents, icon: Users, color: "bg-green-50 text-green-700" },
    { label: "Garçons", value: maleCount, icon: Users, color: "bg-sky-50 text-sky-700" },
    { label: "Filles", value: femaleCount, icon: Users, color: "bg-pink-50 text-pink-700" },
    { label: `Inscriptions ${currentYear?.name || ''}`, value: totalEnrollments, icon: GraduationCap, color: "bg-indigo-50 text-indigo-700" },
    { label: "Classes", value: totalClasses, icon: BookOpen, color: "bg-violet-50 text-violet-700" },
    { label: "Bulletins publiés", value: publishedBulletins, icon: FileText, color: "bg-emerald-50 text-emerald-700" },
    { label: "Documents archivés", value: archivedDocs, icon: Archive, color: "bg-amber-50 text-amber-700" },
    { label: "Dossiers retirés", value: withdrawnCount, icon: FileText, color: "bg-orange-50 text-orange-700" },
    { label: "Dossiers en retard", value: overdueCount, icon: AlertTriangle, color: "bg-red-50 text-red-700" },
  ]

  return (
    <DashboardShell user={user} title="Rapports et statistiques" description="Vue d'ensemble des indicateurs clés du Collège Adora.">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {stats.map(stat => {
          const Icon = stat.icon
          return (
            <Card key={stat.label}>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${stat.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-gray-500">{stat.label}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {enrollmentsByClass.length > 0 && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Inscriptions par classe</CardTitle>
            <CardDescription>Répartition des effectifs pour {currentYear?.name}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {enrollmentsByClass.map(item => (
                <div key={item.name} className="flex items-center justify-between">
                  <span className="text-sm font-medium">{item.name}</span>
                  <div className="flex items-center gap-3">
                    <div className="w-48 bg-gray-100 rounded-full h-2.5">
                      <div
                        className="bg-blue-700 h-2.5 rounded-full"
                        style={{ width: `${Math.min((item.count / (totalEnrollments || 1)) * 100 * 3, 100)}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold w-8 text-right">{item.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </DashboardShell>
  )
}
