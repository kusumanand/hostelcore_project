"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function MessBillingPage() {
  return (
    <ModulePage
      title="Mess Billing"
      description="Manage and track Mess Billing operations. This module provides tools for Mess Billing."
      icon={<Hammer size={22} />}
    />
  );
}
