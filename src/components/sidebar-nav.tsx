"use client";
import {
  LayoutDashboard,
  ArrowRightLeft,
  PiggyBank,
  Settings,
  User,
  LogOut,
} from "lucide-react";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

const menuItems = [
  {
    icon: LayoutDashboard,
    label: "Dashboard",
    tooltip: "Dashboard",
    isActive: true,
  },
  {
    icon: ArrowRightLeft,
    label: "Transactions",
    tooltip: "Transactions",
    isActive: false,
  },
  { icon: PiggyBank, label: "Budgets", tooltip: "Budgets", isActive: false },
  { icon: Settings, label: "Settings", tooltip: "Settings", isActive: false },
];

export function SidebarNav() {
  return (
    <Sidebar>
      <SidebarHeader className="h-16 items-center justify-center">
        <div className="flex items-center gap-2">
          <Logo />
          <span className="text-xl font-bold font-headline">FinWise</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarGroup>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  isActive={item.isActive}
                  tooltip={{ children: item.tooltip, side: "right" }}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <Separator className="my-2" />
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={{ children: "User Profile", side: "right" }}
            >
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://picsum.photos/seed/1/100/100" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div className="flex flex-col text-left">
                <span className="font-semibold text-sm">Jane Doe</span>
                <span className="text-xs text-muted-foreground">
                  jane.doe@email.com
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip={{ children: "Log out", side: "right" }}>
              <LogOut />
              <span>Log out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
