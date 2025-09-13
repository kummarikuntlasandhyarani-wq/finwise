import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { AddTransactionDialog } from "./dashboard/add-transaction-dialog";

export function MainHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-card px-6">
      <h1 className="text-2xl font-bold font-headline text-primary">
        Dashboard
      </h1>
      <AddTransactionDialog>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Transaction
        </Button>
      </AddTransactionDialog>
    </header>
  );
}
