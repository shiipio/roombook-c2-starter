import { html } from "hono/html";
import { layout, type Page } from "./layout.ts";

export function messagePage(page: Page & { message: string }) {
  return layout(page, "Sorry", html`
<p class="error">${page.message}</p>
<p><a href="/find">Back to RoomBook</a></p>`);
}
