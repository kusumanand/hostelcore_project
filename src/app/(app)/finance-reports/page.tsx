"use client";

import { FileBarChart2 } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function FinanceReportsPage() {
  return (
    <ModulePage
      title="Reports"
      description="Financial summaries, collections and revenue reports."
      icon={<FileBarChart2 size={22} />}
    />
  );
}
