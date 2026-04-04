
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { type TicketStatus } from "@/lib/definitions";

export default function TicketStatusBadge({ status }: { status: TicketStatus }) {
  const variant: BadgeProps['variant'] =
    status === 'Aberto' ? 'default' :
    status === 'Em Andamento' ? 'secondary' :
    'outline';
  
  return (
    <Badge variant={variant} className={status === 'Resolvido' ? 'border-dashed' : ''}>
      {status}
    </Badge>
  );
}
