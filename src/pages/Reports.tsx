import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { mockDashboardMetrics, mockInventoryItems } from '@/data/mockData';
import { FileText, Download, TrendingUp, Calendar } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

const reportTypes = [
  {
    id: 'monthly-dead-stock',
    title: 'Monthly Dead Stock Report',
    description: 'Comprehensive analysis of dead stock items for the current month',
    icon: FileText,
    lastGenerated: '2024-12-01',
  },
  {
    id: 'cash-unlocked',
    title: 'Cash Unlocked Summary',
    description: 'Report on capital recovered from dead and slow-moving inventory actions',
    icon: TrendingUp,
    lastGenerated: '2024-12-10',
  },
  {
    id: 'inventory-health',
    title: 'Inventory Health Report',
    description: 'Overall inventory classification and health metrics',
    icon: Calendar,
    lastGenerated: '2024-12-15',
  },
];

export default function Reports() {
  const { toast } = useToast();

  const deadStockItems = mockInventoryItems.filter(i => i.classification === 'dead');
  const metrics = mockDashboardMetrics;

  // Calculate mock "cash unlocked" values
  const cashUnlocked = {
    thisMonth: 245000,
    lastMonth: 189000,
    ytd: 1850000,
  };

  const handleDownload = (reportId: string) => {
    toast({
      title: 'Generating report',
      description: 'Your report is being generated and will download shortly. This would typically call your backend API.',
    });
  };

  return (
    <DashboardLayout title="Reports">
      <div className="space-y-6">
        {/* Cash Unlocked Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Cash Unlocked Summary</CardTitle>
            <CardDescription>
              Capital recovered from inventory optimization actions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="p-4 rounded-lg bg-success/10 border border-success/20">
                <p className="text-sm text-muted-foreground">This Month</p>
                <p className="text-2xl font-bold text-success">
                  {formatCurrency(cashUnlocked.thisMonth)}
                </p>
                <Badge variant="outline" className="mt-2 text-success">
                  +29% vs last month
                </Badge>
              </div>
              <div className="p-4 rounded-lg bg-muted">
                <p className="text-sm text-muted-foreground">Last Month</p>
                <p className="text-2xl font-bold">{formatCurrency(cashUnlocked.lastMonth)}</p>
              </div>
              <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                <p className="text-sm text-muted-foreground">Year to Date</p>
                <p className="text-2xl font-bold text-primary">
                  {formatCurrency(cashUnlocked.ytd)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Available Reports */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Available Reports</CardTitle>
            <CardDescription>
              Download detailed reports for analysis and record-keeping
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              {reportTypes.map((report) => (
                <Card key={report.id} className="border-2">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-muted">
                        <report.icon className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <h3 className="font-semibold text-sm">{report.title}</h3>
                        <p className="text-xs text-muted-foreground">
                          {report.description}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Last generated: {report.lastGenerated}
                        </p>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full mt-4"
                      onClick={() => handleDownload(report.id)}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download PDF
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Dead Stock Table Preview */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Dead Stock Report Preview</CardTitle>
              <CardDescription>
                Current month's dead stock items
              </CardDescription>
            </div>
            <Button onClick={() => handleDownload('monthly-dead-stock')}>
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>SKU</TableHead>
                  <TableHead>Item Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Qty</TableHead>
                  <TableHead className="text-right">Days Since Sale</TableHead>
                  <TableHead className="text-right">Stock Value</TableHead>
                  <TableHead className="text-right">Risk Score</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {deadStockItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-mono text-sm">{item.sku}</TableCell>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell className="text-muted-foreground">{item.category}</TableCell>
                    <TableCell className="text-right tabular-nums">{item.quantity}</TableCell>
                    <TableCell className="text-right tabular-nums">{item.daysSinceLastSale}</TableCell>
                    <TableCell className="text-right tabular-nums font-medium">
                      {formatCurrency(item.stockValue)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant="destructive">{item.riskScore}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
