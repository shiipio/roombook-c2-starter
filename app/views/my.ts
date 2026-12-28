import { html } from "hono/html";
import { niceDay } from "../clock.ts";
import type { BookingRow } from "../db.ts";
import { layout, type Page } from "./layout.ts";

export interface MyPage extends Page {
  bookings: BookingRow[];
  booked: boolean;
  cancelled: boolean;
}

export function myPage(page: MyPage) {
  const { bookings, booked, cancelled } = page;
  return layout(page, "My bookings", html`
<h1>My bookings</h1>
${booked ? html`<p class="ok">Your room is booked.</p>` : ""}
${cancelled ? html`<p class="ok">The booking is cancelled.</p>` : ""}

${bookings.length ? html`
  <table>
    <tr><th>When</th><th>Room</th><th>Meeting</th><th></th></tr>
    ${bookings.map((b) => html`
      <tr>
        <td>${niceDay(b.day)}<br>${b.start_time} to ${b.end_time}</td>
        <td>${b.room_name}</td>
        <td>${b.title}</td>
        <td>
          <form method="post" action="/bookings/${b.id}/cancel">
            <button type="submit">Cancel</button>
          </form>
        </td>
      </tr>`)}
  </table>` : html`
  <p>You have no upcoming bookings. <a href="/find">Find a room</a>.</p>`}`);
}
