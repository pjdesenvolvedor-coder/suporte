import TicketSubmissionForm from '@/components/ticket-submission-form';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-background">
      <div className="neon-card">
        <div className="relative z-[2]">
          <h1 className="font-headline text-3xl tracking-wider m-0">
            <span className="text-primary">PJ CONTAS</span>
            <br />
            <span className="text-white">SUPORTE</span>
          </h1>
          <p className="text-muted-foreground text-sm mt-[10px] mb-5">
            Digite seu número e solicite suporte
          </p>
          <TicketSubmissionForm />
        </div>
      </div>
    </main>
  );
}
