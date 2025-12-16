export type StockClassification = 'dead' | 'slow-moving' | 'healthy';

export type UserRole = 'owner' | 'manager';

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  quantity: number;
  purchaseDate: string;
  lastSaleDate: string | null;
  purchaseCost: number;
  sellingPrice: number;
  warehouse: string;
  classification: StockClassification;
  daysSinceLastSale: number;
  stockValue: number;
  riskScore: number;
}

export interface Recommendation {
  id: string;
  itemId: string;
  itemName: string;
  sku: string;
  classification: StockClassification;
  stockValue: number;
  suggestion: 'discount' | 'bundle' | 'transfer' | 'liquidate' | 'hold';
  discountPercentage?: number;
  bundleWith?: string[];
  transferTo?: string;
  reasoning: string;
  potentialRecovery: number;
  priority: 'high' | 'medium' | 'low';
}

export interface Alert {
  id: string;
  type: 'dead-stock-warning' | 'reorder-warning' | 'slow-moving-alert';
  itemId: string;
  itemName: string;
  message: string;
  createdAt: string;
  isRead: boolean;
}

export interface DashboardMetrics {
  totalInventoryValue: number;
  deadStockValue: number;
  slowMovingValue: number;
  healthyStockValue: number;
  capitalBlockedPercentage: number;
  totalItems: number;
  deadStockItems: number;
  slowMovingItems: number;
}

export interface CategoryBreakdown {
  category: string;
  deadStockValue: number;
  slowMovingValue: number;
  healthyValue: number;
  totalItems: number;
}

export interface AgeingBucket {
  range: string;
  value: number;
  itemCount: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  companyId: string;
  companyName: string;
}
