"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Transaction, Budget } from "@/lib/types";
import { DollarSign, ArrowRightLeft, Target, Wallet } from "lucide-react";
import { useMemo } from "react";

interface OverviewCardsProps {
  transactions: Transaction[];
  budgets: Budget[];
}

export function OverviewCards({ transactions, budgets }: OverviewCardsProps) {
  const { totalSpending, totalBudget, remainingBudget } = useMemo(() => {
    const totalSpending = transactions.reduce(
      (sum, t) => sum + t.amount,
      0
    );
    const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
    const remainingBudget = totalBudget - totalSpending;
    return { totalSpending, totalBudget, remainingBudget };
  }, [transactions, budgets]);

  const overviewData = [
    {
      title: "Total Spending",
      value: `$${totalSpending.toFixed(2)}`,
      icon: DollarSign,
      description: "This month",
    },
    {
      title: "Total Budget",
      value: `$${totalBudget.toFixed(2)}`,
      icon: Target,
      description: "For all categories",
    },
    {
      title: "Budget Remaining",
      value: `$${remainingBudget.toFixed(2)}`,
      icon: Wallet,
      description: remainingBudget > 0 ? "You're on track!" : "You're over budget",
    },
    {
      title: "Transactions",
      value: transactions.length.toString(),
      icon: ArrowRightLeft,
      description: "This month",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      {overviewData.map((item) => (
        <Card key={item.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
            <item.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{item.value}</div>
            <p className="text-xs text-muted-foreground">{item.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
