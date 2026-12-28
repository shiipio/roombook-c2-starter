import { html } from "hono/html";
import { timeSlots } from "../booking.ts";
import type { Room } from "../db.ts";
import { layout, timeOptions, type Page } from "./layout.ts";

export interface BookPage extends Page {
  room: Room;
  day: string;
  start: string;
  end: string;
  title: string;
  hostId: number | null;
  error: string | undefined;
}

export function bookPage(page: BookPage) {
  const { room, day, start, end, title, hostId, error, user, users } = page;
  return layout(page, `Book ${room.name}`, html`
<h1>Book ${room.name}</h1>
<p class="muted">${room.capacity ? `Seats ${room.capacity} people.` : "Capacity not set."} ${room.description}</p>

${error ? html`<p class="error">${error}</p>` : ""}

<div class="card">
  <form method="post" action="/book">
    <input type="hidden" name="room_id" value="${room.id}">
    <p><label>Meeting title <input type="text" name="title" value="${title}" size="40" maxlength="80" required></label></p>
    <p>
      <label>Date <input type="date" name="day" value="${day}" required></label>
      <label>From
        <select name="start">${timeOptions(timeSlots(), start)}</select>
      </label>
      <label>To
        <select name="end">${timeOptions(timeSlots(), end)}</select>
      </label>
    </p>
    <p>
      <label>Booked for
        <select name="host_id">
          <option value="">Me (${user?.name})</option>
          ${users.filter((u) => u.id !== user?.id).map((u) => html`
          <option value="${u.id}"${hostId === u.id ? " selected" : ""}>${u.name}</option>`)}
        </select>
      </label>
    </p>
    <p class="muted">Booked by ${user?.name}. The person it is for can also check in.</p>
    <button type="submit">Book this room</button>
    <a href="/find?day=${day}&start=${start}&end=${end}">Back to search</a>
  </form>
</div>`);
}
