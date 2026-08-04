"use client";

import { useMemo, useState } from "react";
import {
  Armchair,
  Search,
  Filter,
  X,
  Clock,
  CheckCircle2,
  Calendar,
  BarChart3,
  BookOpen,
  Plus,
  History,
  ChevronRight,
  MapPin,
  Users,
  XCircle,
  CheckCheck,
  DoorOpen,
} from "lucide-react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

/* ── Types ──── */
type RoomStatus = "Available" | "Occupied" | "Under Maintenance";
type BookingStatus = "Active" | "Completed" | "Cancelled";

interface StudyRoom {
  id: string;
  name: string;
  block: string;
  floor: number;
  capacity: number;
  status: RoomStatus;
  amenities: string[];
}

interface RoomBooking {
  id: string;
  roomId: string;
  roomName: string;
  studentName: string;
  date: string;
  startTime: string;
  endTime: string;
  purpose: string;
  status: BookingStatus;
}

/* ── Mock Data ──── */
const ROOMS: StudyRoom[] = [
  { id: "SR-001", name: "Silent Zone A", block: "Block A", floor: 1, capacity: 8, status: "Available", amenities: ["AC", "Quiet", "Desk Lamps"] },
  { id: "SR-002", name: "Silent Zone B", block: "Block A", floor: 1, capacity: 6, status: "Occupied", amenities: ["AC", "Quiet"] },
  { id: "SR-003", name: "Group Study Room", block: "Block B", floor: 2, capacity: 12, status: "Available", amenities: ["AC", "Whiteboard", "Projector"] },
  { id: "SR-004", name: "Discussion Room 1", block: "Block B", floor: 2, capacity: 4, status: "Available", amenities: ["Whiteboard", "TV Screen"] },
  { id: "SR-005", name: "Discussion Room 2", block: "Block B", floor: 2, capacity: 4, status: "Under Maintenance", amenities: ["Whiteboard"] },
  { id: "SR-006", name: "Reading Hall", block: "Block C", floor: 3, capacity: 20, status: "Available", amenities: ["AC", "Silent", "Comfortable Seating"] },
  { id: "SR-007", name: "Computer Lab", block: "Block C", floor: 3, capacity: 10, status: "Available", amenities: ["AC", "Computers", "WiFi"] },
  { id: "SR-008", name: "Quiet Corner", block: "Block A", floor: 1, capacity: 4, status: "Occupied", amenities: ["Silent", "Individual Cubicles"] },
];

const INITIAL_BOOKINGS: RoomBooking[] = [
  { id: "BK-1001", roomId: "SR-001", roomName: "Silent Zone A", studentName: "Ankit Kumar", date: "2026-07-20", startTime: "09:00", endTime: "11:00", purpose: "Exam Preparation", status: "Active" },
  { id: "BK-1002", roomId: "SR-002", roomName: "Silent Zone B", studentName: "Riya Shah", date: "2026-07-20", startTime: "14:00", endTime: "16:00", purpose: "Reading", status: "Active" },
  { id: "BK-1003", roomId: "SR-004", roomName: "Discussion Room 1", studentName: "Manav Verma", date: "2026-07-19", startTime: "10:00", endTime: "12:00", purpose: "Group Project Discussion", status: "Completed" },
  { id: "BK-1004", roomId: "SR-008", roomName: "Quiet Corner", studentName: "Priya Singh", date: "2026-07-19", startTime: "15:00", endTime: "17:00", purpose: "Assignment Work", status: "Completed" },
  { id: "BK-1005", roomId: "SR-003", roomName: "Group Study Room", studentName: "Sahil Khan", date: "2026-07-18", startTime: "11:00", endTime: "13:00", purpose: "Study Group", status: "Cancelled" },
  { id: "BK-1006", roomId: "SR-007", roomName: "Computer Lab", studentName: "Ankit Kumar", date: "2026-07-21", startTime: "10:00", endTime: "12:00", purpose: "Online Course", status: "Active" },
];

const ROOM_STATUS_STYLES: Record<RoomStatus, string> = {
  Available: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Occupied: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  "Under Maintenance": "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

const BOOKING_STATUS_STYLES: Record<BookingStatus, string> = {
  Active: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Completed: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
  Cancelled: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

const TABS = [
  { key: "rooms", label: "Available Rooms", icon: DoorOpen },
  { key: "bookings", label: "My Bookings", icon: BookOpen },
  { key: "history", label: "Booking History", icon: History },
  { key: "analytics", label: "Analytics", icon: BarChart3 },
] as const;

type TabKey = (typeof TABS)[number]["key"];

const TIME_SLOTS = [
  "06:00-08:00", "08:00-10:00", "10:00-12:00", "12:00-14:00",
  "14:00-16:00", "16:00-18:00", "18:00-20:00", "20:00-22:00",
];

const PIE_COLORS = ["#10B981", "#F59E0B", "#EF4444", "#3B82F6"];
const STATUS_FILTERS = ["All", "Available", "Occupied", "Under Maintenance"];

/* ── Root Component ──── */
export default function StudyRoomPage() {
  const [rooms] = useState<StudyRoom[]>(ROOMS);
  const [bookings, setBookings] = useState<RoomBooking[]>(INITIAL_BOOKINGS);
  const [activeTab, setActiveTab] = useState<TabKey>("rooms");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<StudyRoom | null>(null);
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTimeSlot, setBookingTimeSlot] = useState("");
  const [bookingPurpose, setBookingPurpose] = useState("");
  const [showDetailDrawer, setShowDetailDrawer] = useState(false);
  const [detailBooking, setDetailBooking] = useState<RoomBooking | null>(null);

  const availableCount = rooms.filter((r) => r.status === "Available").length;
  const activeBookingsCount = bookings.filter((b) => b.status === "Active").length;
  const totalBookingsCount = bookings.length;

  const filteredRooms = useMemo(() => {
    return rooms.filter((r) => {
      const matchesStatus = statusFilter === "All" || r.status === statusFilter;
      const q = query.trim().toLowerCase();
      const matchesQuery = !q || r.name.toLowerCase().includes(q) || r.id.toLowerCase().includes(q) || r.block.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [rooms, query, statusFilter]);

  const myBookings = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bookings.filter((b) => {
      const matchesQuery = !q || b.roomName.toLowerCase().includes(q) || b.id.toLowerCase().includes(q) || b.purpose.toLowerCase().includes(q);
      return matchesQuery && b.status === "Active";
    });
  }, [bookings, query]);

  const bookingHistory = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bookings.filter((b) => {
      const matchesQuery = !q || b.roomName.toLowerCase().includes(q) || b.id.toLowerCase().includes(q) || b.purpose.toLowerCase().includes(q);
      return matchesQuery;
    });
  }, [bookings, query]);

  const handleBookRoom = () => {
    if (!selectedRoom || !bookingDate || !bookingTimeSlot || !bookingPurpose) return;
    const [startTime, endTime] = bookingTimeSlot.split("-");
    const id = `BK-${1007 + bookings.length}`;
    const newBooking: RoomBooking = {
      id, roomId: selectedRoom.id, roomName: selectedRoom.name,
      studentName: "Current Student", date: bookingDate,
      startTime, endTime, purpose: bookingPurpose, status: "Active",
    };
    setBookings((prev) => [newBooking, ...prev]);
    setShowBookingModal(false);
    setSelectedRoom(null);
    setBookingDate("");
    setBookingTimeSlot("");
    setBookingPurpose("");
  };

  const handleCancelBooking = (id: string) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: "Cancelled" } : b)));
  };

  const handleCompleteBooking = (id: string) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: "Completed" } : b)));
  };

  const viewBookingDetail = (booking: RoomBooking) => {
    setDetailBooking(booking);
    setShowDetailDrawer(true);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Student Services · Study Room" />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard icon={<DoorOpen size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Rooms" value={String(rooms.length)} delta="All rooms" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Available Now" value={String(availableCount)} delta="Ready to book" deltaTone="up" />
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Booked Today" value={String(activeBookingsCount)} delta="Active bookings" deltaTone="neutral" />
        <StatCard icon={<BookOpen size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Total Bookings" value={String(totalBookingsCount)} delta="All time" deltaTone="neutral" />
      </div>

      {/* Tabs */}
      <div className="card border-gold/50 bg-white/95 p-2 flex items-center gap-2 overflow-x-auto shadow-lg shadow-navy-950/10 dark:bg-navy-800">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`shrink-0 flex items-center gap-1.5 text-[12.5px] px-3 py-2 rounded-lg border-2 shadow-sm transition-all whitespace-nowrap ${
                active
                  ? "gold-gradient border-gold-dark text-navy-950 shadow-md font-semibold"
                  : "border-slate-300 bg-slate-50 text-slate-700 hover:border-gold/60 hover:bg-gold/10 dark:border-navy-600 dark:bg-navy-700/50 dark:text-slate-200 dark:hover:border-gold/60 dark:hover:bg-navy-700"
              }`}
            >
              <Icon size={14} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab: Available Rooms */}
      {activeTab === "rooms" && (
        <div className="space-y-4">
          <div className="card p-4 flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search rooms by name, ID, or block..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-[13px] text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold/40"
              />
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto">
              <Filter size={14} className="text-slate-400 shrink-0" />
              {STATUS_FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setStatusFilter(f)}
                  className={`shrink-0 text-[12px] px-3 py-1.5 rounded-full border transition-colors ${
                    statusFilter === f
                      ? "gold-gradient border-2 border-gold-dark text-navy-950 shadow-sm ring-2 ring-gold/25 font-semibold"
                      : "border-slate-200 dark:border-navy-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-navy-800"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredRooms.map((room) => (
              <div key={room.id} className="card p-4 hover:shadow-lg transition-all hover:border-gold/50 border border-transparent">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl gold-gradient/10 flex items-center justify-center text-navy-950 dark:text-white">
                    <Armchair size={20} />
                  </div>
                  <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${ROOM_STATUS_STYLES[room.status]}`}>{room.status}</span>
                </div>
                <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white">{room.name}</h3>
                <p className="text-[12px] text-slate-400 mt-0.5">{room.id} · {room.block}, Floor {room.floor}</p>
                <div className="mt-3 flex items-center gap-2 text-[12px] text-slate-500 dark:text-slate-400">
                  <Users size={14} />
                  <span>Capacity: {room.capacity} seats</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {room.amenities.map((amenity) => (
                    <span key={amenity} className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-navy-700 text-slate-600 dark:text-slate-400">{amenity}</span>
                  ))}
                </div>
                {room.status === "Available" && (
                  <button
                    onClick={() => { setSelectedRoom(room); setShowBookingModal(true); }}
                    className="mt-4 w-full flex items-center justify-center gap-1.5 text-[12px] font-medium py-2 rounded-lg gold-gradient text-navy-950"
                  >
                    <Plus size={14} /> Book Now
                  </button>
                )}
                {room.status === "Occupied" && (
                  <div className="mt-4 w-full flex items-center justify-center gap-1.5 text-[12px] font-medium py-2 rounded-lg bg-slate-100 dark:bg-navy-800 text-slate-400 cursor-not-allowed">
                    <Clock size={14} /> Currently Occupied
                  </div>
                )}
                {room.status === "Under Maintenance" && (
                  <div className="mt-4 w-full flex items-center justify-center gap-1.5 text-[12px] font-medium py-2 rounded-lg bg-rose-50 dark:bg-rose-500/10 text-rose-500 cursor-not-allowed">
                    <XCircle size={14} /> Under Maintenance
                  </div>
                )}
              </div>
            ))}
            {filteredRooms.length === 0 && (
              <div className="col-span-full card p-10 text-center text-[13px] text-slate-400">No rooms match your search criteria.</div>
            )}
          </div>
        </div>
      )}

      {/* Tab: My Bookings */}
      {activeTab === "bookings" && (
        <div className="space-y-4">
          <div className="card p-4 flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search active bookings..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-[13px] text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold/40"
              />
            </div>
          </div>

          <div className="space-y-3">
            {myBookings.map((booking) => (
              <div
                key={booking.id}
                className="card p-4 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-gold/50 border border-transparent transition-all cursor-pointer"
                onClick={() => viewBookingDetail(booking)}
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center shrink-0">
                  <Armchair size={22} className="text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white">{booking.roomName}</h3>
                  <p className="text-[12px] text-slate-400">{booking.id}</p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1"><Calendar size={13} /> {booking.date}</span>
                    <span className="flex items-center gap-1"><Clock size={13} /> {booking.startTime} - {booking.endTime}</span>
                    <span className="flex items-center gap-1"><MapPin size={13} /> {booking.purpose}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0" onClick={(e) => e.stopPropagation()}>
                  <button onClick={() => handleCompleteBooking(booking.id)}
                    className="flex items-center gap-1 text-[11px] font-medium px-2.5 py-1.5 rounded-md bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                    <CheckCheck size={12} /> Complete
                  </button>
                  <button onClick={() => handleCancelBooking(booking.id)}
                    className="flex items-center gap-1 text-[11px] font-medium px-2.5 py-1.5 rounded-md bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">
                    <XCircle size={12} /> Cancel
                  </button>
                  <ChevronRight size={16} className="text-slate-300" />
                </div>
              </div>
            ))}
            {myBookings.length === 0 && (
              <div className="card p-10 text-center text-[13px] text-slate-400 flex flex-col items-center gap-2">
                <BookOpen size={24} className="text-slate-300" />
                No active bookings. Book a study room to get started!
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab: Booking History */}
      {activeTab === "history" && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100 dark:border-navy-700/60 text-[11px] uppercase tracking-wide text-slate-400">
                  <th className="px-4 py-3 font-medium">Booking ID</th>
                  <th className="px-4 py-3 font-medium">Room</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Time</th>
                  <th className="px-4 py-3 font-medium">Purpose</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookingHistory.map((booking) => (
                  <tr
                    key={booking.id}
                    onClick={() => viewBookingDetail(booking)}
                    className="border-b last:border-0 border-slate-50 dark:border-navy-800 hover:bg-slate-50/70 dark:hover:bg-navy-800/40 cursor-pointer transition-colors"
                  >
                    <td className="px-4 py-3 text-[13px] font-medium text-slate-700 dark:text-slate-100">{booking.id}</td>
                    <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400">{booking.roomName}</td>
                    <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400 whitespace-nowrap">{booking.date}</td>
                    <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400 whitespace-nowrap">{booking.startTime} - {booking.endTime}</td>
                    <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400 max-w-[150px] truncate">{booking.purpose}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${BOOKING_STATUS_STYLES[booking.status]}`}>{booking.status}</span>
                    </td>
                    <td className="px-4 py-3 text-right"><ChevronRight size={16} className="text-slate-300 inline-block" /></td>
                  </tr>
                ))}
                {bookingHistory.length === 0 && (
                  <tr><td colSpan={7} className="px-4 py-10 text-center text-[13px] text-slate-400">No booking history found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Analytics */}
      {activeTab === "analytics" && <AnalyticsTab rooms={rooms} bookings={bookings} />}

      {/* Booking Modal */}
      {showBookingModal && selectedRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Book Study Room</h3>
              <button onClick={() => setShowBookingModal(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <XCircle size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <div className="w-10 h-10 rounded-xl gold-gradient/10 flex items-center justify-center text-navy-950">
                  <Armchair size={20} />
                </div>
                <div>
                  <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{selectedRoom.name}</h4>
                  <p className="text-[12px] text-slate-400">{selectedRoom.id} · {selectedRoom.block}, Floor {selectedRoom.floor} · Capacity: {selectedRoom.capacity}</p>
                </div>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Date</label>
                <input type="date" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Time Slot</label>
                <select value={bookingTimeSlot} onChange={(e) => setBookingTimeSlot(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option value="">Select time slot</option>
                  {TIME_SLOTS.map((slot) => (<option key={slot} value={slot}>{slot}</option>))}
                </select>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Purpose</label>
                <input type="text" value={bookingPurpose} onChange={(e) => setBookingPurpose(e.target.value)}
                  placeholder="e.g., Exam Preparation, Group Study"
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleBookRoom} disabled={!bookingDate || !bookingTimeSlot || !bookingPurpose}
                  className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition disabled:opacity-40">
                  <CheckCheck size={16} className="inline mr-1" /> Confirm Booking
                </button>
                <button onClick={() => setShowBookingModal(false)}
                  className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Detail Drawer */}
      {showDetailDrawer && detailBooking && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={() => setShowDetailDrawer(false)}>
          <div onClick={(e) => e.stopPropagation()} className="h-full w-full max-w-md bg-white dark:bg-navy-900 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-navy-700/60">
              <div>
                <p className="text-[15px] font-semibold text-slate-800 dark:text-white">{detailBooking.roomName}</p>
                <p className="text-[12px] text-slate-400">{detailBooking.id}</p>
              </div>
              <button onClick={() => setShowDetailDrawer(false)} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-800">
                <X size={16} />
              </button>
            </div>
            <div className="p-4 space-y-5">
              <span className={`inline-block text-[11px] font-medium px-2.5 py-1 rounded-full ${BOOKING_STATUS_STYLES[detailBooking.status]}`}>{detailBooking.status}</span>
              <section className="space-y-2">
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Booking Details</h4>
                <div className="flex items-center gap-2 text-[13px] text-slate-600 dark:text-slate-300"><Calendar size={14} className="text-slate-400" /> Date: {detailBooking.date}</div>
                <div className="flex items-center gap-2 text-[13px] text-slate-600 dark:text-slate-300"><Clock size={14} className="text-slate-400" /> Time: {detailBooking.startTime} - {detailBooking.endTime}</div>
                <div className="flex items-center gap-2 text-[13px] text-slate-600 dark:text-slate-300"><MapPin size={14} className="text-slate-400" /> Purpose: {detailBooking.purpose}</div>
                <div className="flex items-center gap-2 text-[13px] text-slate-600 dark:text-slate-300"><Users size={14} className="text-slate-400" /> Booked By: {detailBooking.studentName}</div>
              </section>
              <section className="space-y-2">
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Room Details</h4>
                <p className="text-[13px] text-slate-600 dark:text-slate-300">{detailBooking.roomName}</p>
                <p className="text-[12px] text-slate-400">{detailBooking.roomId}</p>
              </section>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

/* ── Analytics Tab ──── */
function AnalyticsTab({ rooms, bookings }: { rooms: StudyRoom[]; bookings: RoomBooking[] }) {
  const byStatus = [
    { name: "Available", value: rooms.filter((r) => r.status === "Available").length },
    { name: "Occupied", value: rooms.filter((r) => r.status === "Occupied").length },
    { name: "Maintenance", value: rooms.filter((r) => r.status === "Under Maintenance").length },
  ];

  const byDay = useMemo(() => {
    const counts: Record<string, number> = {};
    bookings.forEach((b) => { counts[b.date] = (counts[b.date] ?? 0) + 1; });
    return Object.entries(counts).map(([date, count]) => ({ date, count })).reverse();
  }, [bookings]);

  const byStatusBooking = [
    { name: "Active", value: bookings.filter((b) => b.status === "Active").length },
    { name: "Completed", value: bookings.filter((b) => b.status === "Completed").length },
    { name: "Cancelled", value: bookings.filter((b) => b.status === "Cancelled").length },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="card p-4 lg:col-span-2">
        <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">Rooms by Status</h3>
        <div style={{ height: 240 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={byStatus} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
              <Bar dataKey="value" fill="#4338CA" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="card p-4">
        <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">Room Distribution</h3>
        <div style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={byStatus} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={42} outerRadius={64} paddingAngle={2} strokeWidth={0}>
                {byStatus.map((_, i) => (<Cell key={i} fill={PIE_COLORS[i]} />))}
              </Pie>
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-1 mt-2">
          {byStatus.map((d, i) => (
            <div key={d.name} className="flex items-center justify-between text-[12px]">
              <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: PIE_COLORS[i] }} /> {d.name}
              </span>
              <span className="text-slate-600 dark:text-slate-300 font-medium">{d.value}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="card p-4 lg:col-span-2">
        <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">Bookings by Day</h3>
        <div style={{ height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={byDay} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
              <Line type="monotone" dataKey="count" stroke="#4338CA" strokeWidth={2} dot={{ r: 3, fill: "#4338CA" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="card p-4">
        <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">Booking Status</h3>
        <div style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={byStatusBooking} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={42} outerRadius={64} paddingAngle={2} strokeWidth={0}>
                {byStatusBooking.map((_, i) => (<Cell key={i} fill={PIE_COLORS[i]} />))}
              </Pie>
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-1 mt-2">
          {byStatusBooking.map((d, i) => (
            <div key={d.name} className="flex items-center justify-between text-[12px]">
              <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: PIE_COLORS[i] }} /> {d.name}
              </span>
              <span className="text-slate-600 dark:text-slate-300 font-medium">{d.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
