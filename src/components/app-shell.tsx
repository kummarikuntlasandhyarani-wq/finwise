import { SidebarProvider } from "@/components/ui/sidebar";
import { AppProvider } from "@/contexts/app-provider";
import { SidebarNav } from "./sidebar-nav";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <SidebarProvider>
        <SidebarNav />
        <main className="flex-1">{children}</main>
      </SidebarProvider>
    </AppProvider>
  );
}
