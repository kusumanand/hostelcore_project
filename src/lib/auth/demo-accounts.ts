import { type Role } from "@/lib/config/roles";

export type DemoAccount = {
  role: string;
  roleKey: Role;
  email: string;
  password: string;
};

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    role: "Super Admin",
    roleKey: "super_admin",
    email: "superadmin@hostelcore.com",
    password: "Super@123",
  },
  {
    role: "Admin",
    roleKey: "admin",
    email: "admin@hostelcore.com",
    password: "Admin@123",
  },
  {
    role: "Warden",
    roleKey: "warden",
    email: "warden@hostelcore.com",
    password: "Warden@123",
  },
  {
    role: "Accountant",
    roleKey: "accountant",
    email: "accounts@hostelcore.com",
    password: "Account@123",
  },
  {
    role: "HR",
    roleKey: "hr",
    email: "hr@hostelcore.com",
    password: "HR@123",
  },
  {
    role: "Staff Manager",
    roleKey: "staff_manager",
    email: "staffmanager@hostelcore.com",
    password: "Staff@123",
  },
  {
    role: "Store Manager",
    roleKey: "store_manager",
    email: "store@hostelcore.com",
    password: "Store@123",
  },
  {
    role: "Mess Manager",
    roleKey: "mess_manager",
    email: "mess@hostelcore.com",
    password: "Mess@123",
  },
  {
    role: "Security Guard",
    roleKey: "security_guard",
    email: "security@hostelcore.com",
    password: "Security@123",
  },
  {
    role: "Medical Officer",
    roleKey: "medical_officer",
    email: "medical@hostelcore.com",
    password: "Med@123",
  },
  {
    role: "Librarian",
    roleKey: "librarian",
    email: "librarian@hostelcore.com",
    password: "Lib@123",
  },
  {
    role: "Receptionist",
    roleKey: "receptionist",
    email: "reception@hostelcore.com",
    password: "Reception@123",
  },
  {
    role: "Student",
    roleKey: "student",
    email: "student@hostelcore.com",
    password: "Student@123",
  },
  {
    role: "Parent",
    roleKey: "parent",
    email: "parent@hostelcore.com",
    password: "Parent@123",
  },
];