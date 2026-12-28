/** E02: check-in (S2.1), release (S2.2), released time is free (S2.3), counts (S2.4). */
import assert from "node:assert/strict";
import { test } from "node:test";
import * as booking from "../app/booking.ts";
import * as checkin from "../app/checkin.ts";
import type { Booking } from "../app/db.ts";
import { Browser, NOW, database, freshDatabaseForEachTest, logIn, roomId, setNow, user, userId } from "./helpers.ts";

freshDatabaseForEachTest();

const DAY = "2027-01-13"; // Wednesday

function book(room: string, who: string, start: string, end: string, host?: string): number {
  const conn = database();
  return booking.createBooking(conn, roomId(conn, room), userId(conn, who), "Team meeting",
    DAY, start, end, NOW, host ? userId(conn, host) : null);
}

function state(bookingId: number): checkin.Status {
  return checkin.status(database().prepare("SELECT * FROM bookings WHERE id = ?").get(bookingId) as unknown as Booking);
}

async function as(name: string): Promise<Browser> {
  const browser = new Browser();
  await logIn(browser, database(), name);
  return browser;
}

test("the Check in button shows from 5 minutes before to 10 minutes after the start", async () => {
  book("Banyan", "Priya Nair", "10:00", "11:00");
  const browser = await as("Priya Nair");
  for (const [moment, shown] of [["09:54", false], ["09:55", true], ["10:10", true], ["10:11", false]] as const) {
    setNow(`${DAY}T${moment}`);
    assert.equal((await browser.get("/my")).text.includes("Check in</button>"), shown, moment);
  }
});

test("the booker checks in", async () => {
  const bookingId = book("Banyan", "Priya Nair", "10:00", "11:00");
  const browser = await as("Priya Nair");
  setNow(`${DAY}T10:02`);
  const page = await browser.post(`/bookings/${bookingId}/check-in`);
  assert.match(page.text, /Checked in/);
  setNow(`${DAY}T10:30`);
  await browser.get("/my");
  assert.equal(state(bookingId), "checked in");
});

test("a booking nobody checks in is released after 10 minutes", async () => {
  const bookingId = book("Banyan", "Priya Nair", "10:00", "11:00");
  const browser = await as("Priya Nair");
  setNow(`${DAY}T10:10`);
  await browser.get("/my");
  assert.equal(state(bookingId), "booked");
  setNow(`${DAY}T10:11`);
  const page = await browser.get("/my");
  assert.equal(state(bookingId), "released");
  assert.match(page.text, /Released/);
});

test("released time is free and bookable", async () => {
  book("Banyan", "Priya Nair", "10:00", "11:00");
  const browser = await as("Jason Wong");
  setNow(`${DAY}T10:11`);
  const page = await browser.get("/find", { day: DAY, start: "10:15", end: "11:00" });
  assert.match(page.text, /<strong>Banyan<\/strong>/);
  assert.ok(book("Banyan", "Jason Wong", "10:15", "11:00"));
});

test("bookings of 4 hours or more are never released", async () => {
  const bookingId = book("Kampong", "Aisha Hamid", "09:00", "13:00");
  setNow(`${DAY}T12:00`);
  await new Browser().get("/");
  assert.equal(state(bookingId), "booked");
});

test("the first meeting of the day can check in until 08:15", async () => {
  const bookingId = book("Banyan", "Priya Nair", "08:00", "09:00");
  const browser = await as("Priya Nair");
  setNow(`${DAY}T08:12`);
  assert.match((await browser.get("/my")).text, /Check in<\/button>/);
  setNow(`${DAY}T08:16`);
  await browser.get("/my");
  assert.equal(state(bookingId), "released");
});

test("the host sees the booking and can check in", async () => {
  const bookingId = book("Raffles", "Siti Rahman", "09:00", "10:30", "Tan Wee Kiat");
  const browser = await as("Tan Wee Kiat");
  setNow(`${DAY}T09:03`);
  assert.match((await browser.get("/my")).text, /Booked by Siti Rahman/);
  await browser.post(`/bookings/${bookingId}/check-in`);
  assert.equal(state(bookingId), "checked in");
});

test("someone else cannot check in", async () => {
  const bookingId = book("Banyan", "Priya Nair", "10:00", "11:00");
  const browser = await as("Jason Wong");
  setNow(`${DAY}T10:00`);
  assert.equal((await browser.post(`/bookings/${bookingId}/check-in`)).status, 400);
  assert.equal(state(bookingId), "booked");
});

test("a cancelled booking is never released", async () => {
  const bookingId = book("Banyan", "Priya Nair", "10:00", "11:00");
  booking.cancelBooking(database(), bookingId, user(database(), "Priya Nair"));
  setNow(`${DAY}T11:00`);
  await new Browser().get("/");
  assert.equal(state(bookingId), "cancelled");
});

test("room admins see no-shows and check-ins per room", async () => {
  const released = book("Sentosa", "Priya Nair", "10:00", "11:00");
  const used = book("Sentosa", "Jason Wong", "14:00", "15:00");
  setNow(`${DAY}T14:01`);
  await new Browser().get("/");
  const jason = await as("Jason Wong");
  await jason.post(`/bookings/${used}/check-in`);
  assert.equal(state(released), "released");
  assert.deepEqual(checkin.roomCounts(database(), DAY).get(roomId(database(), "Sentosa")), { no_shows: 1, checked_in: 1 });
  const meiLing = await as("Mei Ling Goh");
  assert.match((await meiLing.get("/admin")).text, /No-shows \(28 days\)/);
});
