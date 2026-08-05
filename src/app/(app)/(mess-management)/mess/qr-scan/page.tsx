"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import {
  QrCode,
  Camera,
  CameraOff,
  CheckCircle2,
  XCircle,
  Clock,
  Search,
  RefreshCw,
  User,
  UtensilsCrossed,
  CalendarDays,
  ScanLine,
  Smartphone,
  Loader2,
  History,
  AlertTriangle,
  Zap,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import { MEAL_TIMINGS, type MealCategory } from "@/lib/data/menu-data";

// ─── Types ───────────────────────────────────────────────────────────────────
interface ScanRecord {
  id: string;
  residentId: string;
  residentName: string;
  roomNo: string;
  meal: MealCategory;
  timestamp: string;
  status: "verified" | "invalid" | "duplicate";
  qrCode: string;
}

interface MealAttendanceSummary {
  meal: MealCategory;
  totalScanned: number;
  validScans: number;
  invalidScans: number;
  percentage: number;
  isActive: boolean;
}

// ─── Mock Data ───────────────────────────────────────────────────────────────
const RESIDENTS = [
  { id: "RES-001", name: "Aarav Sharma", roomNo: "A-101" },
  { id: "RES-002", name: "Vivaan Singh", roomNo: "A-102" },
  { id: "RES-003", name: "Aditya Patel", roomNo: "B-201" },
  { id: "RES-004", name: "Vihaan Gupta", roomNo: "B-202" },
  { id: "RES-005", name: "Arjun Reddy", roomNo: "C-301" },
  { id: "RES-006", name: "Sai Kumar", roomNo: "C-302" },
  { id: "RES-007", name: "Reyansh Joshi", roomNo: "D-401" },
  { id: "RES-008", name: "Ayaan Verma", roomNo: "D-402" },
  { id: "RES-009", name: "Krishna Nair", roomNo: "E-501" },
  { id: "RES-010", name: "Ishaan Mehta", roomNo: "E-502" },
];

const MOCK_QR_CODES: Record<string, { id: string; name: string; roomNo: string }> = {
  "QR-RES-001": { id: "RES-001", name: "Aarav Sharma", roomNo: "A-101" },
  "QR-RES-002": { id: "RES-002", name: "Vivaan Singh", roomNo: "A-102" },
  "QR-RES-003": { id: "RES-003", name: "Aditya Patel", roomNo: "B-201" },
  "QR-RES-004": { id: "RES-004", name: "Vihaan Gupta", roomNo: "B-202" },
  "QR-RES-005": { id: "RES-005", name: "Arjun Reddy", roomNo: "C-301" },
  "QR-RES-006": { id: "RES-006", name: "Sai Kumar", roomNo: "C-302" },
  "QR-RES-007": { id: "RES-007", name: "Reyansh Joshi", roomNo: "D-401" },
  "QR-RES-008": { id: "RES-008", name: "Ayaan Verma", roomNo: "D-402" },
  "QR-RES-009": { id: "RES-009", name: "Krishna Nair", roomNo: "E-501" },
  "QR-RES-010": { id: "RES-010", name: "Ishaan Mehta", roomNo: "E-502" },
};

function generateMockScans(): ScanRecord[] {
  const meals: MealCategory[] = ["Breakfast", "Lunch", "Snacks", "Dinner"];
  const now = new Date();
  const records: ScanRecord[] = [];

  RESIDENTS.forEach((r, idx) => {
    const count = (idx % 4) + 1;
    const shuffledMeals = [...meals].sort(() => Math.random() - 0.5);
    for (let i = 0; i < Math.min(count, shuffledMeals.length); i++) {
      const meal = shuffledMeals[i];
      const hour = meal === "Breakfast" ? 8 : meal === "Lunch" ? 12 : meal === "Snacks" ? 16 : 19;
      const scanTime = new Date(now);
      scanTime.setHours(hour + Math.floor(Math.random() * 2), Math.floor(Math.random() * 60));
      records.push({
        id: `SCAN-${r.id}-${meal}`,
        residentId: r.id,
        residentName: r.name,
        roomNo: r.roomNo,
        meal,
        timestamp: scanTime.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
        status: Math.random() > 0.1 ? "verified" : Math.random() > 0.5 ? "invalid" : "duplicate",
        qrCode: `QR-${r.id}`,
      });
    }
  });

  return records.sort((a, b) => {
    const mealOrder = ["Breakfast", "Lunch", "Snacks", "Dinner"];
    return mealOrder.indexOf(a.meal) - mealOrder.indexOf(b.meal);
  });
}

function getMealSummary(scans: ScanRecord[]): MealAttendanceSummary[] {
  return MEAL_TIMINGS.map((mt) => {
    const mealScans = scans.filter((s) => s.meal === mt.category);
    const totalScanned = mealScans.length;
    const validScans = mealScans.filter((s) => s.status === "verified").length;
    const invalidScans = mealScans.filter((s) => s.status !== "verified").length;
    const now = new Date();
    const [startH, startM] = mt.startTime.split(":").map(Number);
    const [endH, endM] = mt.endTime.split(":").map(Number);
    const startMin = startH * 60 + startM;
    const endMin = endH * 60 + endM;
    const currentMin = now.getHours() * 60 + now.getMinutes();
    const isActive = currentMin >= startMin && currentMin <= endMin;

    return {
      meal: mt.category,
      totalScanned,
      validScans,
      invalidScans,
      percentage: RESIDENTS.length > 0 ? Math.round((validScans / RESIDENTS.length) * 100) : 0,
      isActive,
    };
  });
}

function getCurrentMeal(): MealCategory | null {
  const now = new Date();
  const currentMin = now.getHours() * 60 + now.getMinutes();
  for (const mt of MEAL_TIMINGS) {
    const [startH, startM] = mt.startTime.split(":").map(Number);
    const [endH, endM] = mt.endTime.split(":").map(Number);
    const startMin = startH * 60 + startM;
    const endMin = endH * 60 + endM;
    if (currentMin >= startMin && currentMin <= endMin) return mt.category;
  }
  return null;
}

// ─── Skeleton ────────────────────────────────────────────────────────────────
function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded bg-slate-200 dark:bg-navy-700/60 ${className}`} />;
}

function LoadingSkeleton() {
  return (
    <div className="space-y-5 p-5">
      <div className="flex gap-3">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-10 w-32" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="card p-4 space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-3 w-16" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card p-5 space-y-4">
          <Skeleton className="h-48 w-full rounded-xl" />
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="card p-5 space-y-4">
          <Skeleton className="h-7 w-32" />
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-full" />
        </div>
      </div>
    </div>
  );
}

// ─── Scan Result Overlay ─────────────────────────────────────────────────────
function ScanResultOverlay({
  result,
  onClose,
}: {
  result: { residentName: string; roomNo: string; status: "verified" | "invalid" | "duplicate" } | null;
  onClose: () => void;
}) {
  if (!result) return null;

  const config = {
    verified: {
      icon: <CheckCircle2 size={48} className="text-emerald-500" />,
      title: "Scan Verified!",
      subtitle: "Meal access granted",
      bgColor: "bg-emerald-50 dark:bg-emerald-500/10",
      borderColor: "border-emerald-300 dark:border-emerald-500/30",
      textColor: "text-emerald-700 dark:text-emerald-300",
    },
    invalid: {
      icon: <XCircle size={48} className="text-rose-500" />,
      title: "Invalid QR Code",
      subtitle: "No matching resident found",
      bgColor: "bg-rose-50 dark:bg-rose-500/10",
      borderColor: "border-rose-300 dark:border-rose-500/30",
      textColor: "text-rose-700 dark:text-rose-300",
    },
    duplicate: {
      icon: <AlertTriangle size={48} className="text-amber-500" />,
      title: "Duplicate Scan",
      subtitle: "This meal was already scanned",
      bgColor: "bg-amber-50 dark:bg-amber-500/10",
      borderColor: "border-amber-300 dark:border-amber-500/30",
      textColor: "text-amber-700 dark:text-amber-300",
    },
  };

  const cfg = config[result.status];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className={`${cfg.bgColor} ${cfg.borderColor} border rounded-2xl p-8 max-w-sm w-full mx-4 shadow-xl`}>
        <div className="flex flex-col items-center text-center space-y-4">
          {cfg.icon}
          <div>
            <h3 className={`text-xl font-bold ${cfg.textColor}`}>{cfg.title}</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">{cfg.subtitle}</p>
          </div>
          {result.status === "verified" && (
            <div className="bg-white dark:bg-navy-800 rounded-xl px-6 py-3 w-full border border-slate-200 dark:border-navy-700">
              <div className="flex items-center gap-3 justify-center">
                <User size={18} className="text-slate-400" />
                <div className="text-left">
                  <p className="font-semibold text-slate-800 dark:text-white text-sm">{result.residentName}</p>
                  <p className="text-xs text-slate-500">Room: {result.roomNo}</p>
                </div>
              </div>
            </div>
          )}
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-slate-800 dark:bg-navy-700 text-white text-sm font-semibold hover:bg-slate-700 transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────
export default function QrMealScanPage() {
  const [loading, setLoading] = useState(true);
  const [qrInput, setQrInput] = useState("");
  const [scans, setScans] = useState<ScanRecord[]>([]);
  const [cameraOn, setCameraOn] = useState(false);
  const [scanResult, setScanResult] = useState<ScanRecord["status"] | null>(null);
  const [scannedResident, setScannedResident] = useState<{ name: string; roomNo: string } | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [mealFilter, setMealFilter] = useState<MealCategory | "All">("All");

  useEffect(() => {
    const timer = setTimeout(() => {
      setScans(generateMockScans());
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const currentMeal = useMemo(() => getCurrentMeal(), []);
  const mealSummaries = useMemo(() => getMealSummary(scans), [scans]);

  const recentScans = useMemo(() => {
    return scans
      .filter((s) => mealFilter === "All" || s.meal === mealFilter)
      .filter(
        (s) =>
          !searchQuery ||
          s.residentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.roomNo.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .slice(0, 20);
  }, [scans, mealFilter, searchQuery]);

  const totalScansToday = scans.length;
  const validScansToday = scans.filter((s) => s.status === "verified").length;
  const invalidScansToday = scans.filter((s) => s.status !== "verified").length;
  const uniqueResidents = new Set(scans.map((s) => s.residentId)).size;

  const handleQrSubmit = useCallback(() => {
    const trimmed = qrInput.trim().toUpperCase();
    if (!trimmed) return;

    const resident = MOCK_QR_CODES[trimmed];
    if (!resident) {
      setScanResult("invalid");
      setScannedResident(null);
      setQrInput("");
      return;
    }

    const now = new Date();
    const currentMealCheck = getCurrentMeal() || "Lunch";
    const duplicate = scans.find(
      (s) => s.residentId === resident.id && s.meal === currentMealCheck && s.status === "verified"
    );

    if (duplicate) {
      setScanResult("duplicate");
      setScannedResident(resident);
    } else {
      setScanResult("verified");
      setScannedResident(resident);
      const newScan: ScanRecord = {
        id: `SCAN-${resident.id}-${Date.now()}`,
        residentId: resident.id,
        residentName: resident.name,
        roomNo: resident.roomNo,
        meal: currentMealCheck,
        timestamp: now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
        status: "verified",
        qrCode: trimmed,
      };
      setScans((prev) => [newScan, ...prev]);
    }
    setQrInput("");
  }, [qrInput, scans]);

  const handleRefresh = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      setScans(generateMockScans());
      setLoading(false);
    }, 600);
  }, []);

  if (loading) return <LoadingSkeleton />;

  const statusBadge = (status: ScanRecord["status"]) => {
    const map = {
      verified: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300",
      invalid: "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-300",
      duplicate: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300",
    };
    const labels = { verified: "✓ Verified", invalid: "✗ Invalid", duplicate: "⚠ Duplicate" };
    return (
      <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${map[status]}`}>
        {labels[status]}
      </span>
    );
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Mess · QR Meal Scan" />

      {/* Header Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900">
          <CalendarDays size={15} className="text-slate-400" />
          <span className="text-[13px] font-medium text-slate-700 dark:text-slate-200">
            {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
          </span>
        </div>

        {currentMeal && (
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-emerald-200 dark:border-emerald-500/20 bg-emerald-50 dark:bg-emerald-500/10">
            <Zap size={15} className="text-emerald-500" />
            <span className="text-[13px] font-medium text-emerald-700 dark:text-emerald-300">
              Now Scanning: {currentMeal}
            </span>
          </div>
        )}

        <button
          onClick={handleRefresh}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700/60 hover:border-gold/50 hover:shadow-sm transition-all text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:text-gold bg-white dark:bg-navy-900"
        >
          <RefreshCw size={15} />
          <span className="hidden sm:inline">Refresh</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          icon={<QrCode size={18} />}
          iconColor="#059669"
          iconBg="#D1FAE5"
          label="Total Scans Today"
          value={totalScansToday.toString()}
          delta={`${validScansToday} valid`}
          deltaTone="up"
        />
        <StatCard
          icon={<CheckCircle2 size={18} />}
          iconColor="#2563EB"
          iconBg="#DBEAFE"
          label="Valid Scans"
          value={validScansToday.toString()}
          delta={`${uniqueResidents} residents`}
          deltaTone="neutral"
        />
        <StatCard
          icon={<XCircle size={18} />}
          iconColor="#DC2626"
          iconBg="#FEE2E2"
          label="Invalid Scans"
          value={invalidScansToday.toString()}
          delta={invalidScansToday > 0 ? "Requires attention" : "All clear"}
          deltaTone={invalidScansToday > 0 ? "down" : "up"}
        />
        <StatCard
          icon={<User size={18} />}
          iconColor="#7C3AED"
          iconBg="#EDE9FE"
          label="Unique Residents"
          value={uniqueResidents.toString()}
          delta={`out of ${RESIDENTS.length}`}
          deltaTone="neutral"
        />
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left Column - Scanner */}
        <div className="space-y-4">
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[15px] font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <ScanLine size={18} className="text-gold" />
                QR Scanner
              </h3>
              <button
                onClick={() => setCameraOn(!cameraOn)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-[12px] font-medium transition ${
                  cameraOn
                    ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300"
                    : "bg-slate-100 text-slate-600 dark:bg-navy-800 dark:text-slate-300"
                }`}
              >
                {cameraOn ? <Camera size={14} /> : <CameraOff size={14} />}
                {cameraOn ? "Camera On" : "Camera Off"}
              </button>
            </div>

            {/* Camera Preview Area */}
            <div
              className={`relative rounded-xl border-2 border-dashed transition-all ${
                cameraOn
                  ? "border-emerald-300 dark:border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-500/5"
                  : "border-slate-300 dark:border-navy-600 bg-slate-50 dark:bg-navy-800/50"
              }`}
            >
              <div className="aspect-video flex flex-col items-center justify-center">
                {cameraOn ? (
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto rounded-2xl bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center mb-3">
                      <Loader2 size={36} className="text-emerald-500 animate-spin" />
                    </div>
                    <p className="text-[13px] font-medium text-emerald-600 dark:text-emerald-400">Camera Active</p>
                    <p className="text-[11px] text-slate-500 mt-1">Point camera at QR code</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto rounded-2xl bg-slate-100 dark:bg-navy-700 flex items-center justify-center mb-3">
                      <QrCode size={36} className="text-slate-400" />
                    </div>
                    <p className="text-[13px] font-medium text-slate-600 dark:text-slate-400">Camera Disabled</p>
                    <p className="text-[11px] text-slate-400 mt-1">Enable camera or enter QR code manually</p>
                  </div>
                )}
              </div>
            </div>

            {/* Manual QR Input */}
            <div className="mt-4">
              <label className="text-[12px] font-medium text-slate-600 dark:text-slate-400 mb-1.5 block">
                Manual QR Code Entry
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={qrInput}
                  onChange={(e) => setQrInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleQrSubmit()}
                  placeholder="Enter QR code (e.g. QR-RES-001)"
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900 text-[13px] text-slate-700 dark:text-slate-200 placeholder:text-slate-400 outline-none focus:border-gold/50"
                />
                <button
                  onClick={handleQrSubmit}
                  className="px-5 py-2.5 rounded-xl gold-gradient text-white text-[13px] font-semibold hover:opacity-90 transition flex items-center gap-2"
                >
                  <ScanLine size={15} />
                  Scan
                </button>
              </div>
              <p className="text-[11px] text-slate-400 mt-1.5">
                Test with: QR-RES-001 through QR-RES-010
              </p>
            </div>
          </div>

          {/* Meal-wise Attendance */}
          <div className="card p-5">
            <h3 className="text-[15px] font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
              <UtensilsCrossed size={18} className="text-gold" />
              Meal Attendance
            </h3>
            <div className="space-y-3">
              {mealSummaries.map((summary) => (
                <div key={summary.meal} className="flex items-center gap-3">
                  <div
                    className={`shrink-0 w-16 text-[11px] font-semibold text-center ${
                      summary.isActive
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {summary.meal}
                    {summary.isActive && (
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mx-auto mt-0.5 animate-pulse" />
                    )}
                  </div>
                  <div className="flex-1 h-2.5 rounded-full bg-slate-100 dark:bg-navy-700 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        summary.percentage >= 80
                          ? "bg-emerald-500"
                          : summary.percentage >= 50
                          ? "bg-amber-500"
                          : "bg-rose-500"
                      }`}
                      style={{ width: `${summary.percentage}%` }}
                    />
                  </div>
                  <div className="text-right shrink-0 w-20">
                    <span className="text-[13px] font-bold text-slate-700 dark:text-slate-200">
                      {summary.validScans}/{RESIDENTS.length}
                    </span>
                    <span className="text-[11px] text-slate-400 ml-1">({summary.percentage}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Scan History */}
        <div className="space-y-4">
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[15px] font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <History size={18} className="text-gold" />
                Recent Scans
              </h3>
              <div className="flex items-center gap-2">
                <select
                  value={mealFilter}
                  onChange={(e) => setMealFilter(e.target.value as MealCategory | "All")}
                  className="text-[12px] px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-transparent text-slate-600 dark:text-slate-300 outline-none"
                >
                  <option value="All">All Meals</option>
                  {MEAL_TIMINGS.map((mt) => (
                    <option key={mt.category} value={mt.category}>
                      {mt.category}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Search */}
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900 mb-4">
              <Search size={15} className="text-slate-400 shrink-0" />
              <input
                type="text"
                placeholder="Search by name or room..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="text-[13px] text-slate-700 dark:text-slate-200 bg-transparent border-none outline-none w-full placeholder:text-slate-400"
              />
            </div>

            {/* Scans List */}
            <div className="space-y-1.5 max-h-[400px] overflow-y-auto">
              {recentScans.length === 0 ? (
                <div className="text-center py-8">
                  <Smartphone size={32} className="mx-auto text-slate-300 dark:text-navy-600 mb-2" />
                  <p className="text-[13px] text-slate-500">No scans recorded yet</p>
                  <p className="text-[11px] text-slate-400 mt-1">Start scanning QR codes to see records here</p>
                </div>
              ) : (
                recentScans.map((scan) => (
                  <div
                    key={scan.id}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-navy-800/30 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-navy-700 flex items-center justify-center shrink-0">
                        <User size={14} className="text-slate-500" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13px] font-medium text-slate-700 dark:text-slate-200 truncate">
                          {scan.residentName}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {scan.roomNo} · {scan.meal}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] text-slate-400 flex items-center gap-1">
                        <Clock size={11} />
                        {scan.timestamp}
                      </span>
                      {statusBadge(scan.status)}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Quick Info */}
          <div className="card p-5">
            <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white mb-3">Quick Info</h3>
            <div className="space-y-2 text-[12px]">
              <div className="flex justify-between">
                <span className="text-slate-500">Meal Timings</span>
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  {MEAL_TIMINGS.map((mt) => `${mt.startTime}-${mt.endTime}`).join(", ")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Registered Residents</span>
                <span className="font-medium text-slate-700 dark:text-slate-200">{RESIDENTS.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Current Meal</span>
                <span className="font-medium text-emerald-600 dark:text-emerald-400">
                  {currentMeal || "No meal active"}
                </span>
              </div>
              <div className="border-t border-slate-200 dark:border-navy-700/60 pt-2 mt-2 flex justify-between">
                <span className="text-slate-500">Scan Success Rate</span>
                <span className="font-semibold text-slate-800 dark:text-white">
                  {totalScansToday > 0
                    ? Math.round((validScansToday / totalScansToday) * 100)
                    : 0}
                  %
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-[12px] text-slate-400 dark:text-slate-500 pt-2 pb-1">
        QR Meal Scan | Part of HostelCore Mess Module · Scanner ready for {currentMeal || "next meal"}
      </div>

      {/* Scan Result Overlay */}
      <ScanResultOverlay
        result={
          scanResult && scannedResident
            ? { residentName: scannedResident.name, roomNo: scannedResident.roomNo, status: scanResult }
            : scanResult && !scannedResident
            ? { residentName: "", roomNo: "", status: "invalid" }
            : null
        }
        onClose={() => {
          setScanResult(null);
          setScannedResident(null);
        }}
      />
    </main>
  );
}
