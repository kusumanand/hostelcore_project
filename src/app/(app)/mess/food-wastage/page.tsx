"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function FoodWastagePage() {
  return (
    <ModulePage
      title="Food Wastage"
      description="Manage and track Food Wastage operations. This module provides tools for Food Wastage."
      icon={<Hammer size={22} />}
    />
  );
}
