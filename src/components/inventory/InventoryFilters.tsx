import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, Filter, X } from 'lucide-react';
import { StockClassification } from '@/types/inventory';

interface InventoryFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  classification: StockClassification | 'all';
  onClassificationChange: (value: StockClassification | 'all') => void;
  category: string;
  onCategoryChange: (value: string) => void;
  categories: string[];
  onClearFilters: () => void;
}

export function InventoryFilters({
  search,
  onSearchChange,
  classification,
  onClassificationChange,
  category,
  onCategoryChange,
  categories,
  onClearFilters,
}: InventoryFiltersProps) {
  const hasFilters = search || classification !== 'all' || category !== 'all';

  return (
    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by SKU or name..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
        />
      </div>
      
      <div className="flex gap-2 flex-wrap">
        <Select value={classification} onValueChange={(v) => onClassificationChange(v as StockClassification | 'all')}>
          <SelectTrigger className="w-[150px]">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Classification" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="dead">Dead Stock</SelectItem>
            <SelectItem value="slow-moving">Slow Moving</SelectItem>
            <SelectItem value="healthy">Healthy</SelectItem>
          </SelectContent>
        </Select>

        <Select value={category} onValueChange={onCategoryChange}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>{cat}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {hasFilters && (
          <Button variant="ghost" size="icon" onClick={onClearFilters}>
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
