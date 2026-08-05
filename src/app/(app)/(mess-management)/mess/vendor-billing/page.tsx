"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function VendorBillingPage() {
  return (
    <ModulePage
      title="Vendor Billing"
      description="Manage and track Vendor Billing operations. This module provides tools for Vendor Billing."
      icon={<Hammer size={22} />}
    />
  );
}
