import LoginForm from '@/components/login-form';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-primary">Suporte Ágil</h1>
          <p className="text-muted-foreground">Acesso Administrativo</p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
