"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function VendorPurchasePage() {
  return (
    <ModulePage
      title="Vendor Purchase"
      description="Manage and track Vendor Purchase operations. This module provides tools for Vendor Purchase."
      icon={<Hammer size={22} />}
    />
  );
}
