"use client";

import { Bus } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function TransportPage() {
  return (
    <ModulePage
      title="Transport"
      description="Manage hostel transport routes and vehicle schedules."
      icon={<Bus size={22} />}
    />
  );
}
