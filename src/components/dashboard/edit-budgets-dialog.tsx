"use client";

import { useState, ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useApp } from "@/contexts/app-provider";
import type { Budget } from "@/lib/types";
import { ScrollArea } from "../ui/scroll-area";

export function EditBudgetsDialog({ children }: { children: ReactNode }) {
  const { budgets, updateBudgets } = useApp();
  const [open, setOpen] = useState(false);
  const [localBudgets, setLocalBudgets] = useState<Budget[]>(budgets);

  const handleBudgetChange = (category: string, value: string) => {
    setLocalBudgets(
      localBudgets.map((b) =>
        b.category === category ? { ...b, limit: parseFloat(value) || 0 } : b
      )
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateBudgets(localBudgets);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Edit Budgets</DialogTitle>
            <DialogDescription>
              Set your monthly spending limits for each category.
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="h-72 my-4">
          <div className="grid gap-4 py-4 pr-6">
            {localBudgets.map((budget) => (
              <div key={budget.category} className="grid grid-cols-3 items-center gap-4">
                <Label htmlFor={budget.category} className="text-right">
                  {budget.category}
                </Label>
                <Input
                  id={budget.category}
                  type="number"
                  value={budget.limit}
                  onChange={(e) => handleBudgetChange(budget.category, e.target.value)}
                  className="col-span-2"
                />
              </div>
            ))}
          </div>
          </ScrollArea>
          <DialogFooter>
            <Button type="submit">Save Changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
