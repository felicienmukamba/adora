#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const dashboardDir = 'app/dashboard';
const pagesToUpdate = [
  'eleves/page.tsx',
  'inscriptions/page.tsx',
  'bulletins/page.tsx',
  'documents/page.tsx',
  'retraits/page.tsx',
  'utilisateurs/page.tsx',
  'roles/page.tsx',
  'rapports/page.tsx',
  'audit/page.tsx',
  'parametres/page.tsx',
  'profil/page.tsx',
];

pagesToUpdate.forEach((file) => {
  const filePath = path.join(dashboardDir, file);
  
  if (!fs.existsSync(filePath)) {
    console.log(`Skipping ${file} - does not exist`);
    return;
  }

  let content = fs.readFileSync(filePath, 'utf-8');

  // Add import if not present
  if (!content.includes("import { getCurrentUser } from '@/app/actions/auth'")) {
    content = content.replace(
      "import { DashboardShell }",
      "import { getCurrentUser } from '@/app/actions/auth'\nimport { DashboardShell }"
    );
  }

  // Make function async if not already
  if (!content.includes('export default async function')) {
    content = content.replace(
      'export default function',
      'export default async function'
    );
  }

  // Add user await if not present
  if (!content.includes('const user = await getCurrentUser()')) {
    content = content.replace(
      'export default async function',
      'export default async function'
    );
    
    // Find the function body and add the user constant
    const match = content.match(/export default async function \w+\(\) \{/);
    if (match) {
      content = content.replace(
        match[0],
        match[0] + '\n  const user = await getCurrentUser()'
      );
    }
  }

  // Add user prop to DashboardShell
  if (!content.includes('<DashboardShell user={user}')) {
    content = content.replace(
      '<DashboardShell',
      '<DashboardShell user={user}'
    );
  }

  fs.writeFileSync(filePath, content);
  console.log(`Updated ${file}`);
});

console.log('All pages updated!');
