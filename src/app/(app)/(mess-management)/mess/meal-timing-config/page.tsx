"use client";

import { useState } from "react";
import {
  Clock,
  Sun,
  Moon,
  Coffee,
  Save,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Timer,
  UtensilsCrossed,
  ArrowLeft,
  CalendarDays,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import { MEAL_TIMINGS, MEAL_ICONS, type MealCategory } from "@/lib/data/menu-data";
import Link from "next/link";

interface MealTimingEntry {
  category: MealCategory;
  startTime: string;
  endTime: string;
  isEnabled: boolean;
  servingDuration: number;
  maxDelay: number;
}

const DEFAULT_TIMINGS: MealTimingEntry[] = MEAL_TIMINGS.map((t) => ({
  category: t.category,
  startTime: t.startTime,
  endTime: t.endTime,
  isEnabled: true,
  servingDuration: 120,
  maxDelay: 15,
}));

export default function MealTimingConfigPage() {
  const [timings, setTimings] = useState<MealTimingEntry[]>(DEFAULT_TIMINGS);
  const [toast, setToast] = useState<{ show: boolean; msg: string; ok: boolean }>({
    show: false,
    msg: "",
    ok: true,
  });
  const [globalBuffer, setGlobalBuffer] = useState(15);

  const showToast = (msg: string, ok: boolean) => {
    setToast({ show: true, msg, ok });
    setTimeout(() => setToast({ show: false, msg: "", ok: true }), 3000);
  };

  const updateTiming = (
    category: MealCategory,
    field: keyof MealTimingEntry,
    value: string | boolean | number
  ) => {
    setTimings(
      timings.map((t) => (t.category === category ? { ...t, [field]: value } : t))
    );
  };

  const handleSave = () => {
    showToast("Meal timings saved successfully!", true);
  };

  const handleReset = () => {
    setTimings(DEFAULT_TIMINGS);
    setGlobalBuffer(15);
    showToast("Timings reset to defaults", true);
  };

  const getDuration = (start: string, end: string) => {
    const [sh, sm] = start.split(":").map(Number);
    const [eh, em] = end.split(":").map(Number);
    return (eh * 60 + em) - (sh * 60 + sm);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Mess · Meal Timing Configuration" />

      {toast.show && (
        <div
          className={`fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium ${
            toast.ok
              ? "bg-emerald-50 border-emerald-200 text-emerald-700"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          {toast.ok ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
          {toast.msg}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          icon={<Clock size={18} />}
          iconColor="#4338CA"
          iconBg="#EEF0FD"
          label="Meal Slots"
          value={String(timings.filter((t) => t.isEnabled).length)}
          delta="Active slots"
          deltaTone="neutral"
        />
        <StatCard
          icon={<Timer size={18} />}
          iconColor="#059669"
          iconBg="#E6F7EF"
          label="Total Duration"
          value={`${timings.reduce((s, t) => s + getDuration(t.startTime, t.endTime), 0)} min`}
          delta="All meals"
          deltaTone="neutral"
        />
        <StatCard
          icon={<Coffee size={18} />}
          iconColor="#D97706"
          iconBg="#FEF3C7"
          label="Buffer Time"
          value={`${globalBuffer} min`}
          delta="Global delay buffer"
          deltaTone="neutral"
        />
        <StatCard
          icon={<UtensilsCrossed size={18} />}
          iconColor="#B6852A"
          iconBg="#FBF1DD"
          label="Categories"
          value={String(new Set(timings.map((t) => t.category)).size)}
          delta="Meal types"
          deltaTone="neutral"
        />
      </div>

      {/* Actions */}
      <div className="card p-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
              Configure Meal Serving Times
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors"
            >
              <RefreshCw size={14} /> Reset Defaults
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 rounded-lg bg-gold px-4 py-2 text-[12px] font-semibold text-navy-950 hover:bg-gold-dark transition-colors shadow-sm shadow-gold/20"
            >
              <Save size={14} /> Save Changes
            </button>
            <Link
              href="/mess/menu-planning"
              className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors"
            >
              <ArrowLeft size={14} /> Menu Planning Hub
            </Link>
          </div>
        </div>
      </div>

      {/* Timing Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {timings.map((timing) => {
          const duration = getDuration(timing.startTime, timing.endTime);
          return (
            <div
              key={timing.category}
              className={`card p-5 transition-all ${
                !timing.isEnabled ? "opacity-60" : ""
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center">
                    <span className="text-xl">{MEAL_ICONS[timing.category]}</span>
                  </div>
                  <div>
                    <h3 className="text-[14px] font-semibold text-slate-700 dark:text-slate-200">
                      {timing.category}
                    </h3>
                    <p className="text-[11px] text-slate-500">{duration} min serving window</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={timing.isEnabled}
                    onChange={(e) => updateTiming(timing.category, "isEnabled", e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-gold" />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                    Start Time
                  </label>
                  <input
                    type="time"
                    value={timing.startTime}
                    onChange={(e) => updateTiming(timing.category, "startTime", e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                    End Time
                  </label>
                  <input
                    type="time"
                    value={timing.endTime}
                    onChange={(e) => updateTiming(timing.category, "endTime", e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                    Serving Duration (min)
                  </label>
                  <input
                    type="number"
                    value={timing.servingDuration}
                    onChange={(e) =>
                      updateTiming(timing.category, "servingDuration", Number(e.target.value))
                    }
                    min={30}
                    max={240}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                    Max Delay (min)
                  </label>
                  <input
                    type="number"
                    value={timing.maxDelay}
                    onChange={(e) =>
                      updateTiming(timing.category, "maxDelay", Number(e.target.value))
                    }
                    min={0}
                    max={60}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                  />
                </div>
              </div>

              {/* Duration Bar */}
              <div className="mt-3">
                <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                  <span>{timing.startTime}</span>
                  <span className="font-medium text-slate-600 dark:text-slate-300">
                    {duration} min
                  </span>
                  <span>{timing.endTime}</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-navy-800">
                  <div
                    className="h-full rounded-full bg-gold transition-all"
                    style={{ width: `${Math.min((duration / 240) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Global Settings */}
      <section className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Clock size={16} className="text-gold" />
          <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">
            Global Timing Settings
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">
              Global Delay Buffer (minutes)
            </label>
            <input
              type="number"
              value={globalBuffer}
              onChange={(e) => setGlobalBuffer(Number(e.target.value))}
              min={0}
              max={60}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <p className="text-[10px] text-slate-400 mt-1">
              Extra buffer added to all meal end times
            </p>
          </div>
          <div>
            <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">
              Meal Notification Before (min)
            </label>
            <input
              type="number"
              defaultValue={15}
              min={5}
              max={60}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <p className="text-[10px] text-slate-400 mt-1">
              Notify residents before meal starts
            </p>
          </div>
          <div>
            <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">
              Late Entry Cutoff (min after start)
            </label>
            <input
              type="number"
              defaultValue={30}
              min={0}
              max={120}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <p className="text-[10px] text-slate-400 mt-1">
              After this time, late entry requires approval
            </p>
          </div>
        </div>
      </section>

      {/* Timing Summary */}
      <section className="card p-5">
        <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">
          Daily Schedule Overview
        </h3>
        <div className="space-y-3">
          {timings
            .filter((t) => t.isEnabled)
            .sort((a, b) => a.startTime.localeCompare(b.startTime))
            .map((timing, i) => (
              <div key={timing.category} className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-sm">
                  {MEAL_ICONS[timing.category]}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-medium text-slate-700 dark:text-slate-200">
                      {timing.category}
                    </span>
                    <span className="text-[12px] text-slate-500">
                      {timing.startTime} - {timing.endTime}
                    </span>
                  </div>
                  <div className="relative mt-1 h-2 rounded-full bg-slate-100 dark:bg-navy-800">
                    {i > 0 && (
                      <div
                        className="absolute h-full bg-slate-200 dark:bg-navy-700"
                        style={{
                          left: `${(getMinutes(timings.filter((t) => t.isEnabled)[i - 1].endTime) / 1440) * 100}%`,
                          right: `${100 - (getMinutes(timing.startTime) / 1440) * 100}%`,
                        }}
                      />
                    )}
                    <div
                      className="absolute h-full rounded-full bg-gold"
                      style={{
                        left: `${(getMinutes(timing.startTime) / 1440) * 100}%`,
                        width: `${((getMinutes(timing.endTime) - getMinutes(timing.startTime)) / 1440) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
        </div>
      </section>
    </main>
  );
}

function getMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

