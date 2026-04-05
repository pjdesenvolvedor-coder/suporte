'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Circle, Inbox, CheckCircle, Clock } from 'lucide-react';
import {
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { type TicketStatus } from '@/lib/definitions';

const statusFilters: { name: string; status?: TicketStatus; icon: React.ElementType }[] = [
  { name: 'Todos', status: undefined, icon: Inbox },
  { name: 'Abertos', status: 'Aberto', icon: Circle },
  { name: 'Em Andamento', status: 'Em Andamento', icon: Clock },
  { name: 'Resolvidos', status: 'Resolvido', icon: CheckCircle },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentStatus = searchParams.get('status');

  return (
    <>
      <SidebarHeader>
        {/* Can add a logo or title here if needed */}
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Filtros de Status</SidebarGroupLabel>
          <SidebarMenu>
            {statusFilters.map((filter) => {
              const currentQuery = Object.fromEntries(searchParams.entries());
              const newQuery: { [key: string]: string | undefined } = { ...currentQuery };

              if (filter.status) {
                newQuery.status = filter.status;
              } else {
                delete newQuery.status;
              }
              delete newQuery.ticketId;
              
              const href = {
                pathname: pathname,
                query: newQuery,
              };

              const isActive = currentStatus === filter.status || (currentStatus === null && filter.status === undefined);
              return (
                <SidebarMenuItem key={filter.name}>
                  <SidebarMenuButton asChild isActive={isActive}>
                    <Link href={href}>
                      <filter.icon />
                      <span>{filter.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </>
  );
}
