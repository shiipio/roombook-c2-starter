import { html } from "hono/html";
import { status, type Counts } from "../checkin.ts";
import { niceDay } from "../clock.ts";
import type { BookingRow, Room } from "../db.ts";
import { layout, type Page } from "./layout.ts";

export interface AdminPage extends Page {
  day: string;
  bookings: BookingRow[];
  rooms: Room[];
  counts: Map<number, Counts>;
}

export function adminPage(page: AdminPage) {
  const { day, bookings, rooms, counts } = page;
  return layout(page, "Admin", html`
<h1>All bookings for a day</h1>
<div class="card">
  <form method="get" action="/admin">
    <label>Date <input type="date" name="day" value="${day}" required></label>
    <button type="submit">Show</button>
  </form>
</div>

<h2>${niceDay(day)}</h2>
${bookings.length ? html`
  <table>
    <tr><th>Room</th><th>Time</th><th>Meeting</th><th>Booked by</th><th>Status</th><th></th></tr>
    ${bookings.map((b) => html`
      <tr>
        <td>${b.room_name}</td>
        <td>${b.start_time} to ${b.end_time}</td>
        <td>${b.title}</td>
        <td>${b.user_name}${b.host_name ? html`<br><span class="muted">for ${b.host_name}</span>` : ""}</td>
        <td>${status(b).charAt(0).toUpperCase() + status(b).slice(1)}</td>
        <td>
          ${status(b) === "booked" || status(b) === "checked in" ? html`
          <form method="post" action="/bookings/${b.id}/cancel">
            <input type="hidden" name="back" value="/admin?day=${day}">
            <button type="submit">Cancel</button>
          </form>` : ""}
        </td>
      </tr>`)}
  </table>` : html`
  <p>No bookings on this day.</p>`}

<h2>Rooms</h2>
<table>
  <tr><th>Room</th><th>Capacity</th><th>Equipment</th><th>No-shows (28 days)</th><th>Checked in (28 days)</th><th>Notes</th></tr>
  ${rooms.map((r) => html`
    <tr>
      <td>${r.name}</td>
      <td>${r.capacity ? r.capacity : html`<span class="muted">Not set</span>`}</td>
      <td>${r.equipment.replaceAll(",", ", ")}</td>
      <td>${counts.get(r.id)?.no_shows ?? 0}</td>
      <td>${counts.get(r.id)?.checked_in ?? 0}</td>
      <td class="muted">${r.description}</td>
    </tr>`)}
</table>`);
}
