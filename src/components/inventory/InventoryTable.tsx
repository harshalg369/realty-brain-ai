import { InventoryItem, StockClassification } from '@/types/inventory';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface InventoryTableProps {
  items: InventoryItem[];
  onItemClick?: (item: InventoryItem) => void;
}

const classificationStyles: Record<StockClassification, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  dead: { label: 'Dead Stock', variant: 'destructive' },
  'slow-moving': { label: 'Slow Moving', variant: 'secondary' },
  healthy: { label: 'Healthy', variant: 'outline' },
};

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

function getRiskColor(score: number): string {
  if (score >= 80) return 'bg-destructive';
  if (score >= 50) return 'bg-warning';
  return 'bg-success';
}

export function InventoryTable({ items, onItemClick }: InventoryTableProps) {
  return (
    <div className="rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-[100px]">SKU</TableHead>
            <TableHead>Item Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead className="text-right">Qty</TableHead>
            <TableHead className="text-right">Days Since Sale</TableHead>
            <TableHead className="text-right">Stock Value</TableHead>
            <TableHead>Classification</TableHead>
            <TableHead className="w-[150px]">Risk Score</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow 
              key={item.id} 
              className={cn(
                "cursor-pointer transition-colors",
                onItemClick && "hover:bg-muted/50"
              )}
              onClick={() => onItemClick?.(item)}
            >
              <TableCell className="font-mono text-sm">{item.sku}</TableCell>
              <TableCell className="font-medium">{item.name}</TableCell>
              <TableCell className="text-muted-foreground">{item.category}</TableCell>
              <TableCell className="text-right tabular-nums">{item.quantity}</TableCell>
              <TableCell className="text-right tabular-nums">
                {item.daysSinceLastSale > 0 ? `${item.daysSinceLastSale}d` : '-'}
              </TableCell>
              <TableCell className="text-right tabular-nums font-medium">
                {formatCurrency(item.stockValue)}
              </TableCell>
              <TableCell>
                <Badge variant={classificationStyles[item.classification].variant}>
                  {classificationStyles[item.classification].label}
                </Badge>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Progress 
                    value={item.riskScore} 
                    className={cn("h-2 w-20", getRiskColor(item.riskScore))}
                  />
                  <span className="text-sm tabular-nums text-muted-foreground w-8">
                    {item.riskScore}
                  </span>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
