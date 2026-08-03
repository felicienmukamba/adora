import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  // 1. Paramètres de l'école (SchoolSetting)
  await prisma.schoolSetting.upsert({
    where: { id: 'default-setting' },
    update: {},
    create: {
      id: 'default-setting',
      schoolName: 'Collège Adora',
      schoolCode: 'CADORA',
      address: 'Avenue de la Paix, Bukavu',
      phone: '+243900000000',
      email: 'contact@college-adora.com',
      principalName: 'Paul Directeur',
      country: 'RDC',
      province: 'Sud-Kivu',
    },
  })

  // 2. Roles
  const roleSuperAdmin = await prisma.role.upsert({
    where: { name: 'SUPER_ADMIN' },
    update: {},
    create: { name: 'SUPER_ADMIN', description: 'Super Administrateur' },
  })

  const roleAdmin = await prisma.role.upsert({
    where: { name: 'ADMIN' },
    update: {},
    create: { name: 'ADMIN', description: 'Administrateur Scolaire / Secrétaire' },
  })

  const roleDirector = await prisma.role.upsert({
    where: { name: 'DIRECTOR' },
    update: {},
    create: { name: 'DIRECTOR', description: 'Directeur / Préfet des études' },
  })

  const roleTeacher = await prisma.role.upsert({
    where: { name: 'TEACHER' },
    update: {},
    create: { name: 'TEACHER', description: 'Enseignant' },
  })

  const roleArchive = await prisma.role.upsert({
    where: { name: 'ARCHIVE_AGENT' },
    update: {},
    create: { name: 'ARCHIVE_AGENT', description: 'Agent des archives' },
  })

  // 2.1 Permissions
  const permissions = [
    { code: 'VIEW_DASHBOARD', name: 'Voir le tableau de bord' },
    { code: 'MANAGE_STUDENTS', name: 'Gérer les élèves' },
    { code: 'MANAGE_ENROLLMENTS', name: 'Gérer les inscriptions' },
    { code: 'MANAGE_GRADES', name: 'Gérer les notes' },
    { code: 'MANAGE_DOCUMENTS', name: 'Gérer les documents' },
    { code: 'MANAGE_USERS', name: 'Gérer les utilisateurs' },
    { code: 'MANAGE_ROLES', name: 'Gérer les rôles' },
    { code: 'MANAGE_CLASSES', name: 'Gérer les classes' },
    { code: 'MANAGE_SUBJECTS', name: 'Gérer les matières' },
    { code: 'MANAGE_ACADEMIC_YEARS', name: 'Gérer les années académiques' },
    { code: 'VIEW_REPORTS', name: 'Voir les rapports' },
    { code: 'MANAGE_ARCHIVES', name: 'Gérer les archives' },
  ]

  const createdPermissions = await Promise.all(
    permissions.map(perm =>
      prisma.permission.upsert({
        where: { code: perm.code },
        update: {},
        create: perm,
      })
    )
  )

  // 2.2 Assign permissions to roles
  // Super Admin gets all permissions
  for (const perm of createdPermissions) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: roleSuperAdmin.id,
          permissionId: perm.id,
        },
      },
      update: {},
      create: {
        roleId: roleSuperAdmin.id,
        permissionId: perm.id,
      },
    })
  }

  // Admin gets most permissions except role management
  const adminPermissions = createdPermissions.filter(p => 
    !['MANAGE_ROLES', 'MANAGE_USERS'].includes(p.code)
  )
  for (const perm of adminPermissions) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: roleAdmin.id,
          permissionId: perm.id,
        },
      },
      update: {},
      create: {
        roleId: roleAdmin.id,
        permissionId: perm.id,
      },
    })
  }

  // Director gets view and manage permissions for academic operations
  const directorPermissions = createdPermissions.filter(p => 
    ['VIEW_DASHBOARD', 'MANAGE_STUDENTS', 'MANAGE_ENROLLMENTS', 'MANAGE_GRADES', 'VIEW_REPORTS', 'MANAGE_CLASSES', 'MANAGE_SUBJECTS'].includes(p.code)
  )
  for (const perm of directorPermissions) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: roleDirector.id,
          permissionId: perm.id,
        },
      },
      update: {},
      create: {
        roleId: roleDirector.id,
        permissionId: perm.id,
      },
    })
  }

  // Teacher gets limited permissions
  const teacherPermissions = createdPermissions.filter(p => 
    ['VIEW_DASHBOARD', 'MANAGE_GRADES', 'VIEW_REPORTS'].includes(p.code)
  )
  for (const perm of teacherPermissions) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: roleTeacher.id,
          permissionId: perm.id,
        },
      },
      update: {},
      create: {
        roleId: roleTeacher.id,
        permissionId: perm.id,
      },
    })
  }

  // Archive agent gets archive and document permissions
  const archivePermissions = createdPermissions.filter(p => 
    ['VIEW_DASHBOARD', 'MANAGE_DOCUMENTS', 'MANAGE_ARCHIVES', 'VIEW_REPORTS'].includes(p.code)
  )
  for (const perm of archivePermissions) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: roleArchive.id,
          permissionId: perm.id,
        },
      },
      update: {},
      create: {
        roleId: roleArchive.id,
        permissionId: perm.id,
      },
    })
  }

  // 3. Utilisateurs
  const passwordHash = await bcrypt.hash('Admin@123', 10)

  const superAdmin = await prisma.user.upsert({
    where: { username: 'superadmin' },
    update: {},
    create: {
      username: 'superadmin',
      email: 'superadmin@college-adora.com',
      passwordHash,
      firstName: 'Super',
      lastName: 'Admin',
      roleId: roleSuperAdmin.id,
    },
  })

  const secretaire = await prisma.user.upsert({
    where: { username: 'secretaire' },
    update: {},
    create: {
      username: 'secretaire',
      email: 'secretaire@college-adora.com',
      passwordHash,
      firstName: 'Jeanne',
      lastName: 'Secrétaire',
      roleId: roleAdmin.id,
    },
  })

  const directeur = await prisma.user.upsert({
    where: { username: 'directeur' },
    update: {},
    create: {
      username: 'directeur',
      email: 'directeur@college-adora.com',
      passwordHash,
      firstName: 'Paul',
      lastName: 'Directeur',
      roleId: roleDirector.id,
    },
  })

  // 4. Année Académique
  const year2025 = await prisma.academicYear.upsert({
    where: { name: '2025-2026' },
    update: { isCurrent: true },
    create: {
      name: '2025-2026',
      startDate: new Date('2025-09-01'),
      endDate: new Date('2026-07-01'),
      isCurrent: true,
    },
  })

  // 5. Sections & Classes
  const sectionScience = await prisma.schoolSection.upsert({
    where: { code: 'SCI' },
    update: {},
    create: { name: 'Scientifique', code: 'SCI', description: 'Option Sciences Math-Physique & Chimie' },
  })

  // Utilisation d'un identifiant fixe pour rendre la classe upsertable
  const class4A = await prisma.schoolClass.upsert({
    where: { id: 'class-4a-sci-2025' },
    update: {},
    create: {
      id: 'class-4a-sci-2025',
      name: '4ème Année Scientifique A',
      level: '4',
      capacity: 35,
      sectionId: sectionScience.id,
      academicYearId: year2025.id,
    },
  })

  // 6. Types de documents scolaires de base
  const docTypes = [
    { code: 'bulletin', name: 'Bulletin scolaire', isRequired: true },
    { code: 'fiche_inscription', name: 'Fiche d\'inscription', isRequired: true },
    { code: 'cahier_retrait', name: 'Cahier de retrait de dossier', isRequired: false },
    { code: 'photo', name: 'Photo d\'identité', isRequired: true },
    { code: 'certificat', name: 'Certificat', isRequired: false },
    { code: 'autre', name: 'Autre document', isRequired: false },
  ]

  for (const doc of docTypes) {
    await prisma.documentType.upsert({
      where: { code: doc.code },
      update: {},
      create: {
        code: doc.code,
        name: doc.name,
        isRequired: doc.isRequired,
      },
    })
  }

  // 7. Élèves & Inscriptions
  for (let i = 1; i <= 10; i++) {
    const regNum = `MAT-2025-${i.toString().padStart(3, '0')}`
    const enrollNum = `INS-2025-${i.toString().padStart(4, '0')}`

    const student = await prisma.student.upsert({
      where: { registrationNumber: regNum },
      update: {},
      create: {
        registrationNumber: regNum,
        firstName: `Élève${i}`,
        lastName: `Nom${i}`,
        gender: i % 2 === 0 ? 'F' : 'M',
        birthDate: new Date(`2010-0${(i % 9) + 1}-15`),
        status: 'ACTIVE',
        createdById: secretaire.id,
      },
    })

    await prisma.enrollment.upsert({
      where: { enrollmentNumber: enrollNum },
      update: {},
      create: {
        enrollmentNumber: enrollNum,
        studentId: student.id,
        classId: class4A.id,
        academicYearId: year2025.id,
        createdById: secretaire.id,
      },
    })
  }

  console.log('✅ Seeding completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })