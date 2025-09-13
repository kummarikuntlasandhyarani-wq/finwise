"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import type {
  Transaction,
  Budget,
  Category,
  PredictedSpending,
} from "@/lib/types";
import { initialTransactions, initialBudgets } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import { categorizeExpense } from "@/ai/flows/categorize-expenses";
import { predictFutureSpending } from "@/ai/flows/predict-future-spending";

interface AppContextType {
  transactions: Transaction[];
  budgets: Budget[];
  addTransaction: (transaction: Omit<Transaction, "id" | "category">, category?: Category) => Promise<void>;
  updateBudgets: (newBudgets: Budget[]) => void;
  getCategorySuggestion: (description: string) => Promise<Category | null>;
  getSpendingPrediction: () => Promise<{ predictedSpending: PredictedSpending[]; insights: string }>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [transactions, setTransactions] =
    useState<Transaction[]>(initialTransactions);
  const [budgets, setBudgets] = useState<Budget[]>(initialBudgets);
  const { toast } = useToast();

  const getCategorySuggestion = async (description: string): Promise<Category | null> => {
    try {
      const result = await categorizeExpense({ description });
      return result.category as Category;
    } catch (error) {
      console.error("Error categorizing expense:", error);
      return null;
    }
  };

  const addTransaction = async (newTransactionData: Omit<Transaction, "id" | "category">, manualCategory?: Category) => {
    let category: Category = manualCategory || "Other";

    if (!manualCategory) {
        const suggestedCategory = await getCategorySuggestion(newTransactionData.description);
        if (suggestedCategory) {
            category = suggestedCategory;
        }
    }
    
    const newTransaction: Transaction = {
      ...newTransactionData,
      id: new Date().getTime().toString(),
      category,
    };

    const updatedTransactions = [...transactions, newTransaction];
    setTransactions(updatedTransactions);

    const budget = budgets.find((b) => b.category === newTransaction.category);
    if (budget) {
      const spent = updatedTransactions
        .filter((t) => t.category === newTransaction.category)
        .reduce((sum, t) => sum + t.amount, 0);

      if (spent >= budget.limit) {
        toast({
          variant: "destructive",
          title: "Budget Exceeded",
          description: `You have exceeded your budget for ${newTransaction.category}.`,
        });
      } else if (spent / budget.limit >= 0.9) {
        toast({
          title: "Budget Alert",
          description: `You are approaching your budget limit for ${newTransaction.category}.`,
        });
      }
    }
  };

  const updateBudgets = (newBudgets: Budget[]) => {
    setBudgets(newBudgets);
    toast({
      title: "Budgets Updated",
      description: "Your new budget limits have been saved.",
    });
  };

  const getSpendingPrediction = async () => {
    const historicalData = JSON.stringify(transactions);
    const currentBudget = JSON.stringify(budgets);

    try {
      const result = await predictFutureSpending({
        historicalData,
        currentBudget,
        predictionMonths: 1,
      });
      const predictedSpending = JSON.parse(result.predictedSpending);
      return { predictedSpending, insights: result.insights };
    } catch (error) {
      console.error("Error predicting future spending:", error);
      toast({
        variant: "destructive",
        title: "Prediction Failed",
        description: "Could not generate spending prediction at this time.",
      });
      return { predictedSpending: [], insights: "" };
    }
  };


  return (
    <AppContext.Provider
      value={{
        transactions,
        budgets,
        addTransaction,
        updateBudgets,
        getCategorySuggestion,
        getSpendingPrediction,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
