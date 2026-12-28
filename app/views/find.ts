import { html } from "hono/html";
import { EQUIPMENT, equipmentOf, timeSlots, type Alternative } from "../booking.ts";
import { niceDay } from "../clock.ts";
import type { Room } from "../db.ts";
import { layout, timeOptions, type Page } from "./layout.ts";

export interface FindPage extends Page {
  rooms: Room[] | undefined; // undefined = no search yet
  alternatives: Alternative[];
  error: string | undefined;
  day: string;
  start: string;
  end: string;
  minPeople: number | undefined;
  wanted: string[];
}

function capitalize(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

export function findPage(page: FindPage) {
  const { rooms, alternatives, error, day, start, end, minPeople, wanted } = page;

  /** One result row; the time is shown only when it differs from the search. */
  const roomRow = (room: Room, rowStart: string, rowEnd: string) => html`
  <tr>
    <td><strong>${room.name}</strong><br><span class="muted">${room.description}</span></td>
    <td>${room.capacity ? html`${room.capacity} people` : html`<span class="muted">Not set</span>`}</td>
    <td>${equipmentOf(room).join(", ")}</td>
    <td>${rowStart !== start || rowEnd !== end ? `${rowStart} to ${rowEnd}` : ""}</td>
    <td>
      <form method="get" action="/book">
        <input type="hidden" name="room_id" value="${room.id}">
        <input type="hidden" name="day" value="${day}">
        <input type="hidden" name="start" value="${rowStart}">
        <input type="hidden" name="end" value="${rowEnd}">
        <button type="submit">Book</button>
      </form>
    </td>
  </tr>`;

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
    <label>People <input type="number" name="people" min="1" max="50" size="3"
                         value="${minPeople ?? ""}"></label>
    ${EQUIPMENT.map((item) => html`
    <label><input type="checkbox" name="equipment" value="${item}"${wanted.includes(item) ? " checked" : ""}> ${capitalize(item)}</label>`)}
    <button type="submit">Search</button>
  </form>
</div>

${error ? html`<p class="error">${error}</p>` : ""}

${rooms === undefined ? "" : html`
  <h2>Free on ${niceDay(day)}, ${start} to ${end}${minPeople ? `, for ${minPeople} people or more` : ""}${wanted.length ? `, with ${wanted.join(" and ")}` : ""}</h2>
  ${rooms.length ? html`
    <table>
      <tr><th>Room</th><th>Capacity</th><th>Equipment</th><th></th><th></th></tr>
      ${rooms.map((room) => roomRow(room, start, end))}
    </table>` : html`
    <div class="card">
      <p><strong>No room matches.</strong></p>
      ${alternatives.length ? html`
        <p>Nearest alternatives on the same day:</p>
        <table>
          <tr><th>Room</th><th>Capacity</th><th>Equipment</th><th>Time</th><th></th></tr>
          ${alternatives.map((alt) => roomRow(alt.room, alt.start, alt.end))}
        </table>` : html`
        <p>There are no alternatives that day. Try fewer people or less equipment.</p>`}
    </div>`}`}`);
}
