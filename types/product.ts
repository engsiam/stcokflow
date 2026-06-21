export type ProductStatus = "active" | "inactive" | "out_of_stock";

export interface Product {
  id: string;
  name: string;
  sku: string;
  barcode: string;
  category: string;
  brand: string;
  costPrice: number;
  sellingPrice: number;
  stockQuantity: number;
  supplierId: string;
  status: ProductStatus;
  createdAt: string;
  updatedAt: string;
}
