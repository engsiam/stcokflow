import type { PurchaseOrder } from "../types/index.ts";

export const purchases: PurchaseOrder[] = [
  {
    id: "po1",
    orderNumber: "PO-2026-0001",
    supplierId: "s1",
    items: [{
      productId: "p1",
      productName: "পারসোনা শ্যাম্পু ২০০মিলি",
      quantity: 100,
      unitCost: 180,
    }],
    totalCost: 18000,
    status: "received",
    orderedAt: "2026-06-01",
    receivedAt: "2026-06-05",
  },
  {
    id: "po2",
    orderNumber: "PO-2026-0002",
    supplierId: "s2",
    items: [{
      productId: "p3",
      productName: "ক্লোজআপ টুথপেস্ট ১৫০গ্রাম",
      quantity: 200,
      unitCost: 55,
    }, {
      productId: "p5",
      productName: "রেড বুল এনার্জি ড্রিংক ২৫০মিলি",
      quantity: 150,
      unitCost: 90,
    }],
    totalCost: 24500,
    status: "received",
    orderedAt: "2026-06-05",
    receivedAt: "2026-06-10",
  },
  {
    id: "po3",
    orderNumber: "PO-2026-0003",
    supplierId: "s3",
    items: [{
      productId: "p4",
      productName: "টিফাল কুকওয়্যার সেট",
      quantity: 30,
      unitCost: 1200,
    }],
    totalCost: 36000,
    status: "pending",
    orderedAt: "2026-06-15",
  },
  {
    id: "po4",
    orderNumber: "PO-2026-0004",
    supplierId: "s4",
    items: [{
      productId: "p7",
      productName: "নিভিয়া ক্রিম ৫০মিলি",
      quantity: 50,
      unitCost: 160,
    }, {
      productId: "p10",
      productName: "স্যাভলন এন্টিসেপটিক ১০০মিলি",
      quantity: 100,
      unitCost: 70,
    }],
    totalCost: 15000,
    status: "pending",
    orderedAt: "2026-06-18",
  },
  {
    id: "po5",
    orderNumber: "PO-2026-0005",
    supplierId: "s1",
    items: [{
      productId: "p11",
      productName: "প্যান্টিন শ্যাম্পু ৩৭৫মিলি",
      quantity: 40,
      unitCost: 280,
    }],
    totalCost: 11200,
    status: "cancelled",
    orderedAt: "2026-06-12",
  },
];

export function getPurchaseById(id: string): PurchaseOrder | undefined {
  return purchases.find((p) => p.id === id);
}
