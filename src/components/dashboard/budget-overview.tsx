"use client";

import { useMemo } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CategoryIcon } from "./category-icon";
import type { Transaction, Budget } from "@/lib/types";
import { EditBudgetsDialog } from "./edit-budgets-dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

interface BudgetOverviewProps {
  transactions: Transaction[];
  budgets: Budget[];
}

export function BudgetOverview({ transactions, budgets }: BudgetOverviewProps) {
  const budgetStatus = useMemo(() => {
    return budgets.map((budget) => {
      const spent = transactions
        .filter((t) => t.category === budget.category)
        .reduce((sum, t) => sum + t.amount, 0);
      const progress = budget.limit > 0 ? (spent / budget.limit) * 100 : 0;
      return { ...budget, spent, progress };
    });
  }, [transactions, budgets]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Budget Overview</CardTitle>
          <CardDescription>
            Your spending vs. your budget for each category.
          </CardDescription>
        </div>
        <EditBudgetsDialog>
          <Button variant="outline">Edit Budgets</Button>
        </EditBudgetsDialog>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-72">
          <div className="space-y-4 pr-6">
            {budgetStatus.map((status) => (
              <div key={status.category}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <CategoryIcon category={status.category} />
                    <span className="font-medium text-sm">{status.category}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ${status.spent.toFixed(2)} / ${status.limit.toFixed(2)}
                  </span>
                </div>
                <Progress value={status.progress} />
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
