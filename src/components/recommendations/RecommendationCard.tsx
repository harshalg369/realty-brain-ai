import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Recommendation } from '@/types/inventory';
import { 
  Tag, 
  Package, 
  Truck, 
  DollarSign, 
  Pause, 
  ArrowRight,
  AlertTriangle,
  Clock,
  CheckCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface RecommendationCardProps {
  recommendation: Recommendation;
  onAction?: (recommendation: Recommendation) => void;
}

const suggestionIcons = {
  discount: Tag,
  bundle: Package,
  transfer: Truck,
  liquidate: DollarSign,
  hold: Pause,
};

const suggestionLabels = {
  discount: 'Apply Discount',
  bundle: 'Create Bundle',
  transfer: 'Transfer Stock',
  liquidate: 'Liquidate',
  hold: 'Hold Stock',
};

const priorityStyles = {
  high: { color: 'text-destructive', bg: 'bg-destructive/10', icon: AlertTriangle },
  medium: { color: 'text-warning', bg: 'bg-warning/10', icon: Clock },
  low: { color: 'text-success', bg: 'bg-success/10', icon: CheckCircle },
};

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function RecommendationCard({ recommendation, onAction }: RecommendationCardProps) {
  const SuggestionIcon = suggestionIcons[recommendation.suggestion];
  const PriorityIcon = priorityStyles[recommendation.priority].icon;

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <CardTitle className="text-base font-semibold truncate">
              {recommendation.itemName}
            </CardTitle>
            <p className="text-sm text-muted-foreground font-mono">{recommendation.sku}</p>
          </div>
          <Badge 
            variant="outline" 
            className={cn(
              "shrink-0",
              priorityStyles[recommendation.priority].bg,
              priorityStyles[recommendation.priority].color
            )}
          >
            <PriorityIcon className="h-3 w-3 mr-1" />
            {recommendation.priority.charAt(0).toUpperCase() + recommendation.priority.slice(1)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
          <div className="p-2 rounded-lg bg-primary/10">
            <SuggestionIcon className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-medium text-sm">{suggestionLabels[recommendation.suggestion]}</p>
            {recommendation.discountPercentage && (
              <p className="text-sm text-muted-foreground">
                {recommendation.discountPercentage}% discount recommended
              </p>
            )}
            {recommendation.transferTo && (
              <p className="text-sm text-muted-foreground">
                Transfer to: {recommendation.transferTo}
              </p>
            )}
            {recommendation.bundleWith && (
              <p className="text-sm text-muted-foreground">
                Bundle with: {recommendation.bundleWith.join(', ')}
              </p>
            )}
          </div>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed">
          {recommendation.reasoning}
        </p>

        <div className="grid grid-cols-2 gap-4 pt-2 border-t">
          <div>
            <p className="text-xs text-muted-foreground">Current Value</p>
            <p className="text-lg font-semibold">{formatCurrency(recommendation.stockValue)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Potential Recovery</p>
            <p className="text-lg font-semibold text-success">
              {formatCurrency(recommendation.potentialRecovery)}
            </p>
          </div>
        </div>

        <Button 
          className="w-full" 
          onClick={() => onAction?.(recommendation)}
        >
          Take Action
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
