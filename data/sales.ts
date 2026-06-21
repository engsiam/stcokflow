import type { Sale } from "../types/index.ts";

export const sales: Sale[] = [
  {
    id: "sal1",
    invoiceNumber: "INV-2026-0001",
    customerName: "ফাতিমা রহমান",
    items: [{
      productId: "p1",
      productName: "পারসোনা শ্যাম্পু ২০০মিলি",
      quantity: 2,
      unitPrice: 250,
      costPrice: 180,
    }],
    totalAmount: 500,
    profit: 140,
    soldAt: "2026-06-20",
  },
  {
    id: "sal2",
    invoiceNumber: "INV-2026-0002",
    customerName: "নুসরাত জাহান",
    items: [{
      productId: "p5",
      productName: "রেড বুল এনার্জি ড্রিংক ২৫০মিলি",
      quantity: 3,
      unitPrice: 150,
      costPrice: 90,
    }],
    totalAmount: 450,
    profit: 180,
    soldAt: "2026-06-20",
  },
  {
    id: "sal3",
    invoiceNumber: "INV-2026-0003",
    customerName: "তাসনিম আলম",
    items: [{
      productId: "p3",
      productName: "ক্লোজআপ টুথপেস্ট ১৫০গ্রাম",
      quantity: 5,
      unitPrice: 85,
      costPrice: 55,
    }, {
      productId: "p6",
      productName: "লাক্স সোপ ৭৫গ্রাম",
      quantity: 2,
      unitPrice: 55,
      costPrice: 35,
    }],
    totalAmount: 535,
    profit: 190,
    soldAt: "2026-06-19",
  },
  {
    id: "sal4",
    invoiceNumber: "INV-2026-0004",
    customerName: "সাদিয়া ইসলাম",
    items: [{
      productId: "p7",
      productName: "নিভিয়া ক্রিম ৫০মিলি",
      quantity: 1,
      unitPrice: 250,
      costPrice: 160,
    }],
    totalAmount: 250,
    profit: 90,
    soldAt: "2026-06-19",
  },
  {
    id: "sal5",
    invoiceNumber: "INV-2026-0005",
    customerName: "মালিহা হাসান",
    items: [{
      productId: "p11",
      productName: "প্যান্টিন শ্যাম্পু ৩৭৫মিলি",
      quantity: 2,
      unitPrice: 420,
      costPrice: 280,
    }],
    totalAmount: 840,
    profit: 280,
    soldAt: "2026-06-18",
  },
  {
    id: "sal6",
    invoiceNumber: "INV-2026-0006",
    customerName: "ফারজানা খান",
    items: [{
      productId: "p4",
      productName: "টিফাল কুকওয়্যার সেট",
      quantity: 1,
      unitPrice: 1850,
      costPrice: 1200,
    }],
    totalAmount: 1850,
    profit: 650,
    soldAt: "2026-06-18",
  },
  {
    id: "sal7",
    invoiceNumber: "INV-2026-0007",
    customerName: "আরিফা সুলতানা",
    items: [{
      productId: "p1",
      productName: "পারসোনা শ্যাম্পু ২০০মিলি",
      quantity: 1,
      unitPrice: 250,
      costPrice: 180,
    }, {
      productId: "p10",
      productName: "স্যাভলন এন্টিসেপটিক ১০০মিলি",
      quantity: 2,
      unitPrice: 110,
      costPrice: 70,
    }],
    totalAmount: 470,
    profit: 150,
    soldAt: "2026-06-17",
  },
];

export function getSalesSummary() {
  const totalRevenue = sales.reduce((s, r) => s + r.totalAmount, 0);
  const totalProfit = sales.reduce((s, r) => s + r.profit, 0);
  return { totalRevenue, totalProfit, totalOrders: sales.length };
}
