import { WhatsAppConnectionStatus, WhatsAppLog } from "./types";

// In-memory store for WhatsApp connection state
// In production, this would use a database or Redis
let connectionStatus: WhatsAppConnectionStatus = {
  connected: false,
};

let messageLog: WhatsAppLog[] = [];
let qrCodeData: string | null = null;

/**
 * Simulates WhatsApp Web client connection
 * In production, this would use whatsapp-web.js library
 * 
 * The actual whatsapp-web.js integration would be:
 * 
 * import { Client, LocalAuth } from 'whatsapp-web.js';
 * 
 * const client = new Client({
 *   authStrategy: new LocalAuth(),
 *   puppeteer: { headless: true }
 * });
 * 
 * client.on('qr', (qr) => { qrCodeData = qr; });
 * client.on('ready', () => { connectionStatus.connected = true; });
 * client.on('disconnected', () => { connectionStatus.connected = false; });
 * client.initialize();
 */

export function getWhatsAppClient() {
  return {
    getStatus: (): WhatsAppConnectionStatus => connectionStatus,
    getQRCode: (): string | null => qrCodeData,
    getMessageLog: () => messageLog,
  };
}

export function setConnectionStatus(status: Partial<WhatsAppConnectionStatus>) {
  connectionStatus = { ...connectionStatus, ...status };
}

export function setQRCode(qr: string | null) {
  qrCodeData = qr;
}

export function addLogEntry(entry: Omit<WhatsAppLog, "id">) {
  const fullEntry: WhatsAppLog = {
    ...entry,
    id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  };
  messageLog.unshift(fullEntry);
  // Keep only last 1000 entries
  if (messageLog.length > 1000) {
    messageLog = messageLog.slice(0, 1000);
  }
}

export function clearLogs() {
  messageLog = [];
}