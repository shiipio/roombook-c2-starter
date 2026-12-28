/** The pages, used the way a person would use them. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { Browser, database, freshDatabaseForEachTest, logIn, roomId } from "./helpers.ts";

freshDatabaseForEachTest();

test("the home page asks who you are", async () => {
  const page = await new Browser().get("/");
  assert.equal(page.status, 200);
  assert.match(page.text, /Who are you\?/);
});

test("after choosing a user you see Find a room", async () => {
  const browser = new Browser();
  await logIn(browser, database(), "Priya Nair");
  const page = await browser.get("/");
  assert.match(page.text, /Find a free room/);
});

test("search lists free rooms with their capacity", async () => {
  const browser = new Browser();
  await logIn(browser, database(), "Priya Nair");
  const page = await browser.get("/find", { day: "2027-01-13", start: "10:00", end: "11:00" });
  assert.match(page.text, /Banyan/);
  assert.match(page.text, /8 people/);
  assert.match(page.text, /Not set/); // Sentosa has no capacity yet
});

test("a booking made with the form appears in My bookings", async () => {
  const browser = new Browser();
  await logIn(browser, database(), "Priya Nair");
  const page = await browser.post("/book", {
    room_id: roomId(database(), "Banyan"), day: "2027-01-13", start: "10:00", end: "11:00", title: "Roadmap review",
  });
  assert.match(page.text, /Your room is booked/);
  assert.match(page.text, /Roadmap review/);
});

test("a booking problem is shown on the form", async () => {
  const browser = new Browser();
  await logIn(browser, database(), "Priya Nair");
  const page = await browser.post("/book", {
    room_id: roomId(database(), "Banyan"), day: "2027-01-13", start: "11:00", end: "10:00", title: "Oops",
  });
  assert.equal(page.status, 400);
  assert.match(page.text, /end time must be after the start time/);
});

test("My bookings shows only my bookings", async () => {
  const browser = new Browser();
  await logIn(browser, database(), "Jason Wong");
  const page = await browser.get("/my");
  assert.match(page.text, /Sprint review/);
  assert.doesNotMatch(page.text, /Design critique/);
});

test("the Admin page is only for room admins", async () => {
  const browser = new Browser();
  await logIn(browser, database(), "Jason Wong");
  assert.equal((await browser.get("/admin")).status, 403);
  await logIn(browser, database(), "Mei Ling Goh");
  const page = await browser.get("/admin", { day: "2027-01-12" });
  assert.equal(page.status, 200);
  assert.match(page.text, /Interviews: graduate intake/);
});
