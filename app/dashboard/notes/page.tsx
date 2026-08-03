"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

type ClassSubjectOption = {
  id: string; className: string; subjectName: string; maximumScore: number
}
type PeriodOption = { id: string; name: string; isOpen: boolean }
type StudentOption = { id: string; name: string; registrationNumber: string }

export default function NotesPage() {
  const { data: session } = useSession()
  const [classSubjects, setClassSubjects] = useState<ClassSubjectOption[]>([])
  const [periods, setPeriods] = useState<PeriodOption[]>([])
  const [students, setStudents] = useState<StudentOption[]>([])
  const [selectedCS, setSelectedCS] = useState("")
  const [selectedPeriod, setSelectedPeriod] = useState("")
  const [grades, setGrades] = useState<Record<string, { score: string; comment: string }>>({})
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/class-subjects').then(r => r.json()).then(data => {
      if (Array.isArray(data)) {
        setClassSubjects(data.map((cs: any) => ({
          id: cs.id,
          className: cs.schoolClass?.name || '',
          subjectName: cs.subject?.name || '',
          maximumScore: cs.maximumScore,
        })))
      }
    })
    fetch('/api/evaluation-periods').then(r => r.json()).then(data => {
      if (Array.isArray(data)) {
        setPeriods(data.map((p: any) => ({ id: p.id, name: p.name, isOpen: p.isOpen })))
      }
    })
  }, [])

  useEffect(() => {
    if (selectedCS) {
      const cs = classSubjects.find(c => c.id === selectedCS)
      if (cs) {
        fetch(`/api/class-subjects/${selectedCS}/students`).then(r => r.json()).then(data => {
          if (Array.isArray(data)) {
            setStudents(data)
            const initial: Record<string, { score: string; comment: string }> = {}
            data.forEach((s: any) => { initial[s.id] = { score: '', comment: '' } })
            setGrades(initial)
          }
        })
      }
    }
  }, [selectedCS, classSubjects])

  const handleSubmit = async () => {
    if (!selectedCS || !selectedPeriod) { setMessage("Veuillez sélectionner un cours et une période."); return }
    setIsLoading(true); setMessage(null)
    const cs = classSubjects.find(c => c.id === selectedCS)

    try {
      for (const [studentId, grade] of Object.entries(grades)) {
        if (grade.score === '') continue
        const score = parseFloat(grade.score)
        if (isNaN(score) || score < 0 || score > (cs?.maximumScore || 20)) {
          setMessage(`Note invalide pour un élève (0 à ${cs?.maximumScore || 20}).`)
          setIsLoading(false); return
        }
        await fetch('/api/grades', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            studentId, classSubjectId: selectedCS, periodId: selectedPeriod,
            score, maximumScore: cs?.maximumScore || 20,
            evaluationType: 'EXAM', comment: grade.comment,
          })
        })
      }
      setMessage("Notes enregistrées avec succès !")
    } catch { setMessage("Erreur lors de l'enregistrement.") }
    finally { setIsLoading(false) }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">Saisie des notes</h2>
        <p className="text-sm text-gray-500 mt-1">Saisissez les notes des élèves pour un cours et une période donnés.</p>
      </div>

      {message && (
        <div className={`p-3 rounded-md text-sm ${message.includes('succès') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Cours *</label>
          <select value={selectedCS} onChange={e => setSelectedCS(e.target.value)}
            className="w-full rounded-md border border-gray-300 p-2 bg-white">
            <option value="">-- Sélectionner un cours --</option>
            {classSubjects.map(cs => (
              <option key={cs.id} value={cs.id}>{cs.className} — {cs.subjectName}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Période *</label>
          <select value={selectedPeriod} onChange={e => setSelectedPeriod(e.target.value)}
            className="w-full rounded-md border border-gray-300 p-2 bg-white">
            <option value="">-- Sélectionner une période --</option>
            {periods.map(p => (
              <option key={p.id} value={p.id} disabled={!p.isOpen}>
                {p.name} {!p.isOpen ? '(Fermée)' : ''}
              </option>
            ))}
          </select>
        </div>
      </div>

      {students.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Notes des élèves</CardTitle>
            <CardDescription>Max: {classSubjects.find(c => c.id === selectedCS)?.maximumScore || 20}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b">
                  <th className="text-left py-2 px-3">Matricule</th>
                  <th className="text-left py-2 px-3">Nom</th>
                  <th className="text-left py-2 px-3">Note</th>
                  <th className="text-left py-2 px-3">Appréciation</th>
                </tr></thead>
                <tbody>
                  {students.map(s => (
                    <tr key={s.id} className="border-b hover:bg-gray-50">
                      <td className="py-2 px-3 font-mono text-xs">{s.registrationNumber}</td>
                      <td className="py-2 px-3">{s.name}</td>
                      <td className="py-2 px-3">
                        <input type="number" min="0"
                          max={classSubjects.find(c => c.id === selectedCS)?.maximumScore || 20}
                          step="0.5"
                          value={grades[s.id]?.score || ''}
                          onChange={e => setGrades(prev => ({ ...prev, [s.id]: { ...prev[s.id], score: e.target.value } }))}
                          className="w-20 rounded border p-1 text-center" />
                      </td>
                      <td className="py-2 px-3">
                        <input type="text"
                          value={grades[s.id]?.comment || ''}
                          onChange={e => setGrades(prev => ({ ...prev, [s.id]: { ...prev[s.id], comment: e.target.value } }))}
                          className="w-full rounded border p-1" placeholder="Facultatif" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex justify-end mt-4">
              <Button onClick={handleSubmit} disabled={isLoading} className="bg-blue-700 hover:bg-blue-800">
                {isLoading ? "Enregistrement..." : "Enregistrer les notes"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
