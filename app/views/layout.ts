/**
 * The page around every view: header with the menu and the "You are" switch.
 *
 * Views are HTML written in html`...`. Anything put in with ${...} is escaped,
 * so a meeting title like "<b>" shows as text. Every page is plain HTML with forms.
 */
import { html } from "hono/html";
import type { User } from "../db.ts";

export type Html = ReturnType<typeof html>;

/** What every page needs for its header: who you are, and everyone you can switch to. */
export interface Page {
  user: User | undefined;
  users: User[];
}

export function layout(page: Page, title: string, content: Html): Html {
  const { user, users } = page;
  return html`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} · RoomBook</title>
  <style>
    body { font-family: system-ui, sans-serif; margin: 0; color: #1d2433; background: #f6f7f9; }
    header { background: #1f3a5f; color: #fff; padding: .6rem 1rem; display: flex; flex-wrap: wrap;
             gap: 1rem; align-items: center; justify-content: space-between; }
    header a { color: #fff; margin-right: 1rem; }
    header .brand { font-weight: 700; font-size: 1.1rem; margin-right: 1.5rem; text-decoration: none; }
    main { max-width: 56rem; margin: 1.5rem auto; padding: 0 1rem; }
    .card { background: #fff; border: 1px solid #d9dde3; border-radius: 6px; padding: 1rem 1.25rem;
            margin-bottom: 1rem; }
    table { border-collapse: collapse; width: 100%; background: #fff; }
    th, td { text-align: left; padding: .45rem .6rem; border-bottom: 1px solid #e3e6ea; vertical-align: top; }
    label { display: inline-block; margin: 0 1rem .5rem 0; }
    input, select, button { font: inherit; padding: .25rem .4rem; }
    button { cursor: pointer; }
    .error { background: #fdecea; border: 1px solid #f5c2bd; color: #8a1c12; padding: .6rem .8rem; border-radius: 4px; }
    .ok { background: #e8f5e9; border: 1px solid #b9dfbd; color: #1b5e20; padding: .6rem .8rem; border-radius: 4px; }
    .muted { color: #5b6473; }
  </style>
</head>
<body>
<header>
  <nav>
    <a class="brand" href="/">RoomBook</a>
    ${user
      ? html`<a href="/find">Find a room</a>
    <a href="/my">My bookings</a>
    ${user.role === "room_admin" ? html`<a href="/admin">Admin</a>` : ""}`
      : ""}
  </nav>
  <form method="post" action="/switch-user">
    <label for="who">You are</label>
    <select id="who" name="user_id">
      ${users.map((u) => html`<option value="${u.id}"${user && u.id === user.id ? " selected" : ""}>${u.name}</option>`)}
    </select>
    <button type="submit">Switch</button>
  </form>
</header>
<main>
${content}
</main>
</body>
</html>`;
}

/** <option>s for a list of times, with one selected. */
export function timeOptions(slots: string[], selected: string): Html[] {
  return slots.map((t) => html`<option${t === selected ? " selected" : ""}>${t}</option>`);
}
