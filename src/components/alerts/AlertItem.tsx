import { Alert } from '@/types/inventory';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Bell, TrendingDown, Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

interface AlertItemProps {
  alert: Alert;
  onMarkRead?: (id: string) => void;
  onDismiss?: (id: string) => void;
}

const alertIcons = {
  'dead-stock-warning': AlertTriangle,
  'reorder-warning': Bell,
  'slow-moving-alert': TrendingDown,
};

const alertStyles = {
  'dead-stock-warning': 'border-l-destructive',
  'reorder-warning': 'border-l-primary',
  'slow-moving-alert': 'border-l-warning',
};

const alertLabels = {
  'dead-stock-warning': 'Dead Stock Warning',
  'reorder-warning': 'Reorder Warning',
  'slow-moving-alert': 'Slow Moving Alert',
};

export function AlertItem({ alert, onMarkRead, onDismiss }: AlertItemProps) {
  const Icon = alertIcons[alert.type];

  return (
    <div 
      className={cn(
        "flex items-start gap-4 p-4 rounded-lg border border-l-4 bg-card transition-colors",
        alertStyles[alert.type],
        !alert.isRead && "bg-muted/30"
      )}
    >
      <div className={cn(
        "p-2 rounded-lg shrink-0",
        alert.type === 'dead-stock-warning' && "bg-destructive/10 text-destructive",
        alert.type === 'reorder-warning' && "bg-primary/10 text-primary",
        alert.type === 'slow-moving-alert' && "bg-warning/10 text-warning",
      )}>
        <Icon className="h-5 w-5" />
      </div>
      
      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs">
            {alertLabels[alert.type]}
          </Badge>
          {!alert.isRead && (
            <span className="h-2 w-2 rounded-full bg-primary" />
          )}
        </div>
        <p className="font-medium text-sm">{alert.itemName}</p>
        <p className="text-sm text-muted-foreground">{alert.message}</p>
        <p className="text-xs text-muted-foreground">
          {formatDistanceToNow(new Date(alert.createdAt), { addSuffix: true })}
        </p>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        {!alert.isRead && onMarkRead && (
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8"
            onClick={() => onMarkRead(alert.id)}
          >
            <Check className="h-4 w-4" />
          </Button>
        )}
        {onDismiss && (
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 text-muted-foreground"
            onClick={() => onDismiss(alert.id)}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
