import { Sidebar } from '@/components/dashboard/sidebar';
import { Topbar } from '@/components/dashboard/topbar';
import { ThemeCustomizer } from '@/components/ui/theme-customizer';
import { ThemeToggleButton } from '@/components/ui/theme-toggle-button';
import { getUser } from '@/lib/dal';
import { DashboardLayoutClient } from '@/components/dashboard/dashboard-layout-client';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Garantir que o usuário está autenticado
  const user = await getUser();

  return (
    <DashboardLayoutClient user={user}>
      <Sidebar user={user} />
      <Topbar user={user} />
      <main>
        {children}
      </main>
      <ThemeToggleButton />
      <ThemeCustomizer />
    </DashboardLayoutClient>
  );
}