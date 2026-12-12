import { log } from "node:console";
import { getNextHoliday, getWorkingDays, listSupportedYears } from "indonesia-holidays";

// Use Jakarta's civil date, even when the machine runs in another time zone.
const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Jakarta" }).format(new Date());
const [year, month] = today.split("-").map(Number);

if (!listSupportedYears().includes(year)) {
  log(`No holiday data for ${year}.`);
} else {
  // Day zero of the following month is the last day of this month.
  const end = new Date(Date.UTC(year, month, 0)).toISOString().slice(0, 10);
  const next = getNextHoliday(today);
  log("Next national holiday:", next ? `${next.date} ${next.name}` : "none in published data");
  log("Working days left (including today):", getWorkingDays(today, end));
}
