import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { DashboardLayoutWrapper } from "@/components/dashboard-sidebar";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession()

  if (!session) {
    redirect("/login");
  }

  const user = {
    name: session.user.name || session.user.firstName + ' ' + session.user.lastName || 'Utilisateur',
    email: session.user.email || '',
    role: session.user.role || 'USER'
  }

  return <DashboardLayoutWrapper user={user}>{children}</DashboardLayoutWrapper>;
}
