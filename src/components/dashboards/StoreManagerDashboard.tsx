import StatCard from "@/components/ui/StatCard";
import ListCard, { type ListRow } from "@/components/ui/ListCard";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import RoleQuickLinks, { type QuickLinkItem } from "@/components/dashboard/RoleQuickLinks";
import {
  Boxes,
  Package,
  Truck,
  QrCode,
  AlertTriangle,
  Wrench,
  Sofa,
  ClipboardList,
} from "lucide-react";

const kpis = [
  { icon: <Boxes size={18} />, iconColor: "#4338CA", iconBg: "#EEF0FD", label: "Total Assets", value: "2,340", delta: "Tracked", deltaTone: "neutral" as const },
  { icon: <AlertTriangle size={18} />, iconColor: "#E11D48", iconBg: "#FDE9ED", label: "Stock Alerts", value: "6", delta: "Low stock", deltaTone: "down" as const },
  { icon: <Package size={18} />, iconColor: "#B6852A", iconBg: "#FBF1DD", label: "Open Purchase Orders", value: "9", delta: "Awaiting delivery", deltaTone: "neutral" as const },
  { icon: <Wrench size={18} />, iconColor: "#0D9488", iconBg: "#E7F8F5", label: "AMC Due", value: "3", delta: "This month", deltaTone: "neutral" as const },
];

const stockAlerts: ListRow[] = [
  { avatarLabel: "ST", primary: "LED Tube Lights", secondary: "12 remaining · Reorder level 20", right: "Low Stock", tone: "high" },
  { avatarLabel: "ST", primary: "Mattress Covers", secondary: "8 remaining · Reorder level 15", right: "Low Stock", tone: "high" },
  { avatarLabel: "ST", primary: "Cleaning Supplies", secondary: "30 remaining", right: "OK", tone: "low" },
];

const purchaseOrders: ListRow[] = [
  { avatarLabel: "PO", primary: "Furniture Vendor Co.", secondary: "20 study chairs · PO #4521", right: "In Transit", tone: "medium" },
  { avatarLabel: "PO", primary: "ElectroMart", secondary: "Wiring materials · PO #4519", right: "Delivered", tone: "low" },
];

const quickLinks: QuickLinkItem[] = [
  { label: "Asset Tracking", icon: <Boxes size={18} />, color: "#4338CA", bg: "#EEF0FD", href: "/inventory" },
  { label: "Furniture", icon: <Sofa size={18} />, color: "#0D9488", bg: "#E7F8F5", href: "/store/furniture" },
  { label: "Purchase Orders", icon: <ClipboardList size={18} />, color: "#B6852A", bg: "#FBF1DD", href: "/store/purchase-orders" },
  { label: "Vendor Management", icon: <Truck size={18} />, color: "#7C3AED", bg: "#F1E9FE", href: "/store/vendor-management" },
  { label: "QR Asset Tracking", icon: <QrCode size={18} />, color: "#059669", bg: "#E6F7EF", href: "/store/qr-asset-tracking" },
  { label: "Stock Alerts", icon: <AlertTriangle size={18} />, color: "#E11D48", bg: "#FDE9ED", href: "/store/stock-alerts" },
  { label: "AMC Tracking", icon: <Wrench size={18} />, color: "#0369A1", bg: "#E3F2FB", href: "/store/amc-tracking" },
];

export default function StoreManagerDashboard() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Store Manager workspace · Inventory & Assets" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <StatCard key={k.label} {...k} />
        ))}
      </div>

      <RoleQuickLinks items={quickLinks} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ListCard title="Stock Alerts" icon={<AlertTriangle size={14} />} rows={stockAlerts} />
        <ListCard title="Purchase Orders" icon={<Package size={14} />} rows={purchaseOrders} />
      </div>
    </main>
  );
}
