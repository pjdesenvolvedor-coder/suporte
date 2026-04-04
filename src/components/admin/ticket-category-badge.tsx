
import { Badge } from "@/components/ui/badge";
import { type TicketCategory } from "@/lib/definitions";

export default function TicketCategoryBadge({ category }: { category: TicketCategory | null }) {
  if (!category) {
    return <Badge variant="outline" className="font-normal">N/A</Badge>;
  }
  return (
    <Badge variant="outline" className="font-normal">
      {category}
    </Badge>
  );
}
