"use client";

import { useApp } from "@/contexts/app-provider";
import { MainHeader } from "../main-header";
import { OverviewCards } from "./overview-cards";
import { SpendingPieChart } from "./spending-pie-chart";
import { SpendingBarChart } from "./spending-bar-chart";
import { RecentTransactionsTable } from "./recent-transactions-table";
import { BudgetOverview } from "./budget-overview";
import { PredictiveAnalysis } from "./predictive-analysis";

export function DashboardClient() {
  const { transactions, budgets } = useApp();

  return (
    <div className="flex h-full flex-col">
      <MainHeader />
      <main className="flex-1 overflow-y-auto p-6">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-3">
            <OverviewCards transactions={transactions} budgets={budgets} />
          </div>
          <div className="lg:col-span-2">
            <SpendingBarChart transactions={transactions} />
          </div>
          <div>
            <SpendingPieChart transactions={transactions} />
          </div>
          <div className="lg:col-span-3">
            <RecentTransactionsTable transactions={transactions} />
          </div>
           <div className="lg:col-span-2">
             <BudgetOverview transactions={transactions} budgets={budgets} />
          </div>
          <div>
             <PredictiveAnalysis />
          </div>
        </div>
      </main>
    </div>
  );
}
