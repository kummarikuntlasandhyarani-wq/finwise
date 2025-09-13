import type { Category } from "@/lib/types";
import {
  UtensilsCrossed,
  ShoppingCart,
  Car,
  Bolt,
  Receipt,
  Ticket,
  ShoppingBag,
  Plane,
  HeartPulse,
  GraduationCap,
  MoreHorizontal,
  LucideProps,
} from "lucide-react";
import React from "react";

const iconMap: Record<Category, React.ElementType<LucideProps>> = {
  Food: UtensilsCrossed,
  Groceries: ShoppingCart,
  Transportation: Car,
  Utilities: Bolt,
  Bills: Receipt,
  Entertainment: Ticket,
  Shopping: ShoppingBag,
  Travel: Plane,
  Health: HeartPulse,
  Education: GraduationCap,
  Other: MoreHorizontal,
};

export function CategoryIcon({
  category,
  ...props
}: { category: Category } & LucideProps) {
  const Icon = iconMap[category] || MoreHorizontal;
  return <Icon {...props} className="h-4 w-4" />;
}
