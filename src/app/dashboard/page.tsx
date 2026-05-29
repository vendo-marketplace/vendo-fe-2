import { AuthGuard } from '@/features/auth-page/auth-guard';

export default function DashboardPage() {
  return (
    <AuthGuard>
      <div className="container-app py-12">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-fg mt-2">Захищена сторінка після авторизації.</p>
      </div>
    </AuthGuard>
  );
}
