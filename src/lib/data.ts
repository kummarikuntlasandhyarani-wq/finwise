import type { Transaction, Budget, Category } from "@/lib/types";
import { CATEGORIES } from "@/lib/types";

export const initialTransactions: Transaction[] = [
  {
    id: "1",
    date: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(),
    description: "Morning Coffee",
    amount: 4.5,
    category: "Food",
  },
  {
    id: "2",
    date: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(),
    description: "Monthly train pass",
    amount: 85.0,
    category: "Transportation",
  },
  {
    id: "3",
    date: new Date(new Date().setDate(new Date().getDate() - 3)).toISOString(),
    description: "Weekly groceries",
    amount: 124.2,
    category: "Groceries",
  },
  {
    id: "4",
    date: new Date(new Date().setDate(new Date().getDate() - 4)).toISOString(),
    description: "Electricity Bill",
    amount: 75.6,
    category: "Utilities",
  },
  {
    id: "5",
    date: new Date(new Date().setDate(new Date().getDate() - 5)).toISOString(),
    description: "Movie tickets",
    amount: 30.0,
    category: "Entertainment",
  },
  {
    id: "6",
    date: new Date(new Date().setDate(new Date().getDate() - 6)).toISOString(),
    description: "New pair of shoes",
    amount: 150.0,
    category: "Shopping",
  },
  {
    id: "7",
    date: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString(),
    description: "Restaurant dinner",
    amount: 65.0,
    category: "Food",
  },
];

export const initialBudgets: Budget[] = CATEGORIES.map((category) => ({
  category,
  limit:
    category === "Groceries"
      ? 400
      : category === "Shopping"
      ? 250
      : category === "Food"
      ? 200
      : 150,
}));
