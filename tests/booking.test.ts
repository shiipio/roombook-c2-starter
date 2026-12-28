/** Booking and cancelling, against a real (temporary) database. */
import assert from "node:assert/strict";
import { test } from "node:test";
import * as booking from "../app/booking.ts";
import { NOW, database, freshDatabaseForEachTest, roomId, user, userId } from "./helpers.ts";

freshDatabaseForEachTest();

const DAY = "2027-01-13"; // Wednesday, no demo bookings

function book(room: string, who: string, start: string, end: string, title = "Team meeting", day = DAY): number {
  const conn = database();
  return booking.createBooking(conn, roomId(conn, room), userId(conn, who), title, day, start, end, NOW);
}

test("the demo data has six rooms and eight people", () => {
  assert.equal(booking.listRooms(database()).length, 6);
  assert.equal(booking.listUsers(database()).length, 8);
});

test("an overlapping booking in the same room is rejected", () => {
  book("Banyan", "Priya Nair", "10:00", "11:00");
  assert.throws(() => book("Banyan", "Jason Wong", "10:30", "11:30"), { name: "BookingError", message: /already booked/ });
});

test("back-to-back bookings are allowed", () => {
  book("Banyan", "Priya Nair", "10:00", "11:00");
  assert.ok(book("Banyan", "Jason Wong", "11:00", "12:00"));
});

test("the same time in another room is allowed", () => {
  book("Banyan", "Priya Nair", "10:00", "11:00");
  assert.ok(book("Orchid", "Jason Wong", "10:00", "11:00"));
});

test("a title is required", () => {
  assert.throws(() => book("Banyan", "Priya Nair", "10:00", "11:00", "  "), { message: /title/ });
});

test("a booked room is not free", () => {
  book("Banyan", "Priya Nair", "10:00", "11:00");
  const free = booking.freeRooms(database(), DAY, "10:30", "11:00").map((r) => r.name);
  assert.ok(!free.includes("Banyan"));
  assert.equal(free.length, 5);
});

test("a cancelled booking frees the room", () => {
  const bookingId = book("Banyan", "Priya Nair", "10:00", "11:00");
  booking.cancelBooking(database(), bookingId, user(database(), "Priya Nair"));
  assert.ok(book("Banyan", "Jason Wong", "10:00", "11:00"));
});

test("staff cannot cancel someone else's booking", () => {
  const bookingId = book("Banyan", "Priya Nair", "10:00", "11:00");
  assert.throws(() => booking.cancelBooking(database(), bookingId, user(database(), "Jason Wong")), { message: /your own/ });
});

test("a room admin can cancel any booking", () => {
  const bookingId = book("Banyan", "Priya Nair", "10:00", "11:00");
  booking.cancelBooking(database(), bookingId, user(database(), "Mei Ling Goh"));
  assert.deepEqual(booking.bookingsForDay(database(), DAY), []);
});
