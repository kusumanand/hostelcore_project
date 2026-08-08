"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  BedDouble,
  UserCheck,
  CreditCard,
  UtensilsCrossed,
  FileText,
  Building2,
  Users,
  GraduationCap,
  Bell,
  BarChart3,
  Cpu,
  Menu,
  X,
  CheckCircle2,
  Star,
  HeartPulse,
  Quote,
  ChevronDown,
  ChevronRight,
  Check,
  Zap,
  Clock,
  Smartphone,
  TrendingUp,
  QrCode,
  Send,
  RefreshCw,
  Search,
  Filter,
  CheckSquare,
  AlertCircle,
  PhoneCall,
  Lock,
  Layers,
  Award,
  Activity,
  Sun,
  Moon,
} from "lucide-react";
import { useTheme } from "@/lib/contexts/theme-context";

/* ------------------------------------------------------------------ */
/*  Data Definitions                                                   */
/* ------------------------------------------------------------------ */

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Live Command", href: "#command-center" },
  { label: "Portals", href: "#portals" },
  { label: "Comparison", href: "#comparison" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

const METRICS = [
  { icon: GraduationCap, value: "1,500+", label: "Active Students", color: "text-amber-600 dark:text-amber-400", bg: "from-amber-500/10 to-yellow-500/5" },
  { icon: Building2, value: "500+", label: "Hostels Powered", color: "text-sky-600 dark:text-sky-400", bg: "from-sky-500/10 to-blue-500/5" },
  { icon: TrendingUp, value: "99.4%", label: "Fee Recovery Rate", color: "text-emerald-600 dark:text-emerald-400", bg: "from-emerald-500/10 to-teal-500/5" },
  { icon: ShieldCheck, value: "24/7", label: "Automated Safety", color: "text-rose-600 dark:text-rose-400", bg: "from-rose-500/10 to-pink-500/5" },
];

const FEATURE_CATEGORIES = [
  { id: "all", label: "All Modules" },
  { id: "housing", label: "Room Allocation" },
  { id: "finance", label: "WhatsApp Billing" },
  { id: "safety", label: "Biometric Gate" },
  { id: "mess", label: "Mess & Dining" },
];

const FEATURES = [
  {
    category: "housing",
    icon: BedDouble,
    title: "Smart Drag & Drop Allocation",
    desc: "Auto-assign beds based on student year, branch, or roommate preferences. Real-time 2D vacancy map with instantaneous bed transfers.",
    gradient: "from-blue-500/20 via-cyan-500/10 to-transparent",
    iconBg: "bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 border-blue-500/30",
    badge: "Automated",
    stat: "99.8% Occupancy Accuracy",
  },
  {
    category: "finance",
    icon: CreditCard,
    title: "WhatsApp Automated Billing",
    desc: "Send fee breakdowns, overdue payment alerts, and automated PDF receipts directly to students and parents via WhatsApp API.",
    gradient: "from-amber-500/20 via-yellow-500/10 to-transparent",
    iconBg: "bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 border-amber-500/30",
    badge: "High ROI",
    stat: "3x Faster Recovery",
  },
  {
    category: "safety",
    icon: UserCheck,
    title: "Biometric Face Scan Gate",
    desc: "Instant facial recognition attendance at hostel gates. Curfew breach alerts sent directly to chief warden mobile devices.",
    gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
    iconBg: "bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
    badge: "Real-Time",
    stat: "0.2s Scan Latency",
  },
  {
    category: "mess",
    icon: UtensilsCrossed,
    title: "Mess & QR Meal Counter",
    desc: "Plan weekly menus, scan QR coupons at food counters, and eliminate kitchen wastage with predictive headcount analytics.",
    gradient: "from-orange-500/20 via-amber-500/10 to-transparent",
    iconBg: "bg-orange-500/10 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 border-orange-500/30",
    badge: "Zero Waste",
    stat: "35% Food Saved",
  },
  {
    category: "safety",
    icon: Bell,
    title: "1-Tap Emergency SOS Alert",
    desc: "Students trigger emergency panic signals with instant location data. Broadcast emergency push notifications campus-wide.",
    gradient: "from-rose-500/20 via-pink-500/10 to-transparent",
    iconBg: "bg-rose-500/10 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400 border-rose-500/30",
    badge: "24/7 Guard",
    stat: "< 3 Sec Dispatch",
  },
  {
    category: "housing",
    icon: BarChart3,
    title: "Executive Revenue Analytics",
    desc: "Live ledger reports, room occupancy distribution, maintenance expense trackers, and audit-ready financial balance sheets.",
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    iconBg: "bg-violet-500/10 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400 border-violet-500/30",
    badge: "Audit Ready",
    stat: "100% Digital Ledger",
  },
];

const INITIAL_ROOMS = [
  { id: "101", block: "Block A", beds: 3, occupied: 3, student: "Aarav Sharma", status: "Full", badgeBg: "bg-emerald-500/15 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border-emerald-500/40" },
  { id: "102", block: "Block A", beds: 3, occupied: 2, student: "Rohan Verma", status: "1 Bed Left", badgeBg: "bg-amber-500/15 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border-amber-500/40" },
  { id: "103", block: "Block A", beds: 2, occupied: 0, student: "Vacant", status: "Vacant", badgeBg: "bg-sky-500/15 dark:bg-sky-500/20 text-sky-800 dark:text-sky-300 border-sky-500/40" },
  { id: "201", block: "Block B", beds: 4, occupied: 4, student: "Vikram Singh", status: "Full", badgeBg: "bg-emerald-500/15 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border-emerald-500/40" },
  { id: "202", block: "Block B", beds: 4, occupied: 3, student: "Dev Patel", status: "1 Bed Left", badgeBg: "bg-amber-500/15 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border-amber-500/40" },
  { id: "203", block: "Block B", beds: 2, occupied: 1, student: "Kabir Mehta", status: "1 Bed Left", badgeBg: "bg-amber-500/15 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border-amber-500/40" },
];

const PORTALS = [
  {
    id: "admin",
    role: "Campus Executive & Admin",
    title: "Global Command Center",
    desc: "Complete executive visibility across all hostel blocks, revenue ledgers, staff rosters, and compliance audits.",
    icon: Building2,
    gradient: "from-sky-500 to-blue-600",
    features: ["Real-Time Financial Dashboard", "Multi-Block Occupancy Tracker", "Staff SLA & Duty Logs"],
  },
  {
    id: "warden",
    role: "Chief Warden & Staff",
    title: "Daily Operations & Night Roll Call",
    desc: "Monitor curfew entries, review student gate passes, resolve repair tickets, and enforce campus safety.",
    icon: ShieldCheck,
    gradient: "from-amber-500 to-yellow-600",
    features: ["1-Click Gate Pass Approval", "Night Curfew Breach Monitor", "Digital Roll Call Verification"],
  },
  {
    id: "student",
    role: "Student Mobile Portal",
    title: "Digital Pass & Self-Service",
    desc: "Digital student ID card with dynamic QR pass, instant online fee payment, meal feedback, and leave applications.",
    icon: GraduationCap,
    gradient: "from-emerald-500 to-teal-600",
    features: ["WhatsApp Fee Receipts", "Dynamic QR Gate Pass", "Maintenance Ticket Tracker"],
  },
  {
    id: "mess",
    role: "Mess & Kitchen Manager",
    title: "Diet Logistics & Headcount",
    desc: "Weekly meal menu publisher, QR meal coupon validator, and real-time food waste reduction analytics.",
    icon: UtensilsCrossed,
    gradient: "from-orange-500 to-amber-600",
    features: ["Meal Headcount Predictor", "Stock & Ingredient Alerts", "Student Diet Ratings"],
  },
];

const COMPARISON_ITEMS = [
  {
    feature: "Room Allocation",
    traditional: "Manual paper registers prone to double-booking & confusion",
    hostelCore: "Drag-and-drop 2D floorplan with real-time vacancy sync",
  },
  {
    feature: "Fee Dues Collection",
    traditional: "Delayed bank receipts, manual slip entries & lost records",
    hostelCore: "Automated WhatsApp payment links & instant digital receipts",
  },
  {
    feature: "Gate Attendance",
    traditional: "Laborious paper signing at 9 PM curfew gate",
    hostelCore: "Biometric & facial recognition gates with live warden alerts",
  },
  {
    feature: "Repair Tickets",
    traditional: "Unregistered verbal complaints with zero SLA tracking",
    hostelCore: "Digital ticketing system with photo proof & SLA timers",
  },
  {
    feature: "Mess Kitchen Waste",
    traditional: "High food wastage due to estimated headcount guesses",
    hostelCore: "Predictive meal analytics & real-time QR meal check-ins",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "HostelCore transformed how we run our 1,200-bed campus. Room allocation used to take 2 weeks of chaotic paperwork — now it is completed in under 30 minutes.",
    name: "Dr. Meera Sharma",
    role: "Dean of Student Affairs, NIT Campus",
    initials: "MS",
    stars: 5,
    campus: "1,200+ Beds",
    gradient: "from-amber-500 to-yellow-500",
  },
  {
    quote:
      "The automated fee reminders via WhatsApp recovered 94% of our outstanding dues within the first month. The return on investment was immediate.",
    name: "Ramesh Iyer",
    role: "Finance Director, VIT Hostels",
    initials: "RI",
    stars: 5,
    campus: "2,500+ Beds",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    quote:
      "As a chief warden, I monitor gate entries, night roll calls, and emergency alerts directly from my phone. The SOS panic feature gives parents immense peace of mind.",
    name: "Col. Arjun Nair (Retd.)",
    role: "Chief Warden, SRM Hostels",
    initials: "AN",
    stars: 5,
    campus: "800+ Beds",
    gradient: "from-emerald-500 to-teal-500",
  },
];

const FAQ_ITEMS = [
  {
    question: "How long does setup take for our campus?",
    answer: "HostelCore is 100% cloud-based. Setup takes under 24 hours. We assist with free bulk importing of student records, room structures, and fee templates.",
  },
  {
    question: "Does it work with our existing biometric gate hardware?",
    answer: "Yes! HostelCore connects seamlessly via API with all major biometric and facial recognition hardware brands (ZKTeco, Essl, Matrix, etc.) for instant entry logging.",
  },
  {
    question: "How do automated WhatsApp fee reminders work?",
    answer: "Our automated system dispatches personalized WhatsApp messages containing itemized fee breakdowns and instant UPI/NetBanking payment links directly to student and parent mobile numbers.",
  },
  {
    question: "Is student data encrypted and secure?",
    answer: "Yes. All data is protected with 256-bit AES encryption at rest and TLS 1.3 in transit, hosted on secure ISO 27001-certified cloud infrastructure with automatic daily backups.",
  },
  {
    question: "Can we manage multiple hostel blocks or separate campuses?",
    answer: "Absolutely. Admins can view unified analytics for all campus hostels or filter by individual blocks, wings, and floor levels with granular role permissions.",
  },
];

/* ------------------------------------------------------------------ */
/*  Main Component                                                     */
/* ------------------------------------------------------------------ */

export default function LandingPage() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"dashboard" | "rooms" | "whatsapp" | "gate">("dashboard");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activePortal, setActivePortal] = useState("admin");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [selectedRoom, setSelectedRoom] = useState<typeof INITIAL_ROOMS[0] | null>(INITIAL_ROOMS[0]);
  const [waSent, setWaSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filteredFeatures =
    selectedCategory === "all"
      ? FEATURES
      : FEATURES.filter((f) => f.category === selectedCategory);

  const toggleRoomStatus = (roomId: string) => {
    setRooms((prev) =>
      prev.map((r) => {
        if (r.id === roomId) {
          const nextOccupied = r.occupied >= r.beds ? 0 : r.occupied + 1;
          const nextStatus =
            nextOccupied === r.beds
              ? "Full"
              : nextOccupied === 0
                ? "Vacant"
                : `${r.beds - nextOccupied} Bed Left`;
          const nextBadgeBg =
            nextOccupied === r.beds
              ? "bg-emerald-500/15 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border-emerald-500/40"
              : nextOccupied === 0
                ? "bg-sky-500/15 dark:bg-sky-500/20 text-sky-800 dark:text-sky-300 border-sky-500/40"
                : "bg-amber-500/15 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border-amber-500/40";
          const updated = { ...r, occupied: nextOccupied, status: nextStatus, badgeBg: nextBadgeBg };
          if (selectedRoom?.id === roomId) setSelectedRoom(updated);
          return updated;
        }
        return r;
      })
    );
  };

  const handleSendWa = () => {
    setWaSent(true);
    setTimeout(() => setWaSent(false), 4500);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070b19] text-slate-900 dark:text-slate-100 transition-colors duration-300 overflow-x-hidden selection:bg-amber-500/30 font-sans">
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled
          ? "bg-white/90 dark:bg-[#070b19]/90 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800/80 py-3 shadow-lg dark:shadow-2xl dark:shadow-black/50"
          : "bg-transparent py-5"
          }`}
      >
        <nav className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <span className="h-10 w-10 rounded-xl bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform duration-300">
              <Building2 className="w-5.5 h-5.5 text-slate-950" />
            </span>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
                Hostel<span className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 bg-clip-text text-transparent">Core</span>
              </span>
              <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest mt-1">
                Campus OS
              </span>
            </div>
          </Link>

          {/* Nav items */}
          <div className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-slate-700 hover:text-amber-600 dark:text-slate-300 dark:hover:text-amber-400 transition-colors duration-300 relative py-1 hover:after:w-full after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-amber-500 dark:after:bg-amber-400 after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2.5 rounded-xl text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700/80 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300 flex items-center justify-center"
            >
              {theme === "dark" ? (
                <Sun className="w-4.5 h-4.5 text-amber-400" />
              ) : (
                <Moon className="w-4.5 h-4.5 text-slate-700" />
              )}
            </button>
            <Link
              href="/login"
              className="px-5 py-2.5 rounded-xl text-sm font-bold text-slate-800 dark:text-white border border-slate-300 dark:border-slate-700/80 hover:border-amber-500 hover:text-amber-600 dark:hover:border-amber-400 dark:hover:text-amber-400 transition-all duration-300"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-5 py-2.5 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-1.5"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <button
            className="md:hidden p-2 rounded-xl text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80 transition"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile menu dropdown */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ${mobileOpen ? "max-h-96 opacity-100 py-5" : "max-h-0 opacity-0"
            } bg-white dark:bg-[#0a0f24] border-b border-slate-200 dark:border-slate-800 px-6 space-y-3 mt-3`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-amber-600 dark:hover:text-amber-400 py-2 transition"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 flex items-center gap-3">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2.5 rounded-xl text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 flex items-center justify-center"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" />
              )}
            </button>
            <Link
              href="/login"
              className="flex-1 text-center py-2.5 rounded-xl text-sm font-bold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-white"
            >
              Log In
            </Link>
            <Link
              href="/register"
              className="flex-1 text-center py-2.5 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-yellow-400"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 sm:pt-28 pb-6 overflow-hidden bg-gradient-to-b from-slate-100 via-amber-50/40 to-slate-50 dark:from-[#070b19] dark:via-[#0b122c] dark:to-[#070b19]">
        {/* Glowing Background Orbs */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-amber-500/10 dark:bg-amber-500/10 rounded-full blur-[140px] pointer-events-none animate-pulse" />
        <div className="absolute top-40 right-10 w-[450px] h-[450px] bg-blue-500/10 dark:bg-blue-500/10 rounded-full blur-[160px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 dark:bg-slate-900/80 border border-amber-500/30 text-amber-700 dark:text-amber-400 text-xs font-bold uppercase tracking-wider mb-4 shadow-md dark:shadow-xl">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 dark:bg-amber-400 animate-ping" />
              ✨ HostelCore 3.0 — The Campus Operating System
            </div>

            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              The Smartest Way to{" "}
              <span className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 bg-clip-text text-transparent inline-block">
                Run Your Campus Hostel
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto">
              Automate room allocations, WhatsApp fee billing, biometric gate attendance, mess dining logistics, and emergency SOS alerts from one unified platform.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/register"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl text-base font-bold text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Start Free 14-Day Trial
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#command-center"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl text-base font-bold text-slate-800 dark:text-white bg-white/90 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700/80 hover:border-amber-500 hover:text-amber-600 dark:hover:border-amber-400 dark:hover:text-amber-400 transition-all duration-300 flex items-center justify-center gap-2 shadow-sm"
              >
                <Sparkles className="w-5 h-5 text-amber-500 dark:text-amber-400" />
                Try Command Simulator
              </a>
            </div>

            {/* Quick Metrics Bar */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {METRICS.map((stat) => (
                <div
                  key={stat.label}
                  className={`p-5 rounded-2xl bg-white dark:bg-gradient-to-b ${stat.bg} border border-slate-200 dark:border-slate-800 hover:border-amber-500/40 transition-all duration-300 text-center shadow-md dark:shadow-lg`}
                >
                  <stat.icon className={`w-6 h-6 mx-auto ${stat.color}`} />
                  <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">{stat.value}</div>
                  <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ============================================================ */}
          {/* INTERACTIVE COMMAND CENTER (FLUID TRANSITIONS, NO BLANK BOX)  */}
          {/* ============================================================ */}
          <div id="command-center" className="mt-8 max-w-5xl mx-auto">
            <div className="rounded-3xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800/90 shadow-2xl overflow-hidden backdrop-blur-xl">
              {/* Window Bar Header */}
              <div className="px-6 py-4 bg-slate-100 dark:bg-[#0a0f24] border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500" />
                  <span className="w-3 h-3 rounded-full bg-amber-500" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="ml-3 text-xs font-mono text-slate-500 dark:text-slate-400 hidden sm:inline">
                    live-dashboard.hostelcore.com
                  </span>
                </div>

                {/* Tab Switcher */}
                <div className="flex items-center gap-1 bg-slate-200/80 dark:bg-[#060914] p-1.5 rounded-xl border border-slate-300 dark:border-slate-800 text-xs font-semibold">
                  <button
                    onClick={() => setActiveTab("dashboard")}
                    className={`px-3 py-1.5 rounded-lg transition-all duration-300 flex items-center gap-1.5 ${activeTab === "dashboard"
                      ? "bg-amber-400 text-slate-950 font-bold shadow-md"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      }`}
                  >
                    <BarChart3 className="w-3.5 h-3.5" /> Executive KPI
                  </button>
                  <button
                    onClick={() => setActiveTab("rooms")}
                    className={`px-3 py-1.5 rounded-lg transition-all duration-300 flex items-center gap-1.5 ${activeTab === "rooms"
                      ? "bg-amber-400 text-slate-950 font-bold shadow-md"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      }`}
                  >
                    <BedDouble className="w-3.5 h-3.5" /> Interactive Rooms
                  </button>
                  <button
                    onClick={() => setActiveTab("whatsapp")}
                    className={`px-3 py-1.5 rounded-lg transition-all duration-300 flex items-center gap-1.5 ${activeTab === "whatsapp"
                      ? "bg-amber-400 text-slate-950 font-bold shadow-md"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      }`}
                  >
                    <Send className="w-3.5 h-3.5" /> WhatsApp Billing
                  </button>
                  <button
                    onClick={() => setActiveTab("gate")}
                    className={`px-3 py-1.5 rounded-lg transition-all duration-300 flex items-center gap-1.5 ${activeTab === "gate"
                      ? "bg-amber-400 text-slate-950 font-bold shadow-md"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" /> Gate Biometric
                  </button>
                </div>
              </div>

              {/* LIVE SIMULATOR CONTENT */}
              <div className="p-6 sm:p-8 bg-slate-50 dark:bg-[#090d1f] text-slate-800 dark:text-slate-200 transition-all duration-500">
                {activeTab === "dashboard" && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      <div className="p-4 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-md">
                        <span className="text-xs text-slate-500 dark:text-slate-400">Fee Dues Collected</span>
                        <div className="text-xl font-bold text-amber-600 dark:text-amber-400 mt-1">₹24,80,000</div>
                        <span className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 block">✓ 98.4% Recovered</span>
                      </div>
                      <div className="p-4 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-md">
                        <span className="text-xs text-slate-500 dark:text-slate-400">Total Occupancy</span>
                        <div className="text-xl font-bold text-slate-900 dark:text-white mt-1">482 / 500</div>
                        <span className="text-[11px] text-sky-600 dark:text-sky-400 mt-1 block">96.4% Beds Full</span>
                      </div>
                      <div className="p-4 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-md">
                        <span className="text-xs text-slate-500 dark:text-slate-400">Present In Campus</span>
                        <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">475 Verified</div>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 block">7 Out on Leave Pass</span>
                      </div>
                      <div className="p-4 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-md">
                        <span className="text-xs text-slate-500 dark:text-slate-400">Pending Tickets</span>
                        <div className="text-xl font-bold text-amber-600 dark:text-amber-300 mt-1">2 Tickets</div>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 block">Technician Assigned</span>
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                        <span>Hostel Block Occupancy Distribution</span>
                        <span className="text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Live Sync Active
                        </span>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
                            <span>Block A (Senior Boys Hostel)</span>
                            <span className="font-bold text-amber-600 dark:text-amber-400">98% (196/200)</span>
                          </div>
                          <div className="h-2.5 bg-slate-200 dark:bg-slate-950 rounded-full overflow-hidden">
                            <div className="h-full bg-amber-400 rounded-full transition-all duration-500" style={{ width: "98%" }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
                            <span>Block B (Junior Boys Hostel)</span>
                            <span className="font-bold text-emerald-600 dark:text-emerald-400">94% (188/200)</span>
                          </div>
                          <div className="h-2.5 bg-slate-200 dark:bg-slate-950 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-400 rounded-full transition-all duration-500" style={{ width: "94%" }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
                            <span>Block C (Girls Wing)</span>
                            <span className="font-bold text-sky-600 dark:text-sky-400">98% (98/100)</span>
                          </div>
                          <div className="h-2.5 bg-slate-200 dark:bg-slate-950 rounded-full overflow-hidden">
                            <div className="h-full bg-sky-400 rounded-full transition-all duration-500" style={{ width: "98%" }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "rooms" && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-700 dark:text-slate-300 font-medium">💡 Click any room below to simulate live bed reservation toggle:</span>
                      <span className="text-amber-600 dark:text-amber-400 font-bold">Interactive Room Floorplan</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {rooms.map((room) => (
                        <div
                          key={room.id}
                          onClick={() => toggleRoomStatus(room.id)}
                          className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 hover:scale-[1.03] ${room.badgeBg}`}
                        >
                          <div className="flex justify-between items-start">
                            <span className="font-bold text-base text-slate-900 dark:text-white">Room {room.id}</span>
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/80 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700">
                              {room.block}
                            </span>
                          </div>
                          <div className="mt-2 text-xs font-semibold">
                            Beds: {room.occupied} / {room.beds} Occupied
                          </div>
                          <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                            Resident: {room.student}
                          </div>
                          <div className="mt-2 text-[10px] font-bold uppercase tracking-wider">
                            Status: {room.status}
                          </div>
                        </div>
                      ))}
                    </div>

                    {selectedRoom && (
                      <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs shadow-sm">
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 block text-[10px]">SELECTED ROOM DETAILS</span>
                          <span className="text-slate-900 dark:text-white font-bold text-sm">
                            Room {selectedRoom.id} • {selectedRoom.block} • Status: {selectedRoom.status}
                          </span>
                        </div>
                        <button
                          onClick={() => toggleRoomStatus(selectedRoom.id)}
                          className="px-4 py-2 rounded-lg bg-amber-400 text-slate-950 font-bold hover:bg-amber-300 transition-all duration-300"
                        >
                          Toggle Reservation
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "whatsapp" && (
                  <div className="grid sm:grid-cols-2 gap-6 items-center">
                    <div className="space-y-4">
                      <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider block">
                        Automated WhatsApp Reminders
                      </span>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                        Dispatch Bills & Receipts Instantly
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        No manual paperwork or phone calls. Send automated PDF fee receipts and instant UPI payment links directly to student & parent WhatsApp numbers.
                      </p>

                      <button
                        onClick={handleSendWa}
                        disabled={waSent}
                        className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold transition-all duration-300 flex items-center gap-2 shadow-lg shadow-emerald-500/20"
                      >
                        <Send className="w-4 h-4" />
                        {waSent ? "WhatsApp Notice Dispatched! ✓" : "Simulate Sending WhatsApp Alert"}
                      </button>
                    </div>

                    {/* Simulated Phone UI */}
                    <div className="p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl max-w-sm mx-auto w-full">
                      <div className="flex items-center gap-3 pb-3 border-b border-slate-200 dark:border-slate-800 text-xs">
                        <div className="w-8 h-8 rounded-full bg-emerald-500 text-slate-950 font-bold flex items-center justify-center">
                          HC
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">HostelCore Official API</div>
                          <div className="text-emerald-600 dark:text-emerald-400 text-[10px]">Verified Business Account</div>
                        </div>
                      </div>

                      <div className="mt-4 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-200 space-y-2">
                        <p className="font-bold text-amber-600 dark:text-amber-400">Dear Student / Parent,</p>
                        <p>Hostel Fee Receipt for <strong>Semester 2 (Room 304, Block A)</strong> is ready.</p>
                        <div className="p-2.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-700 dark:text-slate-300">
                          Total Dues: ₹18,500<br />
                          Due Date: 10th Aug 2026<br />
                          Status: Pending
                        </div>
                        {waSent ? (
                          <div className="p-2 rounded bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold text-center border border-emerald-500/40 animate-bounce">
                            ⚡ WhatsApp Payment Alert Delivered!
                          </div>
                        ) : (
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 italic">
                            Click the button on the left to trigger live notification!
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "gate" && (
                  <div className="space-y-4">
                    <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-ping" />
                        Biometric Gate Stream — 4 Gates Online
                      </span>
                      <span>0.2s Facial Scan Latency</span>
                    </div>

                    <div className="space-y-2.5">
                      <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs shadow-sm">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-center">
                            ✓
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 dark:text-white">Aarav Sharma (Block A, Room 101)</div>
                            <div className="text-slate-500 dark:text-slate-400">Facial Scan Verified • Main Gate 1 Check-In</div>
                          </div>
                        </div>
                        <span className="font-mono text-slate-500 dark:text-slate-400">08:42:15 PM</span>
                      </div>

                      <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs shadow-sm">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 font-bold flex items-center justify-center">
                            QR
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 dark:text-white">Visitor: S. K. Mehta (Parent)</div>
                            <div className="text-slate-500 dark:text-slate-400">Digital QR Pass Approved by Warden • Gate 2 Entry</div>
                          </div>
                        </div>
                        <span className="font-mono text-slate-500 dark:text-slate-400">08:38:00 PM</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* FEATURE GRID SECTION WITH CATEGORY FILTERS                   */}
      {/* ============================================================ */}
      <section id="features" className="py-8 bg-slate-50 dark:bg-[#070b19] relative">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-6">
            <span className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-amber-500/30 shadow-sm">
              Comprehensive Modules
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mt-5">
              Everything Your Hostel Needs,{" "}
              <span className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
                In One Unified Platform
              </span>
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mt-4 text-base sm:text-lg leading-relaxed">
              Replaces disconnected paper registers and spreadsheets with intelligent automated workflows.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-6">
            {FEATURE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 ${selectedCategory === cat.id
                  ? "bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 shadow-lg shadow-amber-500/20 scale-105"
                  : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-amber-400/40 shadow-sm"
                  }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Feature Cards Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFeatures.map((feature) => (
              <div
                key={feature.title}
                className="group relative p-7 rounded-2xl bg-white dark:bg-gradient-to-b dark:from-slate-900/90 dark:to-slate-950/90 border border-slate-200 dark:border-slate-800/90 hover:border-amber-500/50 transition-all duration-500 shadow-md dark:shadow-xl flex flex-col justify-between hover:-translate-y-1.5"
              >
                <div>
                  <div className="flex justify-between items-center">
                    <div className={`p-3 rounded-xl border ${feature.iconBg}`}>
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-950 border border-amber-500/30">
                      {feature.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-6 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-xs font-bold">
                  <span className="text-emerald-600 dark:text-emerald-400">{feature.stat}</span>
                  <span className="text-amber-600 dark:text-amber-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform duration-300">
                    Explore <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* ROLE PORTALS SHOWCASE                                        */}
      {/* ============================================================ */}
      <section id="portals" className="py-8 bg-slate-100/80 dark:bg-[#0b122c] relative">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-6">
            <span className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-amber-500/30 shadow-sm">
              Role-Based Access
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mt-5">
              Customized Workspaces For{" "}
              <span className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
                Every Campus Role
              </span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              {PORTALS.map((portal) => (
                <div
                  key={portal.id}
                  onClick={() => setActivePortal(portal.id)}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all duration-300 ${activePortal === portal.id
                    ? "bg-white dark:bg-slate-950 border-amber-500 shadow-xl shadow-amber-500/10 -translate-x-1"
                    : "bg-white/60 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-950/80"
                    }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${portal.gradient} flex items-center justify-center text-slate-950 font-bold shadow-md`}>
                      <portal.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-base">{portal.role}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">{portal.title}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-7">
              {PORTALS.map((portal) => {
                if (portal.id !== activePortal) return null;
                return (
                  <div
                    key={portal.id}
                    className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-6 shadow-2xl relative overflow-hidden transition-all duration-500"
                  >
                    <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                      <Sparkles className="w-4 h-4" /> Workspace Capabilities
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                      {portal.role}: {portal.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                      {portal.desc}
                    </p>

                    <div className="space-y-3 pt-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                        Included Tools & Workflow Features:
                      </span>
                      {portal.features.map((feat, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-3 shadow-sm"
                        >
                          <CheckCircle2 className="w-5 h-5 text-amber-500 dark:text-amber-400 flex-shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* COMPARISON MATRIX                                            */}
      {/* ============================================================ */}
      <section id="comparison" className="py-8 bg-slate-100/80 dark:bg-[#0b122c] relative">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-6">
            <span className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-amber-500/30 shadow-sm">
              Why HostelCore
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mt-5">
              Traditional Methods vs{" "}
              <span className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
                HostelCore
              </span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto rounded-3xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl">
            <div className="grid grid-cols-12 bg-slate-100 dark:bg-[#060a17] text-slate-900 dark:text-white p-5 font-bold text-sm border-b border-slate-200 dark:border-slate-800">
              <div className="col-span-4">Feature Area</div>
              <div className="col-span-4 text-rose-600 dark:text-rose-400">Traditional Ops</div>
              <div className="col-span-4 text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> HostelCore System
              </div>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-slate-800/80 text-xs sm:text-sm">
              {COMPARISON_ITEMS.map((item, idx) => (
                <div key={idx} className="grid grid-cols-12 p-5 items-center hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-all duration-300">
                  <div className="col-span-4 font-bold text-slate-900 dark:text-white">{item.feature}</div>
                  <div className="col-span-4 text-slate-600 dark:text-slate-400 pr-2 flex items-start gap-1.5">
                    <X className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                    <span>{item.traditional}</span>
                  </div>
                  <div className="col-span-4 text-slate-800 dark:text-slate-100 font-semibold flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-500 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                    <span>{item.hostelCore}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* TESTIMONIALS SECTION                                         */}
      {/* ============================================================ */}
      <section id="testimonials" className="py-8 bg-slate-50 dark:bg-[#070b19] relative">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-6">
            <span className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-amber-500/30 shadow-sm">
              Loved by Directors & Wardens
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mt-5">
              What Campuses Say{" "}
              <span className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
                About Us
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="p-8 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-amber-500/40 transition-all duration-300 shadow-md dark:shadow-xl flex flex-col justify-between relative group hover:-translate-y-1.5"
              >
                <Quote className="absolute top-6 right-6 w-8 h-8 text-slate-300 dark:text-slate-800 group-hover:text-amber-500/20 transition-colors" />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex gap-1">
                      {Array.from({ length: t.stars }).map((_, s) => (
                        <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      {t.campus}
                    </span>
                  </div>

                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center gap-4">
                  <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.gradient} text-slate-950 font-bold flex items-center justify-center text-sm shadow-md`}>
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">{t.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* FAQ ACCORDION                                                */}
      {/* ============================================================ */}
      <section id="faq" className="py-8 bg-slate-100/80 dark:bg-[#0b122c] relative">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-6">
            <span className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-amber-500/30 shadow-sm">
              Clear Answers
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mt-5">
              Frequently Asked <span className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 bg-clip-text text-transparent">Questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 overflow-hidden transition-all duration-300 shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between font-bold text-slate-900 dark:text-white text-base sm:text-lg gap-4"
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${openFaq === idx ? "rotate-180 text-amber-500 dark:text-amber-400" : "text-slate-400"}`} />
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200 dark:border-slate-800/80 pt-4 transition-all duration-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* FINAL CTA & FOOTER                                           */}
      {/* ============================================================ */}
      <footer className="bg-slate-100 dark:bg-[#040711] border-t border-slate-200 dark:border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 text-center space-y-8">
          <div className="flex items-center justify-center gap-3">
            <span className="h-10 w-10 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Building2 className="w-5 h-5 text-slate-950" />
            </span>
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Hostel<span className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 bg-clip-text text-transparent">Core</span>
            </span>
          </div>

          <p className="text-slate-600 dark:text-slate-300 text-sm max-w-xl mx-auto leading-relaxed">
            The complete operating system for modern campus hostels. Manage room allocation, WhatsApp billing, biometric gates, and mess dining seamlessly.
          </p>

          <div className="flex justify-center gap-4">
            <Link
              href="/register"
              className="px-8 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-yellow-500 shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all duration-300"
            >
              Get Started Free
            </Link>
            <Link
              href="/login"
              className="px-8 py-3.5 rounded-xl text-sm font-bold text-slate-800 dark:text-white border border-slate-300 dark:border-slate-700 hover:border-amber-500 hover:text-amber-600 dark:hover:border-amber-400 dark:hover:text-amber-400 transition-all duration-300"
            >
              Sign In
            </Link>
          </div>

          <div className="pt-8 border-t border-slate-200 dark:border-slate-900 text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} HostelCore Inc. All rights reserved. • ISO 27001 Certified • 256-Bit SSL Encryption
          </div>
        </div>
      </footer>
    </div>
  );
}

