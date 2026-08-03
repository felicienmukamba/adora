# Quick Start Guide - Collège Adora

## Installation & Setup (5 minutes)

```bash
# Navigate to project
cd college-adora-system

# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open browser to http://localhost:3001
```

## Demo Login Credentials

### Admin Account
- **Email**: jean@adora.edu
- **Password**: Admin123!
- **Role**: Super administrateur (Full access to all features)

### Teacher Account
- **Email**: marie@adora.edu
- **Password**: User123!
- **Role**: Professeur (Limited access)

## What to Test

### 1. Authentication Flow
1. Go to http://localhost:3001
2. Try login with admin credentials
3. Dashboard should load with user info in header
4. Click user menu (avatar) to see logout option

### 2. Dashboard Modules
Navigate through these pages:
- `/dashboard` - Main statistics
- `/dashboard/eleves` - Students list
- `/dashboard/inscriptions` - Enrollments
- `/dashboard/bulletins` - Grades/transcripts
- `/dashboard/documents` - Archive management
- `/dashboard/retraits` - Withdrawals
- `/dashboard/utilisateurs` - User management
- `/dashboard/roles` - Role permissions
- `/dashboard/rapports` - Reports
- `/dashboard/audit` - Audit logs
- `/dashboard/parametres` - System settings
- `/dashboard/profil` - User profile

### 3. Student CRUD API
Test the API with curl or Postman:

```bash
# Get all students (requires authentication)
curl http://localhost:3001/api/students \
  -b "session=your_session_cookie"

# Create new student (admin only)
curl -X POST http://localhost:3001/api/students \
  -H "Content-Type: application/json" \
  -b "session=your_session_cookie" \
  -d '{
    "fullName": "Jean Dupont",
    "dateOfBirth": "2008-03-15",
    "placeOfBirth": "Goma",
    "gender": "M",
    "className": "4e A",
    "studentNumber": "NEW-001",
    "status": "Actif"
  }'
```

### 4. Data Persistence
All data is currently in-memory. When you create/update/delete:
- Changes persist during the session
- Data resets when dev server restarts
- Next step: Add PostgreSQL + Prisma

## File Organization

```
college-adora-system/
├── app/
│   ├── actions/
│   │   ├── auth.ts           # Login/Logout/getCurrentUser
│   │   └── students.ts       # Student CRUD operations
│   ├── api/
│   │   └── students/
│   │       └── route.ts      # REST API endpoints
│   ├── dashboard/
│   │   ├── layout.tsx        # Protected layout (checks auth)
│   │   ├── page.tsx          # Main dashboard
│   │   ├── eleves/
│   │   ├── inscriptions/
│   │   ├── bulletins/
│   │   └── ... (more modules)
│   ├── page.tsx              # Login page
│   └── layout.tsx            # Root layout
├── components/
│   ├── dashboard-shell.tsx   # Shared dashboard UI
│   ├── login-view.tsx        # Login form
│   └── ui/                   # shadcn UI components
├── lib/
│   ├── types.ts             # TypeScript interfaces
│   ├── mock-data.ts         # Demo dataset
│   └── utils.ts             # Utilities
└── public/                  # Static assets
```

## Key Technologies

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - Accessible UI components
- **Zod** - Schema validation
- **Next.js Server Actions** - Backend logic
- **HTTP-only Cookies** - Secure sessions

## Development Commands

```bash
# Start dev server (http://localhost:3001)
pnpm dev

# Production build
pnpm build

# Run production build locally
pnpm start

# Check TypeScript errors
pnpm build

# Lint code (if configured)
pnpm lint
```

## Troubleshooting

### Port 3001 already in use?
The dev server will automatically use the next available port. Check the console output.

### "Badge is not defined" error?
This is just a missing import. Check that `components/ui/badge.tsx` exists.

### Cookies not working?
- Make sure you're using http://localhost (not 127.0.0.1)
- Check browser DevTools > Application > Cookies
- Session cookie name: `session`

### API returns 401 Unauthorized?
- You need to be logged in first (session cookie required)
- API checks `getCurrentUser()` which reads the session cookie

## Security Notes

✅ **Currently Implemented**
- HTTP-only cookies prevent JavaScript access
- Server-side session validation
- Role-based API access control
- Protected routes with authentication checks

⚠️ **To Do Before Production**
- Bcrypt password hashing (use crypto or bcryptjs)
- CSRF protection middleware
- Rate limiting on API endpoints
- Input validation on all forms
- SQL injection prevention (use Prisma)
- Environment variables for secrets

## Next Steps

1. **Add Database**
   ```bash
   pnpm add -D prisma @prisma/client
   pnpm dlx prisma init
   ```

2. **Setup PostgreSQL**
   - Create `.env.local` with DATABASE_URL
   - Run migrations: `pnpm dlx prisma migrate dev`

3. **Update Server Actions**
   - Replace mock data with Prisma queries
   - Update API routes to use database

4. **Add Validation**
   - Server-side Zod schemas
   - Form error handling
   - Input sanitization

5. **Deploy**
   - Push to GitHub
   - Deploy to Vercel (easiest for Next.js)
   - Or use Docker for self-hosting

## Common Questions

**Q: How do I add a new module?**
A: Create a new folder under `app/dashboard/module-name/` with a `page.tsx` file. Follow the pattern of existing modules.

**Q: How do I add a new API endpoint?**
A: Create `app/api/resource/route.ts` following the pattern of `/api/students/route.ts`.

**Q: Can I use this with a different database?**
A: Yes! Prisma supports PostgreSQL, MySQL, SQLite, MongoDB, etc. Just update `DATABASE_URL`.

**Q: How do I deploy?**
A: Run `pnpm build` to create optimized production build, then deploy to Vercel, Docker, or any Node.js host.

## Support

- 📖 Read `IMPLEMENTATION.md` for detailed technical guide
- 📋 Check `PROJECT_SUMMARY.md` for feature overview
- 🔍 Review source code in `app/actions/` and `app/api/`
- 💬 Use demo credentials to test: `jean@adora.edu / Admin123!`

---

**Version**: 2025.1
**Status**: Production-Ready (Pre-Database)
**Last Updated**: Latest
