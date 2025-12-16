import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { CategoryChart } from '@/components/dashboard/CategoryChart';
import { AgeingChart } from '@/components/dashboard/AgeingChart';
import { 
  mockDashboardMetrics, 
  mockCategoryBreakdown, 
  mockAgeingBuckets,
  mockInventoryItems 
} from '@/data/mockData';
import { Package, AlertTriangle, TrendingDown, CircleDollarSign } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

function formatCurrency(value: number): string {
  if (value >= 10000000) {
    return `₹${(value / 10000000).toFixed(2)}Cr`;
  }
  if (value >= 100000) {
    return `₹${(value / 100000).toFixed(2)}L`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export default function Dashboard() {
  const metrics = mockDashboardMetrics;
  const topDeadStock = mockInventoryItems
    .filter(item => item.classification === 'dead')
    .sort((a, b) => b.stockValue - a.stockValue)
    .slice(0, 5);

  return (
    <DashboardLayout title="Dashboard">
      <div className="space-y-6">
        {/* Key Metrics */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            title="Total Inventory Value"
            value={formatCurrency(metrics.totalInventoryValue)}
            subtitle={`${metrics.totalItems.toLocaleString()} total items`}
            icon={Package}
          />
          <MetricCard
            title="Dead Stock Value"
            value={formatCurrency(metrics.deadStockValue)}
            subtitle={`${metrics.deadStockItems} items at risk`}
            icon={AlertTriangle}
            variant="danger"
            trend="up"
            trendValue="12%"
          />
          <MetricCard
            title="Slow-Moving Value"
            value={formatCurrency(metrics.slowMovingValue)}
            subtitle={`${metrics.slowMovingItems} items slow`}
            icon={TrendingDown}
            variant="warning"
          />
          <MetricCard
            title="Capital Blocked"
            value={`${metrics.capitalBlockedPercentage.toFixed(1)}%`}
            subtitle={formatCurrency(metrics.deadStockValue + metrics.slowMovingValue)}
            icon={CircleDollarSign}
            variant="danger"
          />
        </div>

        {/* Charts Section */}
        <div className="grid gap-6 lg:grid-cols-2">
          <CategoryChart data={mockCategoryBreakdown} />
          <AgeingChart data={mockAgeingBuckets} />
        </div>

        {/* Top Dead Stock Items */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base font-semibold">Top Dead Stock Items</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/inventory?classification=dead">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topDeadStock.map((item, index) => (
                <div 
                  key={item.id} 
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-destructive/10 text-destructive text-sm font-medium">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.sku}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{formatCurrency(item.stockValue)}</p>
                    <Badge variant="destructive" className="text-xs">
                      {item.daysSinceLastSale}d no sale
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
