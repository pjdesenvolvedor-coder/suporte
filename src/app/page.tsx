import TicketSubmissionForm from '@/components/ticket-submission-form';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-background">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="font-headline text-6xl tracking-wider">
            <span className="text-primary">PJ CONTAS</span>
            <span className="block text-foreground">SUPORTE</span>
          </h1>
          <p className="text-muted-foreground mt-4">
            Precisa de ajuda? Digite seu número e solicite suporte.
          </p>
        </div>
        <TicketSubmissionForm />
      </div>
    </main>
  );
}
