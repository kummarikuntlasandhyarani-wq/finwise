export const CATEGORIES = [
  "Food",
  "Groceries",
  "Transportation",
  "Utilities",
  "Bills",
  "Entertainment",
  "Shopping",
  "Travel",
  "Health",
  "Education",
  "Other",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type Transaction = {
  id: string;
  date: string; // ISO string
  description: string;
  amount: number;
  category: Category;
};

export type Budget = {
  category: Category;
  limit: number;
};

export type PredictedSpending = {
  category: Category;
  predictedAmount: number;
  confidence: number;
};
