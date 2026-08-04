"use client";

import { type ReactNode } from "react";
import { Hammer, ArrowRight, Clock, BarChart3, Users, FileText } from "lucide-react";
import Link from "next/link";
import WelcomeHeader from "../dashboard/WelcomeHeader";
import StatCard from "./StatCard";

interface QuickLink {
  label: string;
  href: string;
  icon: ReactNode;
  description: string;
}

interface StatItem {
  label: string;
  value: string;
  delta: string;
  icon: ReactNode;
  color: string;
  bgColor: string;
}

export default function ModulePage({
  title,
  description,
  icon,
  underConstruction = false,
  quickLinks,
  stats,
  features,
}: {
  title: string;
  description: string;
  icon: ReactNode;
  underConstruction?: boolean;
  quickLinks?: QuickLink[];
  stats?: StatItem[];
  features?: { label: string; description: string; icon: ReactNode }[];
}) {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle={`HostelCore \u00b7 ${title}`} />

      {/* Stats Cards */}
      {stats && stats.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {stats.map((stat, i) => (
            <StatCard
              key={i}
              icon={stat.icon}
              iconColor={stat.color}
              iconBg={stat.bgColor}
              label={stat.label}
              value={stat.value}
              delta={stat.delta}
              deltaTone="neutral"
            />
          ))}
        </div>
      )}

      {/* Module Overview Card */}
      <div className="card p-6 lg:p-8 flex flex-col items-center text-center gap-4">
        <div className="w-16 h-16 rounded-2xl gold-gradient flex items-center justify-center text-navy-950 shadow-lg shadow-gold/20">
          <span className="scale-125">{icon}</span>
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">
            {title}
          </h2>
          <p className="text-[14px] text-slate-500 dark:text-slate-400 mt-2 max-w-lg mx-auto leading-relaxed">
            {description}
          </p>
        </div>
        {underConstruction && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-amber-700 dark:text-amber-300">
              <Hammer size={14} />
              {"This module is being built \u2014 check back soon"}
            </span>
          </div>
        )}
      </div>

      {/* Features Grid */}
      {features && features.length > 0 && (
        <section>
          <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">
            Key Features
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feature, i) => (
              <div
                key={i}
                className="card p-5 flex items-start gap-4 hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 rounded-xl gold-gradient/10 flex items-center justify-center shrink-0 text-navy-950 dark:text-white">
                  {feature.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">
                    {feature.label}
                  </h4>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Quick Links */}
      {quickLinks && quickLinks.length > 0 && (
        <section>
          <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">
            Quick Access
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {quickLinks.map((link, i) => (
              <Link
                key={i}
                href={link.href}
                className="flex items-center gap-3 p-4 rounded-xl border border-slate-100 dark:border-navy-700/60 hover:border-gold/50 dark:hover:border-gold/50 hover:shadow-sm transition-all group"
              >
                <div className="w-9 h-9 rounded-lg gold-gradient/10 flex items-center justify-center shrink-0 text-navy-950 dark:text-white">
                  {link.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 group-hover:text-gold transition-colors">
                    {link.label}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                    {link.description}
                  </p>
                </div>
                <ArrowRight size={14} className="shrink-0 text-slate-300 group-hover:text-gold transition-colors" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Module Info Footer */}
      <div className="text-center text-[12px] text-slate-400 dark:text-slate-500 pt-2 pb-1">
        {title} | Part of HostelCore Management System
      </div>
    </main>
  );
}