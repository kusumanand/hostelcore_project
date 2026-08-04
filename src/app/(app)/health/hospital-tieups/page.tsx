"use client";

import { useState, useMemo } from "react";
import {
  Building2,
  Search,
  RefreshCw,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Star,
  Ambulance,
  User,
  Plus,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

interface HospitalTieup {
  id: string;
  hospitalName: string;
  address: string;
  phone: string;
  email: string;
  emergencyContact: string;
  distance: string;
  bedsAllocated: number;
  specialization: string[];
  agreementType: "emergency" | "full" | "referral";
  status: "active" | "inactive";
  rating: number;
  lastRenewal: string;
  nextRenewal: string;
  contactPerson: string;
}

const HOSPITALS: HospitalTieup[] = [
  { id: "HOS-001", hospitalName: "City Hospital", address: "123 Main Road, City Center", phone: "+91-98765-43210", email: "emergency@cityhospital.com", emergencyContact: "+91-98765-43211", distance: "2.5 km", bedsAllocated: 10, specialization: ["Emergency", "General Medicine", "Orthopedics", "Cardiology"], agreementType: "full", status: "active", rating: 4.5, lastRenewal: "2026-01-15", nextRenewal: "2027-01-15", contactPerson: "Dr. Rajesh Kumar" },
  { id: "HOS-002", hospitalName: "University Health Center", address: "Campus Road, University Area", phone: "+91-87654-32109", email: "health@university.edu", emergencyContact: "+91-87654-32108", distance: "0.5 km", bedsAllocated: 5, specialization: ["General Medicine", "Pediatrics", "Vaccination", "First Aid"], agreementType: "full", status: "active", rating: 4.2, lastRenewal: "2026-02-01", nextRenewal: "2027-02-01", contactPerson: "Dr. Sneha Gupta" },
  { id: "HOS-003", hospitalName: "Apollo Specialty Hospital", address: "456 Ring Road, South District", phone: "+91-76543-21098", email: "info@apollospecialty.com", emergencyContact: "+91-76543-21097", distance: "5.0 km", bedsAllocated: 8, specialization: ["Cardiology", "Neurology", "Orthopedics", "Surgery"], agreementType: "referral", status: "active", rating: 4.8, lastRenewal: "2026-03-01", nextRenewal: "2027-03-01", contactPerson: "Dr. Amit Verma" },
  { id: "HOS-004", hospitalName: "MediQuick Emergency Center", address: "789 Lake View Road", phone: "+91-65432-10987", email: "care@mediquick.com", emergencyContact: "+91-65432-10986", distance: "1.8 km", bedsAllocated: 3, specialization: ["Emergency", "Trauma", "Accident Care"], agreementType: "emergency", status: "active", rating: 4.0, lastRenewal: "2026-01-20", nextRenewal: "2027-01-20", contactPerson: "Dr. Priya Sharma" },
  { id: "HOS-005", hospitalName: "Wellness Nursing Home", address: "321 Garden Colony", phone: "+91-54321-09876", email: "contact@wellnessnh.com", emergencyContact: "+91-54321-09875", distance: "3.2 km", bedsAllocated: 4, specialization: ["General Medicine", "Maternity", "Pediatrics"], agreementType: "referral", status: "inactive", rating: 3.5, lastRenewal: "2025-06-15", nextRenewal: "2026-06-15", contactPerson: "Dr. Rohan Mehta" },
  { id: "HOS-006", hospitalName: "Fortis Hospital", address: "654 Tech Park Road", phone: "+91-43210-98765", email: "support@fortis.com", emergencyContact: "+91-43210-98764", distance: "4.0 km", bedsAllocated: 6, specialization: ["Cardiology", "Neurology", "Oncology", "Surgery"], agreementType: "full", status: "active", rating: 4.6, lastRenewal: "2026-03-15", nextRenewal: "2027-03-15", contactPerson: "Dr. Neha Patel" },
];

export default function HospitalTieupsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");

  const filtered = useMemo(() => {
    return HOSPITALS.filter((h) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = h.hospitalName.toLowerCase().includes(q) || h.id.toLowerCase().includes(q) || h.specialization.some((s) => s.toLowerCase().includes(q));
      const matchesType = typeFilter === "All" || h.agreementType === typeFilter;
      return matchesSearch && matchesType;
    });
  }, [searchQuery, typeFilter]);

  const activeCount = HOSPITALS.filter((h) => h.status === "active").length;
  const totalBeds = HOSPITALS.filter((h) => h.status === "active").reduce((s, h) => s + h.bedsAllocated, 0);

  const typeBadge = (type: string) => {
    const styles: Record<string, string> = {
      full: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300",
      emergency: "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-300",
      referral: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-300",
    };
    return styles[type] || styles.referral;
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} size={10} className={star <= Math.round(rating) ? "text-amber-400 fill-amber-400" : "text-slate-200 dark:text-navy-600"} />
        ))}
        <span className="ml-1 text-[10px] text-slate-400">{rating}</span>
      </div>
    );
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Health · Hospital Tie-Ups" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Building2 size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Hospitals" value={String(HOSPITALS.length)} delta="Partnered" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Active" value={String(activeCount)} delta="Currently partnered" deltaTone="up" />
        <StatCard icon={<Ambulance size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Allocated Beds" value={String(totalBeds)} delta="For hostel residents" deltaTone="neutral" />
        <StatCard icon={<Star size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Avg Rating" value={(HOSPITALS.reduce((s, h) => s + h.rating, 0) / HOSPITALS.length).toFixed(1)} delta="Overall" deltaTone="neutral" />
      </div>

      <div className="card p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search hospitals, specializations..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
          </div>
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Types</option>
            <option value="full">Full Partnership</option>
            <option value="emergency">Emergency Only</option>
            <option value="referral">Referral Only</option>
          </select>
          <button onClick={() => { setSearchQuery(""); setTypeFilter("All"); }} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors">
            <RefreshCw size={14} /> Reset
          </button>
          <Link href="/health-wellness" className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors ml-auto">
            ← Health & Wellness
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filtered.map((hospital) => (
          <div key={hospital.id} className="card p-5">
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center shrink-0">
                  <Building2 size={22} className="text-blue-500" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-[14px] font-semibold text-slate-700 dark:text-slate-200">{hospital.hospitalName}</h3>
                    <span className="text-[10px] text-slate-400 font-mono">{hospital.id}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-0.5">{renderStars(hospital.rating)}</div>
                  <p className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1">
                    <MapPin size={11} /> {hospital.distance} · {hospital.address}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-medium ${typeBadge(hospital.agreementType)}`}>
                  {hospital.agreementType === "full" ? "Full Partnership" : hospital.agreementType === "emergency" ? "Emergency Only" : "Referral Only"}
                </span>
                <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-medium ${hospital.status === "active" ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-slate-50 text-slate-500 border-slate-200 dark:bg-navy-700 dark:text-slate-400"}`}>
                  {hospital.status.charAt(0).toUpperCase() + hospital.status.slice(1)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 pt-4 border-t border-slate-100 dark:border-navy-700/60">
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide">Emergency Contact</p>
                <p className="text-[12px] font-medium text-slate-700 dark:text-slate-200 mt-0.5">{hospital.emergencyContact}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide">Phone</p>
                <p className="text-[12px] text-slate-600 dark:text-slate-300 mt-0.5">{hospital.phone}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide">Email</p>
                <p className="text-[12px] text-slate-600 dark:text-slate-300 mt-0.5 truncate">{hospital.email}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide">Allocated Beds</p>
                <p className="text-[12px] font-medium text-slate-700 dark:text-slate-200 mt-0.5">{hospital.bedsAllocated}</p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-[10px] text-slate-400 uppercase tracking-wide mr-1">Specializations:</span>
              {hospital.specialization.map((spec) => (
                <span key={spec} className="inline-flex rounded-full bg-slate-100 dark:bg-navy-800 px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:text-slate-300">{spec}</span>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500 pt-3 border-t border-slate-100 dark:border-navy-700/60">
              <span>Contact: {hospital.contactPerson}</span>
              <span>Renewal: {hospital.nextRenewal}</span>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="card p-8 text-center text-[13px] text-slate-400">No hospitals found.</div>
        )}
      </div>
    </main>
  );
}