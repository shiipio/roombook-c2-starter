/** Demo data: the office's 6 rooms, 8 people and a few bookings. */
import { addDays, isWeekend } from "./clock.ts";

// name, capacity (null = not set yet), equipment, description
export const ROOMS: [string, number | null, string, string][] = [
  ["Merlion", 4, "whiteboard", "Small room by the pantry. Good for 1:1s."],
  ["Orchid", 6, "screen,whiteboard", "Level 3, next to the lifts."],
  ["Banyan", 8, "screen,whiteboard", "Level 3, window side."],
  ["Kampong", 10, "whiteboard", "Level 4. Often used for interviews."],
  ["Raffles", 20, "screen,video,whiteboard", "Boardroom, level 4."],
  ["Sentosa", null, "screen,video", "New room on level 2. Furniture not delivered yet."],
];

// name, job title, role
export const USERS: [string, string, "staff" | "room_admin"][] = [
  ["Mei Ling Goh", "Facilities Manager", "room_admin"],
  ["Ravi Kumar", "Office Coordinator", "room_admin"],
  ["Tan Wee Kiat", "Director, Operations", "staff"],
  ["Siti Rahman", "Executive Assistant to Mr Tan", "staff"],
  ["Priya Nair", "Product Manager", "staff"],
  ["Jason Wong", "Software Engineer", "staff"],
  ["Aisha Hamid", "HR Business Partner", "staff"],
  ["Marcus Lee", "QA Engineer", "staff"],
];

export function nextWorkingDay(today: string): string {
  let day = addDays(today, 1);
  while (isWeekend(day)) day = addDays(day, 1);
  return day;
}

/** room name, booked by, booked for (null = the booker), title, day, start, end. */
export function sampleBookings(today: string): [string, string, string | null, string, string, string, string][] {
  const day = nextWorkingDay(today);
  return [
    ["Raffles", "Siti Rahman", "Tan Wee Kiat", "Quarterly operations review", day, "09:00", "10:30"],
    ["Kampong", "Aisha Hamid", null, "Interviews: graduate intake", day, "09:00", "17:00"],
    ["Banyan", "Jason Wong", null, "Sprint review", day, "10:00", "11:00"],
    ["Orchid", "Priya Nair", null, "Design critique", day, "14:00", "15:00"],
    ["Merlion", "Marcus Lee", null, "1:1 with Priya", day, "16:00", "16:30"],
  ];
}

export function pastWorkingDays(today: string, count: number): string[] {
  const days: string[] = [];
  let day = today;
  while (days.length < count) {
    day = addDays(day, -1);
    if (!isWeekend(day)) days.push(day);
  }
  return days;
}

/**
 * Earlier bookings, so the Admin page has check-in and no-show counts to show.
 *
 * room, booked by, title, day, start, end, checked in at (HH:MM or null), released (true/false)
 */
export function sampleHistory(today: string): [string, string, string, string, string, string, string | null, boolean][] {
  return pastWorkingDays(today, 10).flatMap((day, n) => [
    ["Banyan", "Jason Wong", "Daily stand-up", day, "09:30", "10:00", "09:31", false],
    ["Orchid", "Priya Nair", "Customer call", day, "11:00", "12:00", n % 3 === 0 ? null : "11:02", n % 3 === 0],
    ["Raffles", "Siti Rahman", "Leadership sync", day, "14:00", "15:00", "14:07", false],
    ["Merlion", "Marcus Lee", "Test planning", day, "15:00", "15:30", n % 2 === 0 ? null : "15:04", n % 2 === 0],
  ] as [string, string, string, string, string, string, string | null, boolean][]);
}
