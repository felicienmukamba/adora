export type UserRole = 'ADMIN' | 'SECRETARY' | 'TEACHER' | 'DIRECTOR'

export interface User {
  id: string
  name: string
  email: string
  password: string
  role: UserRole
}

export interface Student {
  id: string
  matricule: string
  fullName: string
  dateOfBirth: string
  gender: 'M' | 'F'
  className: string
  status: 'Actif' | 'Transféré' | 'Sortant' | 'En attente'
  contact: string
}

export interface Enrollment {
  id: string
  studentId: string
  academicYear: string
  enrollmentDate: string
  status: 'En cours' | 'Validée' | 'Rejetée' | 'Transférée'
  className: string
}

export interface Bulletin {
  id: string
  studentId: string
  academicYear: string
  period: '1ère période' | '2e période' | '3e période' | 'Annuel'
  subjects: string
  average: number
  status: 'En attente' | 'Validé' | 'Publié' | 'Archivé'
}

export interface DocumentItem {
  id: string
  title: string
  type: string
  category: string
  studentId: string
  uploadedBy: string
  uploadDate: string
  status: 'Actif' | 'Archivé' | 'En attente'
  description: string
  fileUrl: string
}

export interface WithdrawalRecord {
  id: string
  studentId: string
  documentId: string
  borrowedBy: string
  borrowDate: string
  returnDate: string
  status: 'Prêté' | 'Retourné' | 'En retard'
  remarks: string
}

export interface ArchiveItem {
  id: string
  documentId: string
  archiveDate: string
  location: string
  description: string
}

export interface AuditLog {
  id: string
  userId: string
  action: string
  entityType: string
  entityId: string
  createdAt: string
}
