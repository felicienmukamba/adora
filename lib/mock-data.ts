import type { ArchiveItem, AuditLog, Bulletin, DocumentItem, Enrollment, Student, User, WithdrawalRecord } from './types'

export const users: User[] = [
  { id: 'u1', name: 'Jean Mukendi', email: 'jean@adora.edu', password: 'password123', role: 'ADMIN' },
  { id: 'u2', name: 'Claire Mbuyi', email: 'claire@adora.edu', password: 'password123', role: 'SECRETARY' },
  { id: 'u3', name: 'Patrick Lunda', email: 'patrick@adora.edu', password: 'password123', role: 'TEACHER' },
  { id: 'u4', name: 'Mireille Nzinga', email: 'mireille@adora.edu', password: 'password123', role: 'DIRECTOR' },
]

export const students: Student[] = [
  { id: 's1', matricule: 'ADO-2026-041', fullName: 'Mwamba Grâce', dateOfBirth: '2012-05-10', gender: 'F', className: '4e A', status: 'Actif', contact: '+243 812 345 678' },
  { id: 's2', matricule: 'ADO-2026-038', fullName: 'Kanku Jonathan', dateOfBirth: '2011-09-22', gender: 'M', className: '3e B', status: 'Actif', contact: '+243 817 654 321' },
  { id: 's3', matricule: 'ADO-2026-026', fullName: 'Ilunga Sarah', dateOfBirth: '2013-02-14', gender: 'F', className: '5e A', status: 'Actif', contact: '+243 823 789 456' },
  { id: 's4', matricule: 'ADO-2026-019', fullName: 'Kabeya David', dateOfBirth: '2010-11-05', gender: 'M', className: '2e C', status: 'Transféré', contact: '+243 816 221 334' },
  { id: 's5', matricule: 'ADO-2026-012', fullName: 'Tshibangu Esther', dateOfBirth: '2014-07-01', gender: 'F', className: '6e B', status: 'Actif', contact: '+243 819 999 111' },
]

export const enrollments: Enrollment[] = [
  { id: 'e1', studentId: 's1', academicYear: '2025-2026', enrollmentDate: '2025-09-01', status: 'Validée', className: '4e A' },
  { id: 'e2', studentId: 's2', academicYear: '2025-2026', enrollmentDate: '2025-09-03', status: 'En cours', className: '3e B' },
  { id: 'e3', studentId: 's3', academicYear: '2025-2026', enrollmentDate: '2025-09-05', status: 'Validée', className: '5e A' },
  { id: 'e4', studentId: 's4', academicYear: '2024-2025', enrollmentDate: '2024-09-02', status: 'Transférée', className: '2e C' },
  { id: 'e5', studentId: 's5', academicYear: '2025-2026', enrollmentDate: '2025-09-10', status: 'Validée', className: '6e B' },
]

export const bulletins: Bulletin[] = [
  { id: 'b1', studentId: 's1', academicYear: '2025-2026', period: '2e période', subjects: 'Maths, Physique, Français', average: 82, status: 'Validé' },
  { id: 'b2', studentId: 's2', academicYear: '2025-2026', period: '1ère période', subjects: 'Anglais, Histoire, SVT', average: 76, status: 'Publié' },
  { id: 'b3', studentId: 's3', academicYear: '2025-2026', period: 'Annuel', subjects: 'Maths, Informatique, Arts', average: 88, status: 'Archivé' },
  { id: 'b4', studentId: 's5', academicYear: '2025-2026', period: '3e période', subjects: 'Français, Biologie, Chimie', average: 71, status: 'En attente' },
]

export const documents: DocumentItem[] = [
  { id: 'd1', title: 'Acte de naissance', type: 'PDF', category: 'Administratif', studentId: 's3', uploadedBy: 'u2', uploadDate: '2026-07-19', status: 'Archivé', description: 'Pièce d’identité de l’élève', fileUrl: '/documents/acte.pdf' },
  { id: 'd2', title: 'Bulletin annuel 2025', type: 'PDF', category: 'Bulletin', studentId: 's1', uploadedBy: 'u3', uploadDate: '2026-07-19', status: 'Archivé', description: 'Bulletin annuel de l’élève', fileUrl: '/documents/bulletin.pdf' },
  { id: 'd3', title: 'Certificat médical', type: 'JPG', category: 'Santé', studentId: 's2', uploadedBy: 'u2', uploadDate: '2026-07-18', status: 'Actif', description: 'Certificat médical à joindre', fileUrl: '/documents/certificat.jpg' },
]

export const withdrawals: WithdrawalRecord[] = [
  { id: 'w1', studentId: 's2', documentId: 'd3', borrowedBy: 'Claire Mbuyi', borrowDate: '2026-07-10', returnDate: '2026-07-17', status: 'En retard', remarks: 'Dossier non rendu à temps' },
  { id: 'w2', studentId: 's1', documentId: 'd2', borrowedBy: 'Jean Mukendi', borrowDate: '2026-07-15', returnDate: '2026-07-22', status: 'Prêté', remarks: 'À récupérer demain' },
]

export const archives: ArchiveItem[] = [
  { id: 'a1', documentId: 'd1', archiveDate: '2026-07-20', location: 'Bâtiment A / Rayon 3', description: 'Archivage administratif principal' },
  { id: 'a2', documentId: 'd2', archiveDate: '2026-07-21', location: 'Bâtiment B / Rayon 1', description: 'Archivage pédagogique' },
]

export const auditLogs: AuditLog[] = [
  { id: 'log1', userId: 'u1', action: 'Connexion', entityType: 'Auth', entityId: 'u1', createdAt: '2026-07-24T08:30:00' },
  { id: 'log2', userId: 'u2', action: 'Ajout de document', entityType: 'Document', entityId: 'd3', createdAt: '2026-07-24T09:00:00' },
]
