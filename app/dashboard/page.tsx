import { getSession } from "@/lib/auth"
import { DashboardShell } from '@/components/dashboard-shell'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import prisma from '@/lib/prisma'

export default async function DashboardHomePage() {
  const session = await getSession()
  const user = session?.user

  const [students, enrollments, documents] = await Promise.all([
    prisma.student.findMany({ where: { status: 'ACTIVE' } }),
    prisma.enrollment.findMany({ 
      include: { academicYear: true },
      where: { academicYear: { name: { contains: '2025' } } }
    }),
    prisma.schoolDocument.findMany(),
  ])

  const activeStudents = students.length
  const currentEnrollments = enrollments.length
  const archivedDocuments = documents.length
  const overdueWithdrawals = 0 // Placeholder since withdrawalRequest doesn't exist yet

  return (
    <DashboardShell user={user} title="Vue d'ensemble" description="Suivi global de la scolarité, des archives et des activités du Collège Adora." actions={<><a className="inline-flex items-center rounded-md border px-3 py-2 text-sm" href="/dashboard/documents">Archiver</a><a className="inline-flex items-center rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground" href="/dashboard/eleves">Nouvel élève</a></>}>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Élèves actifs', value: activeStudents, note: '+38 cette année' },
          { label: 'Inscriptions 2025–2026', value: currentEnrollments, note: '97% des élèves' },
          { label: 'Documents archivés', value: archivedDocuments, note: '+126 ce mois' },
          { label: 'Dossiers en retard', value: overdueWithdrawals, note: 'Action requise', alert: true },
        ].map((stat) => (
          <Card key={stat.label} className={stat.alert ? 'border-destructive/30' : ''}>
            <CardHeader className="pb-2"><CardDescription>{stat.label}</CardDescription><CardTitle className="font-serif text-3xl">{stat.value}</CardTitle></CardHeader>
            <CardContent><p className={`text-xs ${stat.alert ? 'font-medium text-destructive' : 'text-muted-foreground'}`}>{stat.note}</p></CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_1fr]">
        <Card>
          <CardHeader><CardTitle>Évolution des inscriptions</CardTitle><CardDescription>Progression sur les six dernières années</CardDescription></CardHeader>
          <CardContent>
            <div className="flex h-56 items-end gap-3 border-b border-border pt-8">
              {[64, 69, 72, 77, 86, 95].map((height, index) => <div className="flex h-full flex-1 flex-col justify-end gap-2" key={height}><div className="rounded-t-md bg-primary/15 p-1" style={{ height: `${height}%` }} /><span className="text-center text-[11px] text-muted-foreground">{2020 + index}</span></div>)}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Rapports clés</CardTitle><CardDescription>État de validation et d’archivage</CardDescription></CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="rounded-lg border p-4"><p className="text-sm text-muted-foreground">Taux de validation des bulletins</p><div className="mt-2 flex items-center gap-3"><Progress value={82} /><span className="text-sm font-semibold">82%</span></div></div>
            <div className="rounded-lg border p-4"><p className="text-sm text-muted-foreground">Archivage des documents</p><div className="mt-2 flex items-center gap-3"><Progress value={74} /><span className="text-sm font-semibold">74%</span></div></div>
          </CardContent>
        </Card>
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_1fr]">
        <Card>
          <CardHeader><CardTitle>Derniers documents archivés</CardTitle><CardDescription>Documents récemment ajoutés au centre d'archives</CardDescription></CardHeader>
          <CardContent className="overflow-x-auto">
            <Table><TableHeader><TableRow><TableHead>Document</TableHead><TableHead>Élève</TableHead><TableHead>Statut</TableHead></TableRow></TableHeader><TableBody>{documents.slice(0, 3).map((document) => {
              const student = students.find((item) => item.id === document.studentId)
              return <TableRow key={document.id}><TableCell>{document.title}</TableCell><TableCell>{student ? `${student.firstName} ${student.lastName}` : 'N/A'}</TableCell><TableCell><Badge variant="secondary">Archivé</Badge></TableCell></TableRow>
            })}</TableBody></Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Activités récentes</CardTitle><CardDescription>Événements utiles à surveiller</CardDescription></CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm text-muted-foreground">
            <div className="rounded-lg border p-3">4 bulletins attendent une validation.</div>
            <div className="rounded-lg border p-3">2 dossiers dépassent leur date de retour.</div>
            <div className="rounded-lg border p-3">1 nouvelle archive a été classée aujourd’hui.</div>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  )
}
