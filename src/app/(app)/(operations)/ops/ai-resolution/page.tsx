"use client";

import { useState, useEffect } from "react";
import {
  Bot, Sparkles, Lightbulb, ShieldCheck, Search, Loader2,
  ChevronDown, CheckCircle2, Wand2, Copy, Check,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import EmptyState from "@/components/ui/EmptyState";
import { OPS_AI_SUGGESTIONS, type OpsAiSuggestion } from "@/lib/data/ops-complaint-data";

const CATEGORY_STYLES: Record<string, { color: string; bg: string }> = {
  "Electrical Issues": { color: "text-yellow-600 dark:text-yellow-400", bg: "bg-yellow-50 dark:bg-yellow-500/10" },
  "Plumbing Issues": { color: "text-cyan-600 dark:text-cyan-400", bg: "bg-cyan-50 dark:bg-cyan-500/10" },
  "Mess/Food": { color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-50 dark:bg-orange-500/10" },
  "Wi-Fi & Internet": { color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10" },
  "Housekeeping": { color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-500/10" },
  "Noise Complaint": { color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-50 dark:bg-purple-500/10" },
  "Pest Control": { color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-500/10" },
  "Laundry": { color: "text-pink-600 dark:text-pink-400", bg: "bg-pink-50 dark:bg-pink-500/10" },
  "Medical": { color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-500/10" },
  "Room Maintenance": { color: "text-slate-600 dark:text-slate-400", bg: "bg-slate-50 dark:bg-slate-500/10" },
};

export default function AiResolutionPage() {
  const [suggestions, setSuggestions] = useState<OpsAiSuggestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("ALL");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setSuggestions(OPS_AI_SUGGESTIONS);
    setLoading(false);
  }, []);

  const categories = Array.from(new Set(suggestions.map((s) => s.category)));
  const totalSuggestions = suggestions.length;
  const resolvedCategories = categories.length;

  const filtered = suggestions.filter((s) => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!s.category.toLowerCase().includes(q) && !s.problem.toLowerCase().includes(q) && !s.suggestion.toLowerCase().includes(q)) return false;
    }
    if (filterCategory !== "ALL" && s.category !== filterCategory) return false;
    return true;
  });

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Operations · AI Resolution Suggestions" />

      <div>
        <h1 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <Bot size={22} className="text-gold" />
          AI Resolution Suggestions
        </h1>
        <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Use AI-generated guidance for common complaint categories and improve first-time resolution rates</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Lightbulb size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="AI Suggestions" value={String(totalSuggestions)} delta="Practical advice" deltaTone="neutral" />
        <StatCard icon={<Sparkles size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Categories" value={String(resolvedCategories)} delta="Triage support" deltaTone="neutral" />
        <StatCard icon={<ShieldCheck size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Service Confidence" value="Improved" delta="Resolution quality" deltaTone="up" />
        <StatCard icon={<Wand2 size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="AI Coverage" value="100%" delta="All categories" deltaTone="up" />
      </div>

      <div className="card p-4 space-y-3">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search AI suggestions..."
              className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
            />
          </div>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="h-9 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-xs focus:outline-none focus:ring-2 focus:ring-gold/50"
          >
            <option value="ALL">All Categories</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Loader2 size={24} className="animate-spin text-gold" /></div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Bot size={22} />}
          title="No AI suggestions found"
          description="No AI suggestions match the current filters."
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((s, idx) => {
            const isExpanded = expandedId === String(idx);
            const cs = CATEGORY_STYLES[s.category] || CATEGORY_STYLES["Room Maintenance"];
            return (
              <section key={idx} className="card overflow-hidden">
                <button
                  onClick={() => toggleExpand(String(idx))}
                  className="w-full p-4 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-navy-800/50 transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-gold/10 flex items-center justify-center shrink-0 text-gold">
                      <Sparkles size={16} />
                    </div>
                    <div className="min-w-0 text-left">
                      <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 truncate">{s.problem}</p>
                      <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${cs.bg} ${cs.color}`}>{s.category}</span>
                        <span className="text-[11px] text-slate-400">AI-generated guidance</span>
                      </div>
                    </div>
                  </div>
                  <ChevronDown size={16} className={`shrink-0 text-slate-400 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4">
                    <div className="border-t border-slate-100 dark:border-navy-700/60 pt-4">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center shrink-0 text-gold">
                          <Lightbulb size={14} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1.5">AI Recommendation</p>
                          <p className="text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed">{s.suggestion}</p>
                        </div>
                        <button
                          onClick={() => handleCopy(String(idx), s.suggestion)}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-navy-600 text-xs font-medium hover:bg-slate-50 dark:hover:bg-navy-700 shrink-0"
                        >
                          {copiedId === String(idx) ? <Check size={12} className="text-green-500" /> : <Copy size={12} />}
                          {copiedId === String(idx) ? "Copied" : "Copy"}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      <div className="text-center text-[12px] text-slate-400 dark:text-slate-500 pt-2 pb-1">
        {suggestions.length} AI suggestions | AI Resolution Module · Part of HostelCore Operations
      </div>
    </main>
  );
}