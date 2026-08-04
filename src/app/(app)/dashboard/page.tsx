"use client";

import { useAuth } from "@/lib/auth/auth-context";
import SuperAdminDashboard from "@/components/dashboards/SuperAdminDashboard";
import AdminDashboard from "@/components/dashboards/AdminDashboard";
import HrDashboard from "@/components/dashboards/HrDashboard";
import StaffManagerDashboard from "@/components/dashboards/StaffManagerDashboard";
import WardenDashboard from "@/components/dashboards/WardenDashboard";
import AccountantDashboard from "@/components/dashboards/AccountantDashboard";
import ReceptionistDashboard from "@/components/dashboards/ReceptionistDashboard";
import StudentDashboard from "@/components/dashboards/StudentDashboard";
import ParentDashboard from "@/components/dashboards/ParentDashboard";
import LibrarianDashboard from "@/components/dashboards/LibrarianDashboard";
import SecurityGuardDashboard from "@/components/dashboards/SecurityGuardDashboard";
import MessManagerDashboard from "@/components/dashboards/MessManagerDashboard";
import StoreManagerDashboard from "@/components/dashboards/StoreManagerDashboard";
import MedicalOfficerDashboard from "@/components/dashboards/MedicalOfficerDashboard";
import { type Role } from "@/lib/config/roles";

const DASHBOARD_BY_ROLE: Record<Role, React.ComponentType> = {
  super_admin: SuperAdminDashboard,
  admin: AdminDashboard,
  warden: WardenDashboard,
  accountant: AccountantDashboard,
  hr: HrDashboard,
  staff_manager: StaffManagerDashboard,
  store_manager: StoreManagerDashboard,
  mess_manager: MessManagerDashboard,
  security_guard: SecurityGuardDashboard,
  medical_officer: MedicalOfficerDashboard,
  librarian: LibrarianDashboard,
  receptionist: ReceptionistDashboard,
  student: StudentDashboard,
  parent: ParentDashboard,
};

export default function DashboardPage() {
  const { user } = useAuth();

  if (!user) return null;

  const DashboardComponent = DASHBOARD_BY_ROLE[user.role] ?? StudentDashboard;
  return <DashboardComponent />;
}