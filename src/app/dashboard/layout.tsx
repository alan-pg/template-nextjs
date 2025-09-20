import { Sidebar } from '@/components/dashboard/sidebar';
import { Topbar } from '@/components/dashboard/topbar';
import { ThemeCustomizer } from '@/components/ui/theme-customizer';
import { ThemeToggleButton } from '@/components/ui/theme-toggle-button';
import { getUser } from '@/lib/dal';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Garantir que o usuário está autenticado
  const user = await getUser();

  return (
    <div className="min-h-screen bg-theme transition-colors duration-300">
      <Sidebar user={user} />
      <Topbar user={user} />
      <main className="ml-64 mt-16 p-6">
        {children}
      </main>
      <ThemeToggleButton />
      <ThemeCustomizer />
    </div>
  );
}