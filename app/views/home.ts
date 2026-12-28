import { html } from "hono/html";
import { layout, type Page } from "./layout.ts";

export function homePage(page: Page) {
  return layout(page, "Welcome", html`
<h1>Welcome to RoomBook</h1>
<p>Book one of the office's meeting rooms. There are no passwords: choose who you are.</p>
<div class="card">
  <form method="post" action="/switch-user">
    <label for="user_id">Who are you?</label>
    <select id="user_id" name="user_id">
      ${page.users.map((u) => html`<option value="${u.id}">${u.name} (${u.job_title})</option>`)}
    </select>
    <button type="submit">Continue</button>
  </form>
</div>`);
}
