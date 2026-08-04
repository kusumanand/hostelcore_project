import { WhatsAppConnectionStatus } from "./types";

// In-memory store for WhatsApp connection state
// In production, this would use a database or Redis
let connectionStatus: WhatsAppConnectionStatus = {
  connected: false,
};

let messageLog: any[] = [];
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

export function addLogEntry(entry: any) {
  messageLog.unshift(entry);
  // Keep only last 1000 entries
  if (messageLog.length > 1000) {
    messageLog = messageLog.slice(0, 1000);
  }
}

export function clearLogs() {
  messageLog = [];
}