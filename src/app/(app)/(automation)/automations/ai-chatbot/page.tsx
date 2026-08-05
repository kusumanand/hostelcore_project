"use client";

import { useState } from "react";
import { Bot, Send, Plus, Trash2, ToggleLeft, ToggleRight, MessageCircle } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";

interface ChatbotRule {
  id: string;
  trigger: string;
  response: string;
  type: "keyword" | "exact" | "regex";
  isActive: boolean;
}

export default function AIChatbotPage() {
  const [rules, setRules] = useState<ChatbotRule[]>([
    { id: "rule-1", trigger: "hello", response: "Hello! Welcome to Hostel Management. How can I help you today?", type: "keyword", isActive: true },
    { id: "rule-2", trigger: "fee", response: "For fee-related queries, please visit the Finance section or contact the accounts department.", type: "keyword", isActive: true },
    { id: "rule-3", trigger: "complaint", response: "To register a complaint, please use the Complaint Ticket system or type your issue here.", type: "keyword", isActive: true },
    { id: "rule-4", trigger: "attendance", response: "For attendance-related information, please check the Attendance section in the Parent Portal.", type: "keyword", isActive: true },
    { id: "rule-5", trigger: "contact", response: "You can reach us at: Phone: +91-XXXXXXXXXX, Email: support@hostelmanagement.com", type: "keyword", isActive: true },
  ]);

  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<{ role: "user" | "bot"; text: string }[]>([
    { role: "bot", text: "Hello! I'm the Hostel Management Assistant. How can I help you today?" },
  ]);

  const handleChat = () => {
    if (!chatInput.trim()) return;
    setChatMessages((prev) => [...prev, { role: "user", text: chatInput }]);

    const lower = chatInput.toLowerCase();
    let response = "I'm sorry, I didn't understand that. Please contact the hostel administration for assistance.";
    for (const rule of rules) {
      if (!rule.isActive) continue;
      if (rule.type === "keyword" && lower.includes(rule.trigger.toLowerCase())) {
        response = rule.response;
        break;
      }
      if (rule.type === "exact" && lower === rule.trigger.toLowerCase()) {
        response = rule.response;
        break;
      }
    }
    setTimeout(() => {
      setChatMessages((prev) => [...prev, { role: "bot", text: response }]);
    }, 500);
    setChatInput("");
  };

  const toggleRule = (id: string) => {
    setRules((prev) => prev.map((r) => r.id === id ? { ...r, isActive: !r.isActive } : r));
  };

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader title="AI Chatbot" description="AI-powered WhatsApp chatbot for instant responses" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatsCard label="Conversations Today" value="342" icon={<MessageCircle size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Auto-Reply Rate" value="87.5%" icon={<Bot size={18} />} trend="up" trendValue="+2.3%" color="#059669" bgColor="#ECFDF5" />
        <StatsCard label="Active Rules" value={rules.filter((r) => r.isActive).length.toString()} icon={<Bot size={18} />} color="#7C3AED" bgColor="#F5F3FF" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chatbot Simulator */}
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Chatbot Simulator</h3>
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg h-72 overflow-y-auto p-3 space-y-3">
            {chatMessages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] px-3 py-2 rounded-lg text-[12px] ${
                  msg.role === "user"
                    ? "bg-indigo-600 text-white"
                    : "bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300"
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-3">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleChat()}
              placeholder="Type a message to test the chatbot..."
              className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg text-[12px] text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
            <button onClick={handleChat} className="px-3 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
              <Send size={14} />
            </button>
          </div>
        </div>

        {/* Chatbot Rules */}
        <div className="card p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">Auto-Reply Rules</h3>
            <button className="flex items-center gap-1 px-2.5 py-1.5 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-lg text-[11px] font-semibold hover:bg-indigo-100 dark:hover:bg-indigo-500/20">
              <Plus size={14} /> Add Rule
            </button>
          </div>
          <div className="space-y-2 max-h-72 overflow-y-auto">
            {rules.map((rule) => (
              <div key={rule.id} className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded text-[10px] font-semibold uppercase">
                      {rule.type}
                    </span>
                    <span className="text-[13px] font-medium text-slate-700 dark:text-slate-100">"{rule.trigger}"</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button onClick={() => toggleRule(rule.id)} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded">
                      {rule.isActive ? <ToggleRight size={16} className="text-emerald-500" /> : <ToggleLeft size={16} className="text-slate-400" />}
                    </button>
                    <button className="p-1 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded text-rose-400">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{rule.response}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}