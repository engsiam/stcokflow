export type PurchaseStatus = "pending" | "received" | "cancelled";

export interface PurchaseItem {
  productId: string;
  productName: string;
  quantity: number;
  unitCost: number;
}

export interface PurchaseOrder {
  id: string;
  orderNumber: string;
  supplierId: string;
  items: PurchaseItem[];
  totalCost: number;
  status: PurchaseStatus;
  orderedAt: string;
  receivedAt?: string;
}
