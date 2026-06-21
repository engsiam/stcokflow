export type ExpenseCategory =
  | "rent"
  | "electricity"
  | "salary"
  | "utilities"
  | "transport"
  | "others";

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: ExpenseCategory;
  paidBy: string;
  date: string;
  note: string;
  createdAt: string;
}
