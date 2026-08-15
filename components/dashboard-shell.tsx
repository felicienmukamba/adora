'use client'



export function DashboardShell({ children, title, description, actions }: { children: React.ReactNode; title: string; description: string; actions?: React.ReactNode; user?: any }) {
  return (
    <div className="w-full">
      <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Collège Adora</p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-balance md:text-4xl">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{description}</p>
        </div>
        {actions ? <div className="flex gap-2">{actions}</div> : null}
      </div>
      {children}
      <p className="mt-8 text-center text-xs text-muted-foreground">Prototype complet · Backend avec Prisma et PostgreSQL.</p>
    </div>
  )
}

