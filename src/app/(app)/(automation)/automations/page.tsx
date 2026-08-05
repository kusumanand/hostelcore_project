"use client";

import { useState } from "react";
import {
  Bot,
  Send,
  Bell,
  AlertTriangle,
  Receipt,
  Megaphone,
  CheckCircle,
  Activity,
  Users,
  Clock,
  MessageCircle,
  Wifi,
  WifiOff,
} from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";

const modules = [
  {
    id: "fee-reminder",
    title: "Fee Reminder",
    description: "Automated fee payment reminders via WhatsApp",
    icon: <Bell size={18} />,
    href: "/automations/fee-reminder",
    status: "active",
    stats: "1,234 msgs this month",
  },
  {
    id: "attendance-alert",
    title: "Attendance Alert",
    description: "Real-time attendance notifications to parents",
    icon: <AlertTriangle size={18} />,
    href: "/automations/attendance-alert",
    status: "active",
    stats: "567 alerts this week",
  },
  {
    id: "complaint-updates",
    title: "Complaint Updates",
    description: "Automated complaint status updates",
    icon: <Activity size={18} />,
    href: "/automations/complaint-updates",
    status: "active",
    stats: "89 updates today",
  },
  {
    id: "receipt-sharing",
    title: "Receipt Sharing",
    description: "Instant payment receipt sharing via WhatsApp",
    icon: <Receipt size={18} />,
    href: "/automations/receipt-sharing",
    status: "active",
    stats: "456 receipts shared",
  },
  {
    id: "broadcast",
    title: "Broadcast Notifications",
    description: "Send bulk WhatsApp messages to parents and students",
    icon: <Megaphone size={18} />,
    href: "/automations/broadcast",
    status: "active",
    stats: "12 broadcasts this month",
  },
  {
    id: "ai-chatbot",
    title: "AI Chatbot",
    description: "AI-powered WhatsApp chatbot for instant responses",
    icon: <Bot size={18} />,
    href: "/automations/ai-chatbot",
    status: "active",
    stats: "342 conversations this week",
  },
];

export default function WhatsAppAutomationPage() {
  const [connectionStatus, setConnectionStatus] = useState<"connected" | "disconnected" | "connecting">("disconnected");
  const [isLoading, setIsLoading] = useState(false);

  const toggleConnection = async () => {
    setIsLoading(true);
    try {
      if (connectionStatus === "disconnected") {
        const res = await fetch("/api/whatsapp/status", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "connect" }),
        });
        if (res.ok) setConnectionStatus("connected");
      } else {
        const res = await fetch("/api/whatsapp/status", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "disconnect" }),
        });
        if (res.ok) setConnectionStatus("disconnected");
      }
    } catch (error) {
      console.error("Failed to toggle connection:", error);
    }
    setIsLoading(false);
  };

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader
        title="WhatsApp Automation"
        description="Manage WhatsApp integrations, automated messages, and chatbot"
        actions={[
          {
            label: connectionStatus === "connected" ? "Disconnect" : "Connect",
            icon: connectionStatus === "connected" ? <WifiOff size={14} /> : <Wifi size={14} />,
            onClick: toggleConnection,
          },
        ]}
      />

      {/* Connection Status */}
      <div className="card p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-2.5 h-2.5 rounded-full ${
              connectionStatus === "connected" ? "bg-emerald-500" :
              connectionStatus === "connecting" ? "bg-amber-500 animate-pulse" :
              "bg-rose-500"
            }`} />
            <div>
              <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">
                WhatsApp {connectionStatus === "connected" ? "Connected" : "Disconnected"}
              </p>
              <p className="text-[12px] text-slate-500 dark:text-slate-400">
                {connectionStatus === "connected"
                  ? "WhatsApp is active and ready to send messages"
                  : "Connect to WhatsApp to start sending messages"}
              </p>
            </div>
          </div>
          <button
            onClick={toggleConnection}
            disabled={isLoading}
            className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-colors ${
              connectionStatus === "connected"
                ? "bg-rose-500/15 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300 hover:bg-rose-500/25"
                : "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300 hover:bg-emerald-500/25"
            } disabled:opacity-50`}
          >
            {isLoading ? "Connecting..." : connectionStatus === "connected" ? "Disconnect" : "Connect"}
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard label="Messages Sent" value="2,688" icon={<Send size={18} />} trend="up" trendValue="+12%" color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Active Users" value="1,234" icon={<Users size={18} />} trend="up" trendValue="+8%" color="#059669" bgColor="#ECFDF5" />
        <StatsCard label="Success Rate" value="98.5%" icon={<CheckCircle size={18} />} trend="up" trendValue="+0.5%" color="#7C3AED" bgColor="#F5F3FF" />
        <StatsCard label="Scheduled Jobs" value="6" icon={<Clock size={18} />} trend="up" trendValue="+2" color="#E11D48" bgColor="#FEF2F2" />
      </div>

      {/* Automation Modules Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {modules.map((module) => (
          <a
            key={module.id}
            href={module.href}
            className="card p-4 hover:shadow-md transition-shadow group block"
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: "#EEF0FD", color: "#4338CA" }}
              >
                {module.icon}
              </div>
              <span className={`px-2 py-1 rounded-full text-[11px] font-semibold ${
                module.status === "active"
                  ? "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300"
                  : "bg-slate-500/10 text-slate-600 dark:bg-white/10 dark:text-slate-300"
              }`}>
                {module.status === "active" ? "Active" : "Inactive"}
              </span>
            </div>
            <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-1">{module.title}</h3>
            <p className="text-[12px] text-slate-500 dark:text-slate-400 mb-2">{module.description}</p>
            <p className="text-[11px] text-slate-400 dark:text-slate-500">{module.stats}</p>
          </a>
        ))}
      </div>
    </div>
  );
}