"use client";

import { Settings } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function SystemSettingsPage() {
  return (
    <ModulePage
      title="System Settings"
      description="Branch, billing and platform-wide configuration."
      icon={<Settings size={22} />}
    />
  );
}
