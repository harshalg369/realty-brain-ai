import { useState, useMemo } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { InventoryTable } from '@/components/inventory/InventoryTable';
import { InventoryFilters } from '@/components/inventory/InventoryFilters';
import { mockInventoryItems } from '@/data/mockData';
import { StockClassification, InventoryItem } from '@/types/inventory';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useSearchParams } from 'react-router-dom';

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export default function Inventory() {
  const [searchParams] = useSearchParams();
  const initialClassification = (searchParams.get('classification') as StockClassification | 'all') || 'all';
  
  const [search, setSearch] = useState('');
  const [classification, setClassification] = useState<StockClassification | 'all'>(initialClassification);
  const [category, setCategory] = useState<string>('all');

  const categories = useMemo(() => {
    return [...new Set(mockInventoryItems.map(item => item.category))];
  }, []);

  const filteredItems = useMemo(() => {
    return mockInventoryItems.filter(item => {
      const matchesSearch = !search || 
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.sku.toLowerCase().includes(search.toLowerCase());
      const matchesClassification = classification === 'all' || item.classification === classification;
      const matchesCategory = category === 'all' || item.category === category;
      return matchesSearch && matchesClassification && matchesCategory;
    });
  }, [search, classification, category]);

  const stats = useMemo(() => {
    const dead = filteredItems.filter(i => i.classification === 'dead');
    const slow = filteredItems.filter(i => i.classification === 'slow-moving');
    const healthy = filteredItems.filter(i => i.classification === 'healthy');
    return {
      total: filteredItems.length,
      dead: dead.length,
      slow: slow.length,
      healthy: healthy.length,
      totalValue: filteredItems.reduce((sum, i) => sum + i.stockValue, 0),
    };
  }, [filteredItems]);

  const handleClearFilters = () => {
    setSearch('');
    setClassification('all');
    setCategory('all');
  };

  return (
    <DashboardLayout title="Inventory">
      <div className="space-y-6">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Card>
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">Total Items</p>
              <p className="text-2xl font-bold">{stats.total}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">Dead Stock</p>
              <p className="text-2xl font-bold text-destructive">{stats.dead}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">Slow Moving</p>
              <p className="text-2xl font-bold text-warning">{stats.slow}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">Healthy</p>
              <p className="text-2xl font-bold text-success">{stats.healthy}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">Total Value</p>
              <p className="text-2xl font-bold">{formatCurrency(stats.totalValue)}</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <InventoryFilters
          search={search}
          onSearchChange={setSearch}
          classification={classification}
          onClassificationChange={setClassification}
          category={category}
          onCategoryChange={setCategory}
          categories={categories}
          onClearFilters={handleClearFilters}
        />

        {/* Table */}
        <InventoryTable items={filteredItems} />

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No items found matching your filters.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
