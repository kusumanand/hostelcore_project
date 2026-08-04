"use client";

import RouteGuard from "@/components/ui/RouteGuard";
import Sidebar from "@/components/ui/Sidebar";
import { SidebarProvider } from "@/lib/contexts/sidebar-context";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <RouteGuard>
        <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-navy-950">
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
            {children}
          </div>
        </div>
      </RouteGuard>
    </SidebarProvider>
  );
}
