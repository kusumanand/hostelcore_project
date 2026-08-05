"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function NotificationsPage() {
  return (
    <ModulePage
      title="Notifications"
      description="Manage and track Notifications operations. This module provides tools for Notifications."
      icon={<Hammer size={22} />}
    />
  );
}
