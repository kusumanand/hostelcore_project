"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function AuditLogsPage() {
  return (
    <ModulePage
      title="Audit Logs"
      description="Manage and track Audit Logs operations. This module provides tools for Audit Logs."
      icon={<Hammer size={22} />}
    />
  );
}
