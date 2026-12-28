/** S1.1 Filter rooms by minimum capacity. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { Browser, database, freshDatabaseForEachTest, logIn } from "./helpers.ts";

freshDatabaseForEachTest();

const SEARCH = { day: "2027-01-13", start: "10:00", end: "11:00" };

async function priya(): Promise<Browser> {
  const browser = new Browser();
  await logIn(browser, database(), "Priya Nair");
  return browser;
}

test("the People field is shown", async () => {
  const page = await (await priya()).get("/find");
  assert.match(page.text, /name="people"/);
});

test("the filter hides rooms that are too small", async () => {
  const page = await (await priya()).get("/find", { ...SEARCH, people: "5" });
  assert.doesNotMatch(page.text, /Merlion/);
  assert.match(page.text, /Raffles/);
  assert.match(page.text, /for 5 people or more/);
});

test("a large group only sees big rooms", async () => {
  const page = await (await priya()).get("/find", { ...SEARCH, people: "12" });
  assert.match(page.text, /Raffles/);
  assert.doesNotMatch(page.text, /Banyan/);
});

test("no People filter lists every free room", async () => {
  const page = await (await priya()).get("/find", SEARCH);
  for (const room of ["Merlion", "Orchid", "Banyan", "Kampong", "Raffles", "Sentosa"]) {
    assert.match(page.text, new RegExp(room));
  }
});
