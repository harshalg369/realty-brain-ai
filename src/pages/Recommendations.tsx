import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { RecommendationCard } from '@/components/recommendations/RecommendationCard';
import { mockRecommendations } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Recommendation } from '@/types/inventory';
import { AlertTriangle, Clock, CheckCircle, Lightbulb } from 'lucide-react';

function formatCurrency(value: number): string {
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

export default function Recommendations() {
  const { toast } = useToast();

  const highPriority = mockRecommendations.filter(r => r.priority === 'high');
  const mediumPriority = mockRecommendations.filter(r => r.priority === 'medium');
  const lowPriority = mockRecommendations.filter(r => r.priority === 'low');

  const totalPotentialRecovery = mockRecommendations.reduce(
    (sum, r) => sum + r.potentialRecovery, 0
  );
  const totalAtRisk = mockRecommendations.reduce(
    (sum, r) => sum + r.stockValue, 0
  );

  const handleAction = (recommendation: Recommendation) => {
    toast({
      title: 'Action initiated',
      description: `Processing ${recommendation.suggestion} action for ${recommendation.itemName}. This would typically send data to your backend API.`,
    });
  };

  return (
    <DashboardLayout title="Action Plan">
      <div className="space-y-6">
        {/* Summary */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-primary" />
                <p className="text-sm text-muted-foreground">Total Actions</p>
              </div>
              <p className="text-2xl font-bold mt-1">{mockRecommendations.length}</p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-destructive">
            <CardContent className="pt-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                <p className="text-sm text-muted-foreground">High Priority</p>
              </div>
              <p className="text-2xl font-bold mt-1">{highPriority.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">Total at Risk</p>
              <p className="text-2xl font-bold mt-1 text-destructive">
                {formatCurrency(totalAtRisk)}
              </p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-success">
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">Potential Recovery</p>
              <p className="text-2xl font-bold mt-1 text-success">
                {formatCurrency(totalPotentialRecovery)}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs for priority */}
        <Tabs defaultValue="all" className="space-y-4">
          <TabsList>
            <TabsTrigger value="all" className="gap-2">
              All
              <Badge variant="secondary" className="ml-1">{mockRecommendations.length}</Badge>
            </TabsTrigger>
            <TabsTrigger value="high" className="gap-2">
              <AlertTriangle className="h-3.5 w-3.5" />
              High
              <Badge variant="secondary" className="ml-1">{highPriority.length}</Badge>
            </TabsTrigger>
            <TabsTrigger value="medium" className="gap-2">
              <Clock className="h-3.5 w-3.5" />
              Medium
              <Badge variant="secondary" className="ml-1">{mediumPriority.length}</Badge>
            </TabsTrigger>
            <TabsTrigger value="low" className="gap-2">
              <CheckCircle className="h-3.5 w-3.5" />
              Low
              <Badge variant="secondary" className="ml-1">{lowPriority.length}</Badge>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {mockRecommendations.map(rec => (
                <RecommendationCard 
                  key={rec.id} 
                  recommendation={rec} 
                  onAction={handleAction}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="high" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {highPriority.map(rec => (
                <RecommendationCard 
                  key={rec.id} 
                  recommendation={rec} 
                  onAction={handleAction}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="medium" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {mediumPriority.map(rec => (
                <RecommendationCard 
                  key={rec.id} 
                  recommendation={rec} 
                  onAction={handleAction}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="low" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {lowPriority.map(rec => (
                <RecommendationCard 
                  key={rec.id} 
                  recommendation={rec} 
                  onAction={handleAction}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
