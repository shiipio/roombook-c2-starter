/** R1 and R2: the booking rules on their own. */
import assert from "node:assert/strict";
import { test } from "node:test";
import * as booking from "../app/booking.ts";

test("back-to-back bookings do not overlap", () => {
  assert.equal(booking.overlaps("10:00", "11:00", "11:00", "12:00"), false);
});

test("bookings that share time overlap", () => {
  assert.equal(booking.overlaps("10:00", "11:00", "10:30", "11:30"), true);
});

test("a booking inside another overlaps", () => {
  assert.equal(booking.overlaps("10:00", "12:00", "10:30", "11:00"), true);
});

test("time slots are 15 minutes apart", () => {
  const slots = booking.timeSlots();
  assert.equal(slots[0], "08:00");
  assert.equal(slots[1], "08:15");
  assert.equal(slots.at(-1), "21:00");
});

test("the end must be after the start", () => {
  assert.throws(() => booking.checkTimes("11:00", "10:00"), { message: /after the start/ });
});

test("times must be in 15-minute steps", () => {
  assert.throws(() => booking.checkTimes("10:10", "11:00"), { message: /15-minute/ });
});

test("cannot book before opening", () => {
  assert.throws(() => booking.checkTimes("07:30", "08:30"), { message: /between/ });
});

test("cannot book in the past", () => {
  assert.throws(() => booking.checkNotPast("2027-01-11", "08:00", "2027-01-11T08:30"), { message: /already passed/ });
});
