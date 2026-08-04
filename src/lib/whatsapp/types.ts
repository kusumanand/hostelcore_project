export interface WhatsAppConnectionStatus {
  connected: boolean;
  qrCode?: string;
  phoneNumber?: string;
  battery?: number;
  pluggedIn?: boolean;
}

export interface WhatsAppMessage {
  id: string;
  to: string;
  message: string;
  type: "text" | "image" | "document" | "template";
  status: "pending" | "sent" | "delivered" | "read" | "failed";
  sentAt?: string;
  deliveredAt?: string;
  readAt?: string;
  error?: string;
}

export interface WhatsAppTemplate {
  id: string;
  name: string;
  category: "fee_reminder" | "attendance_alert" | "complaint_update" | "receipt" | "broadcast" | "general";
  content: string;
  variables: string[];
  createdAt: string;
  updatedAt: string;
}

export interface BroadcastMessage {
  id: string;
  title: string;
  message: string;
  recipients: string[];
  status: "draft" | "scheduled" | "sending" | "sent" | "failed";
  scheduledAt?: string;
  sentAt?: string;
  successCount: number;
  failCount: number;
  createdAt: string;
}

export interface ChatbotRule {
  id: string;
  trigger: string;
  response: string;
  type: "keyword" | "exact" | "regex";
  isActive: boolean;
}

export interface AutomationSchedule {
  id: string;
  name: string;
  type: "fee_reminder" | "attendance_alert" | "complaint_update" | "receipt_sharing";
  isActive: boolean;
  schedule: "daily" | "weekly" | "monthly" | "custom";
  cronExpression?: string;
  lastRun?: string;
  nextRun?: string;
  createdAt: string;
}

export interface WhatsAppLog {
  id: string;
  timestamp: string;
  action: string;
  details: string;
  status: "success" | "error" | "info";
  recipient?: string;
}