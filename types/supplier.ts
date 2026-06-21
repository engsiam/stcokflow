export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  outstandingPayment: number;
  status: "active" | "inactive";
  createdAt: string;
}
