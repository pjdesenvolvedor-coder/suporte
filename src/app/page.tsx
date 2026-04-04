import TicketSubmissionForm from '@/components/ticket-submission-form';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-background">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary">Suporte Ágil</h1>
          <p className="text-muted-foreground mt-2">
            Precisa de ajuda? Abra um ticket de suporte.
          </p>
        </div>
        <TicketSubmissionForm />
      </div>
    </main>
  );
}
