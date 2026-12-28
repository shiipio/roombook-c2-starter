/** Shared test setup: a fresh database per test, a fixed "now", and a browser for the pages. */
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach } from "node:test";
import * as clock from "../app/clock.ts";
import * as db from "../app/db.ts";
import type { Conn, User } from "../app/db.ts";
import { app } from "../app/pages.ts";

// Monday 11 January 2027, 08:30. The demo bookings are on the next working day.
export const NOW = "2027-01-11T08:30";

let folder = "";
let open: Conn | undefined;

/** Call once at the top of a test file: every test gets a new temporary database, and "now" is NOW. */
export function freshDatabaseForEachTest(): void {
  beforeEach(() => {
    folder = mkdtempSync(join(tmpdir(), "roombook-test-"));
    process.env.ROOMBOOK_DB = join(folder, "test.db");
    clock.setNow(NOW);
  });
  afterEach(() => {
    open?.close();
    open = undefined;
    rmSync(folder, { recursive: true, force: true });
  });
}

/** Move "now" during a test: setNow("2027-01-13T10:05"). The next test starts at NOW again. */
export function setNow(when: string): void {
  clock.setNow(when);
}

/** The test's database, opened once per test and closed after it. */
export function database(): Conn {
  open ??= db.connect();
  return open;
}

export function userId(conn: Conn, name: string): number {
  return (conn.prepare("SELECT id FROM users WHERE name = ?").get(name) as { id: number }).id;
}

export function roomId(conn: Conn, name: string): number {
  return (conn.prepare("SELECT id FROM rooms WHERE name = ?").get(name) as { id: number }).id;
}

export function user(conn: Conn, name: string): User {
  return conn.prepare("SELECT * FROM users WHERE name = ?").get(name) as unknown as User;
}

type Params = Record<string, string | number | string[]>;

/** A page as the browser got it, after following any redirect. */
export interface Page {
  status: number;
  text: string;
}

/** Uses the pages the way a browser would: keeps the cookie and follows redirects. */
export class Browser {
  cookie = "";

  get(path: string, params: Params = {}): Promise<Page> {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      for (const one of Array.isArray(value) ? value : [value]) query.append(key, String(one));
    }
    return this.send(query.size ? `${path}?${query}` : path);
  }

  post(path: string, form: Params = {}): Promise<Page> {
    const body = new URLSearchParams();
    for (const [key, value] of Object.entries(form)) body.append(key, String(value));
    return this.send(path, { method: "POST", body, headers: { "content-type": "application/x-www-form-urlencoded" } });
  }

  private async send(path: string, init: RequestInit = {}): Promise<Page> {
    const headers = new Headers(init.headers);
    if (this.cookie) headers.set("cookie", this.cookie);
    const response = await app.request(path, { ...init, headers });
    const setCookie = response.headers.get("set-cookie");
    if (setCookie) this.cookie = setCookie.split(";")[0];
    const location = response.headers.get("location");
    if (response.status >= 300 && response.status < 400 && location) return this.send(location);
    return { status: response.status, text: await response.text() };
  }
}

export async function logIn(browser: Browser, conn: Conn, name: string): Promise<void> {
  await browser.post("/switch-user", { user_id: userId(conn, name) });
}
