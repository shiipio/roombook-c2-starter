import { html } from "hono/html";
import { timeSlots } from "../booking.ts";
import { niceDay } from "../clock.ts";
import type { Room } from "../db.ts";
import { layout, timeOptions, type Page } from "./layout.ts";

export interface FindPage extends Page {
  rooms: Room[] | undefined; // undefined = no search yet
  error: string | undefined;
  day: string;
  start: string;
  end: string;
  minPeople: number | undefined;
}

export function findPage(page: FindPage) {
  const { rooms, error, day, start, end, minPeople } = page;
  return layout(page, "Find a room", html`
<h1>Find a free room</h1>
<div class="card">
  <form method="get" action="/find">
    <label>Date <input type="date" name="day" value="${day}" required></label>
    <label>From
      <select name="start">${timeOptions(timeSlots(), start)}</select>
    </label>
    <label>To
      <select name="end">${timeOptions(timeSlots(), end)}</select>
    </label>
    <label>People <input type="number" name="people" min="1" max="50" size="3"></label>
    <button type="submit">Search</button>
  </form>
</div>

${error ? html`<p class="error">${error}</p>` : ""}

${rooms === undefined ? "" : html`
  <h2>Free on ${niceDay(day)}, ${start} to ${end}${minPeople ? `, for ${minPeople} people or more` : ""}</h2>
  ${rooms.length ? html`
    <table>
      <tr><th>Room</th><th>Capacity</th><th></th></tr>
      ${rooms.map((room) => html`
        <tr>
          <td><strong>${room.name}</strong><br><span class="muted">${room.description}</span></td>
          <td>${room.capacity ? html`${room.capacity} people` : html`<span class="muted">Not set</span>`}</td>
          <td>
            <form method="get" action="/book">
              <input type="hidden" name="room_id" value="${room.id}">
              <input type="hidden" name="day" value="${day}">
              <input type="hidden" name="start" value="${start}">
              <input type="hidden" name="end" value="${end}">
              <button type="submit">Book</button>
            </form>
          </td>
        </tr>`)}
    </table>` : html`
    <p>No rooms are free at that time.</p>`}`}`);
}
