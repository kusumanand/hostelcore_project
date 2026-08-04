export type AttendanceStatus =
  | "Present"
  | "Absent"
  | "Half Day"
  | "Leave"
  | "Late";

export interface AttendanceRecord {
  id: string;
  staffId: string;
  staffName: string;
  department: string;
  role: string;
  date: string;
  checkIn: string;
  checkOut: string;
  hours: string;
  status: AttendanceStatus;
  remarks: string;
}

export interface DailyAttendance {
  date: string;
  dayOfWeek: string;
  totalStaff: number;
  present: number;
  absent: number;
  halfDay: number;
  leave: number;
  late: number;
}

const staffMembers = [
  { id: "STF-2001", name: "Vikram Sharma", role: "Warden", dept: "Administration" },
  { id: "STF-2002", name: "Rajesh Kumar", role: "Security Guard", dept: "Security" },
  { id: "STF-2003", name: "Anjali Singh", role: "Housekeeping", dept: "Operations" },
  { id: "STF-2004", name: "Mohit Patel", role: "Maintenance", dept: "Maintenance" },
  { id: "STF-2005", name: "Priya Verma", role: "Support Staff", dept: "Administration" },
  { id: "STF-2006", name: "Deepak Singh", role: "Cook", dept: "Mess Operations" },
];

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function generateAttendanceRecords(): AttendanceRecord[] {
  const records: AttendanceRecord[] = [];
  let count = 1;

  // Generate records for the last 30 days
  const now = new Date();
  for (let dayOffset = 0; dayOffset < 30; dayOffset++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dayOffset);
    const dateStr = `${pad(d.getDate())} ${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getMonth()]} ${d.getFullYear()}`;

    // Determine a pattern for each staff member to ensure variety
    staffMembers.forEach((staff, idx) => {
      const dayOfWeek = d.getDay(); // 0=Sun, 6=Sat
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
      const dayMod = (dayOffset + idx) % 10;

      let status: AttendanceStatus;
      let checkIn: string;
      let checkOut: string;
      let hours: string;
      let remarks: string;

      if (isWeekend && staff.role !== "Security Guard" && staff.role !== "Cook") {
        // Most staff get weekends off
        status = "Present";
        checkIn = "08:00 AM";
        checkOut = "05:00 PM";
        hours = "9h 00m";
        remarks = "Weekend duty";
      } else if (dayMod === 0 || dayMod === 1) {
        status = "Present";
        checkIn = "08:00 AM";
        checkOut = "05:00 PM";
        hours = "9h 00m";
        remarks = "Regular shift completed";
      } else if (dayMod === 2) {
        status = "Present";
        checkIn = "07:30 AM";
        checkOut = "04:30 PM";
        hours = "9h 00m";
        remarks = "Early shift completed";
      } else if (dayMod === 3) {
        status = "Late";
        checkIn = "09:30 AM";
        checkOut = "06:00 PM";
        hours = "8h 30m";
        remarks = "Late arrival due to traffic";
      } else if (dayMod === 4) {
        status = "Half Day";
        checkIn = "08:00 AM";
        checkOut = "12:00 PM";
        hours = "4h 00m";
        remarks = "Medical appointment";
      } else if (dayMod === 5) {
        status = "Leave";
        checkIn = "-";
        checkOut = "-";
        hours = "0h 00m";
        remarks = "Approved leave";
      } else if (dayMod === 6) {
        status = "Present";
        checkIn = "08:15 AM";
        checkOut = "05:15 PM";
        hours = "9h 00m";
        remarks = "Regular shift";
      } else {
        status = "Present";
        checkIn = "08:00 AM";
        checkOut = "05:00 PM";
        hours = "9h 00m";
        remarks = "Regular shift completed";
      }

      records.push({
        id: `ATT-${String(count).padStart(3, "0")}`,
        staffId: staff.id,
        staffName: staff.name,
        role: staff.role,
        department: staff.dept,
        date: dateStr,
        checkIn,
        checkOut,
        hours,
        status,
        remarks,
      });
      count++;
    });
  }

  return records;
}

function generateDailyAttendance(): DailyAttendance[] {
  const daily: DailyAttendance[] = [];
  const now = new Date();

  for (let dayOffset = 0; dayOffset < 30; dayOffset++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dayOffset);
    const dateStr = `${pad(d.getDate())} ${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getMonth()]} ${d.getFullYear()}`;
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    daily.push({
      date: dateStr,
      dayOfWeek: dayNames[d.getDay()],
      totalStaff: 6,
      present: 3 + (dayOffset % 3),
      absent: dayOffset % 2 === 0 ? 0 : 1,
      halfDay: dayOffset % 5 === 0 ? 1 : 0,
      leave: dayOffset % 4 === 0 ? 1 : 0,
      late: dayOffset % 3 === 0 ? 1 : 0,
    });
  }

  return daily;
}

export const ATTENDANCE_RECORDS: AttendanceRecord[] = generateAttendanceRecords();
export const DAILY_ATTENDANCE: DailyAttendance[] = generateDailyAttendance();

