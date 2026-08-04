"use client";

import { BookmarkCheck } from "lucide-react";
import ModulePage from "@/components/ui/ModulePage";

export default function ReservationsPage() {
  return (
    <ModulePage
      title="Reservations"
      description="Manage book reservation requests."
      icon={<BookmarkCheck size={22} />}
    />
  );
}
