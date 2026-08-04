"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function UserAccountsPage() {
  return (
    <ModulePage
      title="User Accounts"
      description="Manage and track User Accounts operations. This module provides tools for User Accounts."
      icon={<Hammer size={22} />}
    />
  );
}
