import { html } from "hono/html";
import { canCheckIn, status, window } from "../checkin.ts";
import { niceDay } from "../clock.ts";
import type { BookingRow } from "../db.ts";
import { layout, type Page } from "./layout.ts";

export interface MyPage extends Page {
  bookings: BookingRow[];
  now: string;
  booked: boolean;
  cancelled: boolean;
  checkedIn: boolean;
}

export function myPage(page: MyPage) {
  const { bookings, now, booked, cancelled, checkedIn, user } = page;

  /** The Status column: booked, checked in, or released. */
  const statusCell = (b: BookingRow) => {
    const st = status(b);
    if (st === "released") {
      return html`Released<br><span class="muted">at ${b.released_at?.slice(11)}, nobody checked in</span>`;
    }
    if (st === "checked in") return html`<strong>Checked in</strong>`;
    const [opens] = window(b);
    return html`Booked${now < opens ? html`<br><span class="muted">Check in from ${opens.slice(11)}</span>` : ""}`;
  };

  return layout(page, "My bookings", html`
<h1>My bookings</h1>
${booked ? html`<p class="ok">Your room is booked.</p>` : ""}
${cancelled ? html`<p class="ok">The booking is cancelled.</p>` : ""}
${checkedIn ? html`<p class="ok">You're checked in. The room is yours.</p>` : ""}

${bookings.length ? html`
  <table>
    <tr><th>When</th><th>Room</th><th>Meeting</th><th>Status</th><th></th></tr>
    ${bookings.map((b) => html`
      <tr${status(b) === "released" ? html` class="muted"` : ""}>
        <td>${niceDay(b.day)}<br>${b.start_time} to ${b.end_time}</td>
        <td>${b.room_name}</td>
        <td>${b.title}
          ${b.host_id && b.host_id !== user?.id ? html`<br><span class="muted">For ${b.host_name}</span>` : ""}
          ${b.user_id !== user?.id ? html`<br><span class="muted">Booked by ${b.user_name}</span>` : ""}
        </td>
        <td>${statusCell(b)}</td>
        <td>
          ${canCheckIn(b, now) ? html`
          <form method="post" action="/bookings/${b.id}/check-in"><button type="submit">Check in</button></form>` : ""}
          ${status(b) === "booked" && b.user_id === user?.id ? html`
          <form method="post" action="/bookings/${b.id}/cancel"><button type="submit">Cancel</button></form>` : ""}
        </td>
      </tr>`)}
  </table>` : html`
  <p>You have no upcoming bookings. <a href="/find">Find a room</a>.</p>`}`);
}
