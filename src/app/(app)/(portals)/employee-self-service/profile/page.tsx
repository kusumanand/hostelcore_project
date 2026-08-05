"use client";

import { useState } from "react";
import { User, Mail, Phone, Building2, Calendar, MapPin, DollarSign, BadgeAlert, Save, Camera } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import ProfileField from "@/components/ui/ProfileField";

const EMPLOYEE_PROFILE = {
  staffId: "STF-2001",
  staffName: "Vikram Sharma",
  email: "vikram.sharma@hostel.in",
  phone: "+91 98765 43210",
  role: "Warden",
  department: "Administration",
  joinDate: "01 Mar 2021",
  salary: "₹35,000 - ₹40,000",
  reportsTo: "Admin",
  address: "123 Delhi Road, New Delhi",
  emergencyContact: "Priya Sharma · +91 87654 32109",
  bloodGroup: "B+",
  dateOfBirth: "15 Aug 1988",
  nationality: "Indian",
  qualification: "M.A. Sociology",
  experience: "8 Years",
};

export default function EmployeeProfilePage() {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="Employee Self Service · My Profile" />

      {/* Profile Header */}
      <section className="card p-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <div className="relative">
            <span className="flex h-20 w-20 items-center justify-center rounded-full gold-gradient text-2xl font-bold text-navy-950">
              VS
            </span>
            <button className="absolute -bottom-1 -right-1 bg-white dark:bg-navy-800 rounded-full p-1.5 border border-slate-200 dark:border-navy-600 shadow-sm hover:bg-slate-50 dark:hover:bg-navy-700 transition">
              <Camera size={14} className="text-slate-500" />
            </button>
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-xl font-bold text-slate-800 dark:text-white">{EMPLOYEE_PROFILE.staffName}</h1>
            <p className="text-[13px] text-slate-500 dark:text-slate-400">{EMPLOYEE_PROFILE.role} · {EMPLOYEE_PROFILE.department}</p>
            <p className="text-[12px] text-slate-400">Employee ID: {EMPLOYEE_PROFILE.staffId}</p>
            <div className="mt-3 flex items-center justify-center sm:justify-start gap-4">
              <div className="flex items-center gap-1.5 text-[12px] text-slate-500">
                <Mail size={13} />
                <span>{EMPLOYEE_PROFILE.email}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[12px] text-slate-500">
                <Phone size={13} />
                <span>{EMPLOYEE_PROFILE.phone}</span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`px-4 py-2 text-[12px] font-semibold rounded-lg transition ${isEditing ? "bg-emerald-600 text-white hover:bg-emerald-700" : "gold-gradient text-navy-950 hover:brightness-105"}`}
          >
            {isEditing ? "Save Changes" : "Edit Profile"}
          </button>
        </div>
      </section>

      {/* Personal Information */}
      <section className="card p-5">
        <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
          <User size={16} className="text-gold" />
          Personal Information
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <ProfileField label="Full Name" value={EMPLOYEE_PROFILE.staffName} />
          <ProfileField label="Date of Birth" value={EMPLOYEE_PROFILE.dateOfBirth} />
          <ProfileField label="Blood Group" value={EMPLOYEE_PROFILE.bloodGroup} />
          <ProfileField label="Nationality" value={EMPLOYEE_PROFILE.nationality} />
          <ProfileField label="Qualification" value={EMPLOYEE_PROFILE.qualification} />
          <ProfileField label="Experience" value={EMPLOYEE_PROFILE.experience} />
        </div>
      </section>

      {/* Contact Information */}
      <section className="card p-5">
        <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
          <Mail size={16} className="text-gold" />
          Contact Information
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <ProfileField label="Email Address" value={EMPLOYEE_PROFILE.email} />
          <ProfileField label="Phone Number" value={EMPLOYEE_PROFILE.phone} />
          <ProfileField label="Address" value={EMPLOYEE_PROFILE.address} />
          <ProfileField label="Emergency Contact" value={EMPLOYEE_PROFILE.emergencyContact} />
        </div>
      </section>

      {/* Employment Details */}
      <section className="card p-5">
        <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
          <Building2 size={16} className="text-gold" />
          Employment Details
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <ProfileField label="Employee ID" value={EMPLOYEE_PROFILE.staffId} />
          <ProfileField label="Department" value={EMPLOYEE_PROFILE.department} />
          <ProfileField label="Role / Designation" value={EMPLOYEE_PROFILE.role} />
          <ProfileField label="Join Date" value={EMPLOYEE_PROFILE.joinDate} />
          <ProfileField label="Reports To" value={EMPLOYEE_PROFILE.reportsTo} />
          <ProfileField label="Salary Range" value={EMPLOYEE_PROFILE.salary} />
        </div>
      </section>
    </main>
  );
}