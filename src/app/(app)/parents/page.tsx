"use client";

import { Users2 } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function ParentsPage() {
  return (
    <ModulePage
      title="Parents"
      description="Parent and guardian contacts linked to every resident."
      icon={<Users2 size={22} />}
    />
  );
}
