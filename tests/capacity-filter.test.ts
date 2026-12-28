/** E01 search filters: S1.1 people, S1.2 equipment, S1.3 room details, S1.4 no match. */
import assert from "node:assert/strict";
import { test } from "node:test";
import * as booking from "../app/booking.ts";
import { Browser, NOW, database, freshDatabaseForEachTest, logIn, roomId, userId, type Page } from "./helpers.ts";

freshDatabaseForEachTest();

const SEARCH = { day: "2027-01-13", start: "10:00", end: "11:00" };

/** Room names in the results table, in order. */
function listed(page: Page): string[] {
  return [...page.text.matchAll(/<strong>(\w+)<\/strong>/g)].map((m) => m[1]);
}

async function priya(): Promise<Browser> {
  const browser = new Browser();
  await logIn(browser, database(), "Priya Nair");
  return browser;
}

test("the People field is shown", async () => {
  assert.match((await (await priya()).get("/find")).text, /name="people"/);
});

test("rooms that seat exactly that many are included", async () => {
  const page = await (await priya()).get("/find", { ...SEARCH, people: "8" });
  const rooms = listed(page);
  for (const room of ["Banyan", "Kampong", "Raffles"]) assert.ok(rooms.includes(room), room);
  assert.ok(!rooms.includes("Merlion") && !rooms.includes("Orchid"));
  assert.match(page.text, /for 8 people or more/);
});

test("rooms without a capacity stay in the results", async () => {
  const page = await (await priya()).get("/find", { ...SEARCH, people: "8" });
  assert.ok(listed(page).includes("Sentosa"));
  assert.match(page.text, /Not set/);
});

test("the People filter is kept for the next search", async () => {
  const page = await (await priya()).get("/find", { ...SEARCH, people: "8", equipment: "screen" });
  assert.match(page.text, /name="people"[^>]*value="8"/);
  assert.match(page.text, /value="screen"\s*checked/);
});

test("no People filter lists every free room", async () => {
  assert.equal(listed(await (await priya()).get("/find", SEARCH)).length, 6);
});

test("the equipment filter needs every ticked item", async () => {
  const browser = await priya();
  let rooms = listed(await browser.get("/find", { ...SEARCH, people: "8", equipment: "screen" }));
  assert.ok(rooms.includes("Banyan") && rooms.includes("Raffles"));
  assert.ok(!rooms.includes("Kampong"));
  rooms = listed(await browser.get("/find", { ...SEARCH, equipment: ["screen", "video", "whiteboard"] }));
  assert.deepEqual(rooms, ["Raffles"]);
});

test("results show capacity and equipment", async () => {
  const page = await (await priya()).get("/find", SEARCH);
  assert.match(page.text, /8 people/);
  assert.match(page.text, /screen, whiteboard/);
});

test("no room matches suggests the nearest times", async () => {
  const conn = database();
  booking.createBooking(conn, roomId(conn, "Raffles"), userId(conn, "Siti Rahman"), "Board",
    "2027-01-13", "09:00", "10:00", NOW);
  const page = await (await priya()).get("/find", {
    day: "2027-01-13", start: "09:00", end: "10:00", people: "12", equipment: ["video", "whiteboard"],
  });
  assert.match(page.text, /No room matches/);
  assert.match(page.text, /10:00 to 11:00/);
});
