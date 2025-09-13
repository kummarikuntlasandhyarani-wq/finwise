"use client";

import { useMemo } from "react";
import { Pie, PieChart, Cell } from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import type { Transaction } from "@/lib/types";

interface SpendingPieChartProps {
  transactions: Transaction[];
}

export function SpendingPieChart({ transactions }: SpendingPieChartProps) {
  const { chartData, chartConfig } = useMemo(() => {
    const spendingByCategory: { [key: string]: number } = {};
    transactions.forEach((t) => {
      spendingByCategory[t.category] =
        (spendingByCategory[t.category] || 0) + t.amount;
    });

    const chartData = Object.entries(spendingByCategory).map(
      ([category, amount]) => ({
        category,
        amount,
        fill: `var(--color-${category.toLowerCase()})`,
      })
    );
    
    const chartConfig = chartData.reduce((acc, { category }) => {
        acc[category.toLowerCase()] = { label: category };
        return acc;
    }, {} as any);

    return { chartData, chartConfig };
  }, [transactions]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending by Category</CardTitle>
        <CardDescription>
          A breakdown of your spending by category for this month.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex justify-center">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square w-full max-w-[300px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="amount"
              nameKey="category"
              innerRadius={60}
              strokeWidth={5}
            >
                {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
            </Pie>
            <ChartLegend
              content={<ChartLegendContent nameKey="category" />}
              className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
