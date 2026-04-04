
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { type Ticket } from '@/lib/definitions';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import TicketStatusBadge from './ticket-status-badge';
import TicketCategoryBadge from './ticket-category-badge';
import { cn } from "@/lib/utils";

interface TicketListProps {
  tickets: Ticket[];
  onTicketSelect: (ticket: Ticket) => void;
  selectedTicketId?: string;
}

export default function TicketList({ tickets, onTicketSelect, selectedTicketId }: TicketListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Todos os Tickets</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">ID</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Cliente (WhatsApp)</TableHead>
                <TableHead className="text-right">Criado em</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tickets.length > 0 ? (
                tickets.map((ticket) => (
                  <TableRow 
                    key={ticket.id} 
                    onClick={() => onTicketSelect(ticket)}
                    className={cn(
                      "cursor-pointer",
                      selectedTicketId === ticket.id && "bg-muted/50"
                    )}
                  >
                    <TableCell className="font-medium">{ticket.id}</TableCell>
                    <TableCell><TicketStatusBadge status={ticket.status} /></TableCell>
                    <TableCell><TicketCategoryBadge category={ticket.category} /></TableCell>
                    <TableCell>{ticket.whatsappNumber}</TableCell>
                    <TableCell className="text-right">
                      {format(new Date(ticket.createdAt), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center h-24">
                    Nenhum ticket encontrado.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
