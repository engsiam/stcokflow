import type { Supplier } from "../types/index.ts";

export const suppliers: Supplier[] = [
  {
    id: "s1",
    name: "ঢাকা ডিস্ট্রিবিউশন লিমিটেড",
    contactPerson: "মি. হাসান",
    phone: "01711-111111",
    email: "hasan@dhakadist.com",
    address: "৩২, কাওরান বাজার, ঢাকা",
    outstandingPayment: 45000,
    status: "active",
    createdAt: "2025-06-01",
  },
  {
    id: "s2",
    name: "চট্টগ্রাম ট্রেডিং কর্পোরেশন",
    contactPerson: "মি. করিম",
    phone: "01722-222222",
    email: "karim@ctgtrading.com",
    address: "১৫, আগ্রাবাদ, চট্টগ্রাম",
    outstandingPayment: 0,
    status: "active",
    createdAt: "2025-06-15",
  },
  {
    id: "s3",
    name: "খুলনা হোলসেল মার্ট",
    contactPerson: "মিসেস ফাতেমা",
    phone: "01733-333333",
    email: "fatema@khulnamart.com",
    address: "৮, শিববাড়ি মোড়, খুলনা",
    outstandingPayment: 12500,
    status: "active",
    createdAt: "2025-07-01",
  },
  {
    id: "s4",
    name: "রাজশাহী কসমেটিক্স সাপ্লাই",
    contactPerson: "মি. রহমান",
    phone: "01744-444444",
    email: "rahman@rajcosmetics.com",
    address: "২৫, সাহেব বাজার, রাজশাহী",
    outstandingPayment: 0,
    status: "inactive",
    createdAt: "2025-08-10",
  },
  {
    id: "s5",
    name: "সিলেট ফার্মাসিউটিক্যাল ডিস্ট্রিবিউটর",
    contactPerson: "মি. হোসেন",
    phone: "01755-555555",
    email: "hossain@sylpharma.com",
    address: "১২, জিন্দাবাজার, সিলেট",
    outstandingPayment: 28000,
    status: "active",
    createdAt: "2025-09-05",
  },
];

export function getSupplierById(id: string): Supplier | undefined {
  return suppliers.find((s) => s.id === id);
}
