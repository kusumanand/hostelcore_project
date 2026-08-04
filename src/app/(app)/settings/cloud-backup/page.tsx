"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function CloudBackupPage() {
  return (
    <ModulePage
      title="Cloud Backup"
      description="Manage and track Cloud Backup operations. This module provides tools for Cloud Backup."
      icon={<Hammer size={22} />}
    />
  );
}
