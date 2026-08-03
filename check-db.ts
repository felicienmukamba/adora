import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Checking database data...')
  
  // Check students
  const students = await prisma.student.findMany({ take: 5 })
  console.log('Students:', students.map(s => ({ id: s.id, name: `${s.firstName} ${s.lastName}`, regNum: s.registrationNumber })))
  
  // Check classes
  const classes = await prisma.schoolClass.findMany({ take: 5 })
  console.log('Classes:', classes.map(c => ({ id: c.id, name: c.name })))
  
  // Check academic years
  const years = await prisma.academicYear.findMany({ take: 5 })
  console.log('Academic Years:', years.map(y => ({ id: y.id, name: y.name })))
  
  // Check enrollments
  const enrollments = await prisma.enrollment.findMany({ take: 5 })
  console.log('Enrollments:', enrollments.map(e => ({ id: e.id, studentId: e.studentId, classId: e.classId, yearId: e.academicYearId })))
  
  // Check specific IDs from the error
  const studentId = '2c226ad8-2e21-4fa4-808b-b1576aeaf343'
  const classId = 'class-4a-sci-2025'
  const academicYearId = '6ccfec76-daf7-4dd6-9e54-32579406a87a'
  
  console.log('\nChecking specific IDs from error request:')
  console.log('Student ID:', studentId)
  const student = await prisma.student.findUnique({ where: { id: studentId } })
  console.log('Student found:', student ? 'YES' : 'NO')
  
  console.log('Class ID:', classId)
  const schoolClass = await prisma.schoolClass.findUnique({ where: { id: classId } })
  console.log('Class found:', schoolClass ? 'YES' : 'NO')
  
  console.log('Academic Year ID:', academicYearId)
  const academicYear = await prisma.academicYear.findUnique({ where: { id: academicYearId } })
  console.log('Academic Year found:', academicYear ? 'YES' : 'NO')
  
  await prisma.$disconnect()
}

main().catch(console.error)
