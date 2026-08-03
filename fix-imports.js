const fs = require('fs');
const path = require('path');

function findRouteFiles(dir) {
  let results = [];
  const items = fs.readdirSync(dir, { withFileTypes: true });
  for (const item of items) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) results = results.concat(findRouteFiles(full));
    else if (item.name === 'route.ts') results.push(full);
  }
  return results;
}

const apiDir = path.join(__dirname, 'app', 'api');
const files = findRouteFiles(apiDir);

let fixed = 0;
for (const f of files) {
  let content = fs.readFileSync(f, 'utf8');
  if (content.includes('getServerSession(authOptions)')) {
    // Replace imports
    content = content.replace(
      /import \{ getServerSession \} from "next-auth\/next"\r?\nimport \{ authOptions \} from "@\/lib\/auth"/g,
      'import { getSession } from "@/lib/auth"'
    );
    // Replace usage
    content = content.replace(/getServerSession\(authOptions\)/g, 'getSession()');
    // Remove unused import if authOptions still referenced only in import
    content = content.replace(/import \{ authOptions \} from "@\/lib\/auth"\r?\n/g, '');
    fs.writeFileSync(f, content, 'utf8');
    console.log('Fixed:', f);
    fixed++;
  }
}
console.log(`\nDone. Fixed ${fixed} files.`);
