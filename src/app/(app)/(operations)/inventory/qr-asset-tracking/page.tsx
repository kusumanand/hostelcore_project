"use client";

import { useState } from "react";
import {
  QrCode,
  Search,
  RefreshCw,
  Scan,
  Smartphone,
  Printer,
  CheckCircle2,
  Package,
  Camera,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

interface QRCodeAsset {
  id: string;
  name: string;
  qrCode: string;
  location: string;
  category: string;
  lastScanned: string;
  scanCount: number;
  status: "active" | "inactive";
}

const QR_ASSETS: QRCodeAsset[] = [
  { id: "QR-001", name: "Wooden Bed Frame - Room 101", qrCode: "AST-001-BLK-A-R101", location: "Block A - Room 101", category: "Furniture", lastScanned: "2026-04-01", scanCount: 24, status: "active" },
  { id: "QR-002", name: "Study Table - Room 205", qrCode: "AST-002-BLK-B-R205", location: "Block B - Room 205", category: "Furniture", lastScanned: "2026-03-28", scanCount: 18, status: "active" },
  { id: "QR-003", name: "Water Cooler - Ground Floor", qrCode: "AST-004-BLK-A-GF", location: "Block A - Ground Floor", category: "Appliances", lastScanned: "2026-04-05", scanCount: 42, status: "active" },
  { id: "QR-004", name: "LED TV - Common Room", qrCode: "AST-006-BLK-A-CR", location: "Common Room - Block A", category: "Electronics", lastScanned: "2026-03-25", scanCount: 15, status: "active" },
  { id: "QR-005", name: "Air Conditioner - Room 201", qrCode: "AST-007-BLK-C-R201", location: "Block C - Room 201", category: "Appliances", lastScanned: "2026-02-10", scanCount: 8, status: "active" },
  { id: "QR-006", name: "Fire Extinguisher - Corridor A", qrCode: "AST-010-BLK-A-COR", location: "Block A - Corridor", category: "Safety", lastScanned: "2026-04-01", scanCount: 56, status: "active" },
  { id: "QR-007", name: "Almirah - Room 108 (Retired)", qrCode: "AST-005-BLK-B-R108", location: "Store Room", category: "Furniture", lastScanned: "2025-12-20", scanCount: 3, status: "inactive" },
];

export default function QRAssetTrackingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [scanMode, setScanMode] = useState(false);

  const filtered = QR_ASSETS.filter((a) => {
    const q = searchQuery.toLowerCase();
    return a.name.toLowerCase().includes(q) || a.id.toLowerCase().includes(q) || a.qrCode.toLowerCase().includes(q) || a.location.toLowerCase().includes(q);
  });

  const activeCount = QR_ASSETS.filter((a) => a.status === "active").length;
  const totalScans = QR_ASSETS.reduce((s, a) => s + a.scanCount, 0);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Inventory · QR Asset Tracking" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<QrCode size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="QR Assets" value={String(QR_ASSETS.length)} delta="Tagged items" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Active QR Codes" value={String(activeCount)} delta={`${Math.round((activeCount / QR_ASSETS.length) * 100)}% active`} deltaTone="up" />
        <StatCard icon={<Scan size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Total Scans" value={String(totalScans)} delta="All time scans" deltaTone="neutral" />
        <StatCard icon={<Package size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Categories" value={String(new Set(QR_ASSETS.map((a) => a.category)).size)} delta="Asset types" deltaTone="neutral" />
      </div>

      {/* Scan Mode Toggle */}
      <div className="card p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search by name, ID, or QR code..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
          </div>
          <button onClick={() => setScanMode(!scanMode)} className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-[12px] font-medium transition-colors ${scanMode ? "bg-gold text-navy-950 border-gold" : "border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700"}`}>
            <Camera size={14} /> {scanMode ? "Scanning Active" : "Scan QR Code"}
          </button>
          <button className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors">
            <Printer size={14} /> Print QR Labels
          </button>
          <Link href="/inventory" className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors ml-auto">
            ← Back to Inventory
          </Link>
        </div>
      </div>

      {/* Scan Mode UI */}
      {scanMode && (
        <div className="card p-8 flex flex-col items-center text-center gap-4">
          <div className="w-24 h-24 rounded-2xl bg-slate-100 dark:bg-navy-800 flex items-center justify-center border-2 border-dashed border-gold/50">
            <Camera size={40} className="text-gold" />
          </div>
          <div>
            <h3 className="text-[15px] font-semibold text-slate-700 dark:text-slate-200">QR Scanner Ready</h3>
            <p className="text-[12px] text-slate-500 mt-1">Point your device camera at a QR code to scan an asset</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20">
            <Smartphone size={14} className="text-amber-600" />
            <span className="text-[11px] text-amber-700 dark:text-amber-300">Use mobile device for best scanning experience</span>
          </div>
        </div>
      )}

      {/* QR Assets List */}
      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">ID</th>
                <th className="px-4 py-3 font-semibold">Asset Name</th>
                <th className="px-4 py-3 font-semibold">QR Code</th>
                <th className="px-4 py-3 font-semibold">Location</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Scans</th>
                <th className="px-4 py-3 font-semibold">Last Scanned</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map((asset) => (
                <tr key={asset.id} className="text-[12px] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-800/50 transition-colors">
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{asset.id}</td>
                  <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{asset.name}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <QrCode size={14} className="text-slate-400" />
                      <code className="text-[10px] bg-slate-100 dark:bg-navy-800 px-1.5 py-0.5 rounded font-mono">{asset.qrCode}</code>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{asset.location}</td>
                  <td className="px-4 py-3">{asset.category}</td>
                  <td className="px-4 py-3 font-medium">{asset.scanCount}</td>
                  <td className="px-4 py-3 text-slate-500">{asset.lastScanned}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${asset.status === "active" ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-slate-50 text-slate-500 border-slate-200 dark:bg-navy-700 dark:text-slate-400"}`}>
                      {asset.status.charAt(0).toUpperCase() + asset.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={8} className="px-4 py-8 text-center text-[13px] text-slate-400">No QR assets found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}