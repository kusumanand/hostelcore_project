"use client";

import { useMemo, useState } from "react";
import {
  Hotel,
  Plus,
  Search,
  Eye,
  X,
  Users,
  Building2,
  CalendarDays,
  CheckCircle2,
  XCircle,
  Clock,
  Phone,
  Mail,
  CreditCard,
  BedDouble,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

interface GuestBooking {
  id: string;
  guestName: string;
  guestContact: string;
  guestEmail: string;
  idProof: string;
  roomNumber: string;
  block: string;
  floor: number;
  roomType: "Single" | "Double" | "Suite";
  checkIn: string;
  checkOut: string;
  nights: number;
  totalAmount: number;
  amountPaid: number;
  status: "Confirmed" | "Checked In" | "Checked Out" | "Cancelled";
  purpose: string;
  hostName: string;
  hostId: string;
  specialRequests: string;
}

const BOOKINGS: GuestBooking[] = [
  { id: "GBK-001", guestName: "Mr. Anand Verma", guestContact: "+91-9988776655", guestEmail: "anand.v@email.com", idProof: "Aadhar: XXXX-XXXX-1234", roomNumber: "G-301", block: "New Girls Block", floor: 3, roomType: "Double", checkIn: "25 Jul 2026", checkOut: "27 Jul 2026", nights: 2, totalAmount: 4000, amountPaid: 4000, status: "Checked In", purpose: "Visiting daughter", hostName: "Meera D.", hostId: "STU-1010", specialRequests: "Early check-in requested" },
  { id: "GBK-002", guestName: "Mrs. Sunita Sharma", guestContact: "+91-9876543200", guestEmail: "sunita.s@email.com", idProof: "Passport: P1234567", roomNumber: "A-301", block: "Aravind Block", floor: 3, roomType: "Suite", checkIn: "01 Aug 2026", checkOut: "05 Aug 2026", nights: 4, totalAmount: 20000, amountPaid: 10000, status: "Confirmed", purpose: "Parent visit", hostName: "Rahul K.", hostId: "STU-1001", specialRequests: "Extra pillows and vegetarian meals" },
  { id: "GBK-003", guestName: "Mr. Rajesh Patel", guestContact: "+91-9876543300", guestEmail: "rajesh.p@email.com", idProof: "Driving License: DL-123456", roomNumber: "C-401", block: "Shiva Block", floor: 4, roomType: "Single", checkIn: "20 Jul 2026", checkOut: "22 Jul 2026", nights: 2, totalAmount: 6000, amountPaid: 6000, status: "Checked Out", purpose: "Business meeting", hostName: "Deepak P.", hostId: "STU-1007", specialRequests: "" },
  { id: "GBK-004", guestName: "Dr. Priya Singh", guestContact: "+91-9876543400", guestEmail: "priya.s@email.com", idProof: "Aadhar: XXXX-XXXX-5678", roomNumber: "B-301", block: "Vishnu Block", floor: 3, roomType: "Double", checkIn: "28 Jul 2026", checkOut: "30 Jul 2026", nights: 2, totalAmount: 5000, amountPaid: 2500, status: "Confirmed", purpose: "Medical camp visit", hostName: "Sneha R.", hostId: "STU-1005", specialRequests: "Ground floor preferred" },
  { id: "GBK-005", guestName: "Mr. Vikram Gupta", guestContact: "+91-9876543500", guestEmail: "vikram.g@email.com", idProof: "Passport: P7654321", roomNumber: "A-401", block: "Aravind Block", floor: 4, roomType: "Suite", checkIn: "15 Jul 2026", checkOut: "18 Jul 2026", nights: 3, totalAmount: 15000, amountPaid: 15000, status: "Checked Out", purpose: "Family visit", hostName: "Vikram S.", hostId: "STU-1004", specialRequests: "Car parking needed" },
  { id: "GBK-006", guestName: "Mrs. Lakshmi Reddy", guestContact: "+91-9876543600", guestEmail: "lakshmi.r@email.com", idProof: "Aadhar: XXXX-XXXX-9012", roomNumber: "G-401", block: "New Girls Block", floor: 4, roomType: "Double", checkIn: "02 Aug 2026", checkOut: "04 Aug 2026", nights: 2, totalAmount: 4000, amountPaid: 0, status: "Cancelled", purpose: "Parent visit", hostName: "Anjali T.", hostId: "STU-1006", specialRequests: "" },
  { id: "GBK-007", guestName: "Mr. Suresh Kumar", guestContact: "+91-9876543700", guestEmail: "suresh.k@email.com", idProof: "Driving License: DL-789012", roomNumber: "O-201", block: "Old Hostel Block", floor: 2, roomType: "Single", checkIn: "10 Aug 2026", checkOut: "12 Aug 2026", nights: 2, totalAmount: 4000, amountPaid: 2000, status: "Confirmed", purpose: "Official visit", hostName: "Karan J.", hostId: "STU-1011", specialRequests: "Late check-out" },
];

const statusColors: Record<string, string> = {
  Confirmed: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  "Checked In": "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "Checked Out": "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
  Cancelled: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

const typeColors: Record<string, string> = {
  Single: "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300",
  Double: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Suite: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
};

export default function GuestRoomBookingPage() {
  const [query, setQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("All");
  const [selectedBooking, setSelectedBooking] = useState<GuestBooking>(BOOKINGS[0]);
  const [showDetail, setShowDetail] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);

  const activeGuests = BOOKINGS.filter((b) => b.status === "Checked In").length;
  const upcoming = BOOKINGS.filter((b) => b.status === "Confirmed").length;
  const totalRevenue = BOOKINGS.filter((b) => b.status !== "Cancelled").reduce((acc, b) => acc + b.totalAmount, 0);

  const filtered = useMemo(() => {
    return BOOKINGS.filter((b) => {
      const mq = `${b.guestName} ${b.hostName} ${b.roomNumber} ${b.block} ${b.idProof}`.toLowerCase().includes(query.toLowerCase());
      const ms = filterStatus === "All" || b.status === filterStatus;
      return mq && ms;
    });
  }, [query, filterStatus]);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Hostel Management · Guest Room Booking" />

      {/* KPI Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Hotel size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Bookings" value={String(BOOKINGS.length)} delta="All time" deltaTone="neutral" />
        <StatCard icon={<Users size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Active Guests" value={String(activeGuests)} delta="Currently checked in" deltaTone="up" />
        <StatCard icon={<CalendarDays size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Upcoming" value={String(upcoming)} delta="Confirmed bookings" deltaTone="neutral" />
        <StatCard icon={<CreditCard size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Total Revenue" value={`₹${totalRevenue.toLocaleString()}`} delta="From all bookings" deltaTone="up" />
      </div>

      {/* Main Table */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Guest Room Bookings</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filtered.length} booking(s)</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guest, host, room..."
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            >
              <option value="All">All Status</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Checked In">Checked In</option>
              <option value="Checked Out">Checked Out</option>
              <option value="Cancelled">Cancelled</option>
            </select>
            <button
              onClick={() => setShowBookingForm(true)}
              className="flex items-center gap-1.5 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition"
            >
              <Plus size={14} /> New Booking
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1200px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Guest</th>
                <th className="px-4 py-3 font-semibold">Room</th>
                <th className="px-4 py-3 font-semibold">Block</th>
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">Check In</th>
                <th className="px-4 py-3 font-semibold">Check Out</th>
                <th className="px-4 py-3 font-semibold">Amount</th>
                <th className="px-4 py-3 font-semibold">Paid</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map((b) => (
                <tr
                  key={b.id}
                  className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg gold-gradient text-[10px] font-bold text-navy-950">
                        {b.guestName.split(" ").slice(1).map((n) => n[0]).join("") || b.guestName[0]}
                      </span>
                      <div>
                        <p className="font-semibold text-slate-700 dark:text-slate-100">{b.guestName}</p>
                        <p className="text-[11px] text-slate-400">{b.guestContact}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{b.roomNumber}</td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{b.block}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${typeColors[b.roomType]}`}>{b.roomType}</span>
                  </td>
                  <td className="px-4 py-3">{b.checkIn}</td>
                  <td className="px-4 py-3">{b.checkOut}</td>
                  <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">₹{b.totalAmount.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={b.amountPaid >= b.totalAmount ? "text-emerald-600 font-semibold" : "text-amber-600 font-semibold"}>
                      ₹{b.amountPaid.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[b.status]}`}>{b.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => { setSelectedBooking(b); setShowDetail(true); }}
                      className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"
                      title="View"
                    >
                      <Eye size={14} className="text-slate-500" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Detail Modal */}
      {showDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Booking {selectedBooking.id}</h3>
              <button onClick={() => setShowDetail(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><X size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl gold-gradient text-lg font-bold text-navy-950">
                    {selectedBooking.guestName.split(" ").slice(1).map((n) => n[0]).join("") || selectedBooking.guestName[0]}
                  </span>
                  <div>
                    <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{selectedBooking.guestName}</h4>
                    <p className="text-[12px] text-slate-500">{selectedBooking.idProof}</p>
                  </div>
                </div>
                <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[selectedBooking.status]}`}>{selectedBooking.status}</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <ProfileField label="Contact" value={selectedBooking.guestContact} />
                <ProfileField label="Email" value={selectedBooking.guestEmail} />
                <ProfileField label="Room Number" value={selectedBooking.roomNumber} />
                <ProfileField label="Block" value={selectedBooking.block} />
                <ProfileField label="Floor" value={String(selectedBooking.floor)} />
                <ProfileField label="Room Type" value={selectedBooking.roomType} />
                <ProfileField label="Check In" value={selectedBooking.checkIn} />
                <ProfileField label="Check Out" value={selectedBooking.checkOut} />
                <ProfileField label="Nights" value={String(selectedBooking.nights)} />
                <ProfileField label="Total Amount" value={`₹${selectedBooking.totalAmount.toLocaleString()}`} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <ProfileField label="Amount Paid" value={`₹${selectedBooking.amountPaid.toLocaleString()}`} />
                <ProfileField label="Balance" value={`₹${(selectedBooking.totalAmount - selectedBooking.amountPaid).toLocaleString()}`} />
              </div>
              {selectedBooking.hostName && (
                <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20">
                  <p className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide">Hosted By</p>
                  <p className="text-[13px] font-medium text-blue-800 dark:text-blue-200">{selectedBooking.hostName} ({selectedBooking.hostId})</p>
                </div>
              )}
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Purpose of Visit</p>
                <p className="text-[12px] text-slate-600 dark:text-slate-300">{selectedBooking.purpose}</p>
              </div>
              {selectedBooking.specialRequests && (
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Special Requests</p>
                  <p className="text-[12px] text-amber-700 dark:text-amber-300 p-3 rounded-lg bg-amber-50 dark:bg-amber-500/10">{selectedBooking.specialRequests}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* New Booking Modal */}
      {showBookingForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">New Guest Room Booking</h3>
              <button onClick={() => setShowBookingForm(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><X size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Guest Name</label>
                  <input type="text" placeholder="e.g. Mr. Anand Verma" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Contact Number</label>
                  <input type="text" placeholder="e.g. +91-9988776655" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Email</label>
                  <input type="email" placeholder="e.g. guest@email.com" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">ID Proof</label>
                  <input type="text" placeholder="e.g. Aadhar: XXXX-1234" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Block</label>
                  <select className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                    <option value="Aravind Block">Aravind Block</option>
                    <option value="Vishnu Block">Vishnu Block</option>
                    <option value="Shiva Block">Shiva Block</option>
                    <option value="New Girls Block">New Girls Block</option>
                    <option value="Old Hostel Block">Old Hostel Block</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Room Type</label>
                  <select className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                    <option value="Single">Single</option>
                    <option value="Double">Double</option>
                    <option value="Suite">Suite</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Check In Date</label>
                  <input type="date" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Check Out Date</label>
                  <input type="date" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Host Name (Student)</label>
                  <input type="text" placeholder="e.g. Meera D." className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Host Student ID</label>
                  <input type="text" placeholder="e.g. STU-1010" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Purpose of Visit</label>
                <input type="text" placeholder="e.g. Visiting daughter" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Special Requests</label>
                <textarea rows={2} placeholder="Any special requests..." className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200 resize-none" />
              </div>
            </div>
            <div className="p-5 border-t border-slate-100 dark:border-navy-700/60 flex gap-3 justify-end">
              <button onClick={() => setShowBookingForm(false)} className="px-4 py-2 text-[12px] font-semibold text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-800 transition">Cancel</button>
              <button onClick={() => setShowBookingForm(false)} className="flex items-center gap-1.5 px-4 py-2 text-[12px] font-semibold gold-gradient text-navy-950 rounded-lg hover:brightness-105 transition"><CheckCircle2 size={14} /> Create Booking</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

