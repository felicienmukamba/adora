'use server'

import { students as mockStudents } from '@/lib/mock-data'

// For now, we'll use in-memory data. In production, this would be Prisma queries.
let studentDatabase = [...mockStudents]

export async function getStudents() {
  return studentDatabase
}

export async function getStudent(id: string) {
  return studentDatabase.find((s) => s.id === id) || null
}

export async function createStudent(data: {
  fullName: string
  dateOfBirth: string
  placeOfBirth: string
  gender: 'M' | 'F'
  studentNumber: string
  status: string
  className: string
  address?: string
  phone?: string
  guardianName?: string
  guardianPhone?: string
}) {
  const newStudent = {
    id: `STU-${Date.now()}`,
    ...data,
    enrollmentDate: new Date().toISOString().split('T')[0],
  }
  studentDatabase.push(newStudent)
  return newStudent
}

export async function updateStudent(id: string, data: Partial<typeof mockStudents[0]>) {
  const index = studentDatabase.findIndex((s) => s.id === id)
  if (index === -1) {
    throw new Error('Student not found')
  }
  studentDatabase[index] = { ...studentDatabase[index], ...data }
  return studentDatabase[index]
}

export async function deleteStudent(id: string) {
  const index = studentDatabase.findIndex((s) => s.id === id)
  if (index === -1) {
    throw new Error('Student not found')
  }
  const deleted = studentDatabase.splice(index, 1)[0]
  return deleted
}

export async function searchStudents(query: string) {
  const lowerQuery = query.toLowerCase()
  return studentDatabase.filter(
    (s) =>
      s.fullName.toLowerCase().includes(lowerQuery) ||
      s.studentNumber.toLowerCase().includes(lowerQuery) ||
      s.className.toLowerCase().includes(lowerQuery)
  )
}
