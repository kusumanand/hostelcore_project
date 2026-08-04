"use client";

import { useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Building2, TrendingUp, Users, RefreshCw } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";
import DataTable from "@/components/reports/DataTable";
import { formatPercentage, formatNumber } from "@/lib/utils/report-utils";

const OCCUPANCY_TREND = [
  { month: "Feb", occupancy: 82, capacity: 100, available: 18 },
  { month: "Mar", occupancy: 84, capacity: 100, available: 16 },
  { month: "Apr", occupancy: 83, capacity: 100, available: 17 },
  { month: "May", occupancy: 86, capacity: 100, available: 14 },
  { month: "Jun", occupancy: 89, capacity: 100, available: 11 },
  { month: "Jul", occupancy: 88, capacity: 100, available: 12 },
];

const BLOCK_OCCUPANCY = [
  { name: "Block A", value: 92, color: "#4338CA" },
  { name: "Block B", value: 85, color: "#059669" },
  { name: "Block C", value: 78, color: "#7C3AED" },
  { name: "Block D", value: 95, color: "#F59E0B" },
];

const ROOM_RECORDS = [
  { room: "A-101", block: "A", floor: 1, type: "Double", capacity: 2, occupied: 2, status: "Full" },
  { room: "A-102", block: "A", floor: 1, type: "Single", capacity: 1, occupied: 1, status: "Full" },
  { room: "A-103", block: "A", floor: 1, type: "Double", capacity: 2, occupied: 1, status: "Partial" },
  { room: "B-201", block: "B", floor: 2, type: "Triple", capacity: 3, occupied: 3, status: "Full" },
  { room: "B-202", block: "B", floor: 2, type: "Double", capacity: 2, occupied: 0, status: "Vacant" },
  { room: "B-203", block: "B", floor: 2, type: "Single", capacity: 1, occupied: 1, status: "Full" },
  { room: "C-301", block: "C", floor: 3, type: "Double", capacity: 2, occupied: 2, status: "Full" },
  { room: "C-302", block: "C", floor: 3, type: "Triple", capacity: 3, occupied: 2, status: "Partial" },
  { room: "C-303", block: "C", floor: 3, type: "Double", capacity: 2, occupied: 1, status: "Partial" },
  { room: "D-101", block: "D", floor: 1, type: "Single", capacity: 1, occupied: 1, status: "Full" },
  { room: "D-102", block: "D", floor: 1, type: "Double", capacity: 2, occupied: 2, status: "Full" },
  { room: "D-103", block: "D", floor: 1, type: "Triple", capacity: 3, occupied: 3, status: "Full" },
];

const COLUMNS = [
  { key: "room", label: "Room", width: "80px" },
  { key: "block", label: "Block", width: "70px" },
  { key: "floor", label: "Floor", width: "60px" },
  { key: "type", label: "Type" },
  { key: "capacity", label: "Capacity", width: "70px" },
  { key: "occupied", label: "Occupied", width: "70px" },
  {
    key: "status",
    label: "Status",
    render: (value: unknown) => {
      const s = value as string;
      const colors: Record<string, string> = {
        Full: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
        Partial: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
        Vacant: "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400",
      };
      return <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium ${colors[s] ?? ""}`}>{s}</span>;
    },
  },
];

export default function OccupancyAnalyticsPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const trend = useMemo(() => OCCUPANCY_TREND, []);
  const blocks = useMemo(() => BLOCK_OCCUPANCY, []);
  const records = useMemo(() => ROOM_RECORDS, []);

  const avgOccupancy = trend.reduce((s, m) => s + m.occupancy, 0) / trend.length;
  const totalCapacity = records.reduce((s, r) => s + r.capacity, 0);
  const totalOccupied = records.reduce((s, r) => s + r.occupied, 0);
  const fullRooms = records.filter((r) => r.status === "Full").length;

  const handleImport = (data: Record<string, unknown>[]) => {
    console.log("Imported occupancy data:", data);
    setRefreshKey((k) => k + 1);
  };

  const fmt = (value: unknown) => [`${Number(value) || 0}%`, ""];

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader title="Occupancy Analytics" description="Analyze room occupancy rates, trends, and capacity utilization across all blocks." exportData={records} filename="occupancy-analytics" onImport={handleImport} actions={[{ label: "Refresh Data", icon: <RefreshCw size={14} />, onClick: () => setRefreshKey((k) => k + 1) }]} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard label="Avg Occupancy" value={formatPercentage(avgOccupancy)} trend="up" trendValue="+2.1%" subtitle="this period" icon={<TrendingUp size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Total Capacity" value={formatNumber(totalCapacity)} trend="up" trendValue="0" subtitle="unchanged" icon={<Building2 size={18} />} color="#059669" bgColor="#ECFDF5" />
        <StatsCard label="Total Occupied" value={formatNumber(totalOccupied)} trend="up" trendValue="+3.5%" subtitle="this period" icon={<Users size={18} />} color="#7C3AED" bgColor="#F5F3FF" />
        <StatsCard label="Full Rooms" value={formatNumber(fullRooms)} trend="up" trendValue="+2" subtitle="this month" icon={<Building2 size={18} />} color="#E11D48" bgColor="#FEF2F2" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Occupancy Rate Trend</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trend} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                <defs><linearGradient id="occFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#4338CA" stopOpacity={0.3} /><stop offset="95%" stopColor="#4338CA" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `${v}%`} domain={[60, 100]} />
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                <Area type="monotone" dataKey="occupancy" stroke="#4338CA" strokeWidth={2} fill="url(#occFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Block-wise Occupancy</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={blocks} barGap={4} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `${v}%`} domain={[0, 100]} />
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {blocks.map((entry, idx) => <Cell key={idx} fill={entry.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <DataTable title="Room Occupancy Details" columns={COLUMNS} data={records} filename="room-occupancy" searchPlaceholder="Search by room, block, or type..." />
    </div>
  );
}