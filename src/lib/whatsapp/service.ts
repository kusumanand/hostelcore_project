import {
  WhatsAppMessage,
  WhatsAppTemplate,
  BroadcastMessage,
  ChatbotRule,
  AutomationSchedule,
  WhatsAppLog,
} from "./types";
import { getWhatsAppClient, addLogEntry, setConnectionStatus } from "./client";

// In-memory data stores (in production, use database)
const messageStore: WhatsAppMessage[] = [];
const templateStore: WhatsAppTemplate[] = [
  {
    id: "tpl-1",
    name: "Fee Reminder",
    category: "fee_reminder",
    content: "Dear Parent, this is a reminder that the hostel fee of ₹{amount} for {student} is due on {dueDate}. Please make the payment at the earliest. - Hostel Management",
    variables: ["amount", "student", "dueDate"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "tpl-2",
    name: "Attendance Alert",
    category: "attendance_alert",
    content: "Dear Parent, your ward {student} was marked {status} today ({date}). For any queries, please contact the hostel warden. - Hostel Management",
    variables: ["student", "status", "date"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "tpl-3",
    name: "Complaint Update",
    category: "complaint_update",
    content: "Dear {student}, your complaint #{ticketId} regarding {issue} has been updated to '{status}'. - Hostel Management",
    variables: ["student", "ticketId", "issue", "status"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "tpl-4",
    name: "Payment Receipt",
    category: "receipt",
    content: "Dear Parent, thank you for your payment of ₹{amount} for {student}. Receipt #{receiptNo} has been generated. - Hostel Management",
    variables: ["amount", "student", "receiptNo"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "tpl-5",
    name: "General Broadcast",
    category: "broadcast",
    content: "Dear Parent, {message}. - Hostel Management",
    variables: ["message"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const broadcastStore: BroadcastMessage[] = [];
const chatbotRulesStore: ChatbotRule[] = [
  { id: "rule-1", trigger: "hello", response: "Hello! Welcome to Hostel Management. How can I help you today?", type: "keyword", isActive: true },
  { id: "rule-2", trigger: "fee", response: "For fee-related queries, please visit the Finance section or contact the accounts department.", type: "keyword", isActive: true },
  { id: "rule-3", trigger: "complaint", response: "To register a complaint, please use the Complaint Ticket system or type your issue here.", type: "keyword", isActive: true },
  { id: "rule-4", trigger: "attendance", response: "For attendance-related information, please check the Attendance section in the Parent Portal.", type: "keyword", isActive: true },
  { id: "rule-5", trigger: "contact", response: "You can reach us at: Phone: +91-XXXXXXXXXX, Email: support@hostelmanagement.com", type: "keyword", isActive: true },
];

const scheduleStore: AutomationSchedule[] = [
  {
    id: "sch-1",
    name: "Daily Fee Reminder",
    type: "fee_reminder",
    isActive: true,
    schedule: "daily",
    lastRun: new Date(Date.now() - 86400000).toISOString(),
    nextRun: new Date(Date.now() + 86400000).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: "sch-2",
    name: "Attendance Alert",
    type: "attendance_alert",
    isActive: true,
    schedule: "daily",
    lastRun: new Date(Date.now() - 43200000).toISOString(),
    nextRun: new Date(Date.now() + 43200000).toISOString(),
    createdAt: new Date().toISOString(),
  },
];

const logStore: WhatsAppLog[] = [];

// Generate unique IDs
let idCounter = 100;
function generateId(prefix: string): string {
  idCounter++;
  return `${prefix}-${idCounter}-${Date.now()}`;
}

// ========== Message Functions ==========

export function sendMessage(to: string, message: string): WhatsAppMessage {
  const msg: WhatsAppMessage = {
    id: generateId("msg"),
    to,
    message,
    type: "text",
    status: "sent",
    sentAt: new Date().toISOString(),
  };

  messageStore.unshift(msg);
  
  addLogEntry({
    timestamp: new Date().toISOString(),
    action: "SEND_MESSAGE",
    details: `Message sent to ${to}`,
    status: "success",
    recipient: to,
  });

  return msg;
}

export function getMessages(): WhatsAppMessage[] {
  return messageStore;
}

// ========== Template Functions ==========

export function getTemplates(): WhatsAppTemplate[] {
  return templateStore;
}

export function getTemplateById(id: string): WhatsAppTemplate | undefined {
  return templateStore.find((t) => t.id === id);
}

export function createTemplate(template: Omit<WhatsAppTemplate, "id" | "createdAt" | "updatedAt">): WhatsAppTemplate {
  const newTemplate: WhatsAppTemplate = {
    ...template,
    id: generateId("tpl"),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  templateStore.push(newTemplate);
  return newTemplate;
}

export function updateTemplate(id: string, updates: Partial<WhatsAppTemplate>): WhatsAppTemplate | undefined {
  const index = templateStore.findIndex((t) => t.id === id);
  if (index === -1) return undefined;
  templateStore[index] = {
    ...templateStore[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  return templateStore[index];
}

export function deleteTemplate(id: string): boolean {
  const index = templateStore.findIndex((t) => t.id === id);
  if (index === -1) return false;
  templateStore.splice(index, 1);
  return true;
}

// ========== Broadcast Functions ==========

export function getBroadcasts(): BroadcastMessage[] {
  return broadcastStore;
}

export function createBroadcast(broadcast: Omit<BroadcastMessage, "id" | "createdAt" | "status" | "successCount" | "failCount">): BroadcastMessage {
  const newBroadcast: BroadcastMessage = {
    ...broadcast,
    id: generateId("bcast"),
    status: "draft",
    successCount: 0,
    failCount: 0,
    createdAt: new Date().toISOString(),
  };
  broadcastStore.push(newBroadcast);
  return newBroadcast;
}

export function sendBroadcast(id: string): BroadcastMessage | undefined {
  const broadcast = broadcastStore.find((b) => b.id === id);
  if (!broadcast) return undefined;

  broadcast.status = "sending";
  
  // Simulate sending
  setTimeout(() => {
    broadcast.status = "sent";
    broadcast.successCount = broadcast.recipients.length;
    broadcast.sentAt = new Date().toISOString();
    
    addLogEntry({
      timestamp: new Date().toISOString(),
      action: "SEND_BROADCAST",
      details: `Broadcast "${broadcast.title}" sent to ${broadcast.recipients.length} recipients`,
      status: "success",
    });
  }, 2000);

  return broadcast;
}

// ========== Chatbot Rules ==========

export function getChatbotRules(): ChatbotRule[] {
  return chatbotRulesStore;
}

export function createChatbotRule(rule: Omit<ChatbotRule, "id">): ChatbotRule {
  const newRule: ChatbotRule = {
    ...rule,
    id: generateId("rule"),
  };
  chatbotRulesStore.push(newRule);
  return newRule;
}

export function updateChatbotRule(id: string, updates: Partial<ChatbotRule>): ChatbotRule | undefined {
  const index = chatbotRulesStore.findIndex((r) => r.id === id);
  if (index === -1) return undefined;
  chatbotRulesStore[index] = { ...chatbotRulesStore[index], ...updates };
  return chatbotRulesStore[index];
}

export function deleteChatbotRule(id: string): boolean {
  const index = chatbotRulesStore.findIndex((r) => r.id === id);
  if (index === -1) return false;
  chatbotRulesStore.splice(index, 1);
  return true;
}

export function processChatbotMessage(message: string): string {
  const lowerMsg = message.toLowerCase();
  for (const rule of chatbotRulesStore) {
    if (!rule.isActive) continue;
    if (rule.type === "exact" && lowerMsg === rule.trigger.toLowerCase()) {
      return rule.response;
    }
    if (rule.type === "keyword" && lowerMsg.includes(rule.trigger.toLowerCase())) {
      return rule.response;
    }
    if (rule.type === "regex") {
      try {
        const regex = new RegExp(rule.trigger, "i");
        if (regex.test(lowerMsg)) return rule.response;
      } catch {}
    }
  }
  return "I'm sorry, I didn't understand that. Please contact the hostel administration for assistance.";
}

// ========== Automation Schedule ==========

export function getSchedules(): AutomationSchedule[] {
  return scheduleStore;
}

export function toggleSchedule(id: string): AutomationSchedule | undefined {
  const schedule = scheduleStore.find((s) => s.id === id);
  if (!schedule) return undefined;
  schedule.isActive = !schedule.isActive;
  return schedule;
}

// ========== Logs ==========

export function getLogs(): WhatsAppLog[] {
  return logStore;
}

export function addLog(log: WhatsAppLog) {
  logStore.unshift(log);
  if (logStore.length > 500) {
    logStore.length = 500;
  }
}

// ========== Connection ==========

export function initializeConnection() {
  const client = getWhatsAppClient();
  return client.getStatus();
}

export function connectWhatsApp() {
  setConnectionStatus({ connected: true, phoneNumber: "+91XXXXXXXXXX" });
  addLogEntry({
    timestamp: new Date().toISOString(),
    action: "CONNECT",
    details: "WhatsApp connected successfully",
    status: "success",
  });
  return getWhatsAppClient().getStatus();
}

export function disconnectWhatsApp() {
  setConnectionStatus({ connected: false, phoneNumber: undefined });
  addLogEntry({
    timestamp: new Date().toISOString(),
    action: "DISCONNECT",
    details: "WhatsApp disconnected",
    status: "info",
  });
  return getWhatsAppClient().getStatus();
}