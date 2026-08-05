"use client";

import { Hammer } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function FoodRatingPage() {
  return (
    <ModulePage
      title="Food Rating"
      description="Manage and track Food Rating operations. This module provides tools for Food Rating."
      icon={<Hammer size={22} />}
    />
  );
}
