"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

interface Document {
  id: string
  title: string
  fileUrl: string
  createdAt: Date
  documentType: {
    name: string
  }
}

interface StudentDocumentsClientProps {
  documents: Document[]
}

export function StudentDocumentsClient({ documents }: StudentDocumentsClientProps) {
  const handleDownload = (fileUrl: string) => {
    const filePath = fileUrl.replace('/private/uploads/', '')
    window.open(`/api/files/${filePath}`, '_blank')
  }

  if (documents.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        Aucun document disponible
      </div>
    )
  }

  return (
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
        {documents.map((doc) => (
          <TableRow key={doc.id}>
            <TableCell className="font-medium">{doc.title}</TableCell>
            <TableCell>
              <Badge variant="outline">{doc.documentType.name}</Badge>
            </TableCell>
            <TableCell>
              {new Date(doc.createdAt).toLocaleDateString('fr-FR')}
            </TableCell>
            <TableCell>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleDownload(doc.fileUrl)}
              >
                <Download className="mr-2 h-4 w-4" />
                Télécharger
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
