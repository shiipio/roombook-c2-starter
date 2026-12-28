/** RoomBook web pages (Hono). Every page is plain HTML with forms. */
import { Hono, type Context } from "hono";
import { getCookie, setCookie } from "hono/cookie";
import * as booking from "./booking.ts";
import { BookingError } from "./booking.ts";
import * as clock from "./clock.ts";
import * as db from "./db.ts";
import type { Conn, User } from "./db.ts";
import { adminPage } from "./views/admin.ts";
import { bookPage } from "./views/book.ts";
import { findPage } from "./views/find.ts";
import { homePage } from "./views/home.ts";
import type { Page } from "./views/layout.ts";
import { messagePage } from "./views/message.ts";
import { myPage } from "./views/my.ts";

export const app = new Hono();

// ---------- helpers ----------

function currentUser(c: Context, conn: Conn): User | undefined {
  const userId = getCookie(c, "user_id") ?? "";
  return /^\d+$/.test(userId) ? booking.getUser(conn, Number(userId)) : undefined;
}

/** What every page needs for its header. */
function page(conn: Conn, user: User | undefined): Page {
  return { user, users: booking.listUsers(conn) };
}

function go(c: Context, url: string) {
  return c.redirect(url, 303);
}

/** The fields of a sent form, as text. A field that was not sent is undefined. */
async function readForm(c: Context): Promise<Record<string, string | undefined>> {
  const form = await c.req.parseBody();
  return Object.fromEntries(Object.entries(form).filter(([, value]) => typeof value === "string")) as Record<string, string>;
}

// ---------- choose who you are ----------

app.get("/", (c) =>
  db.session((conn) => {
    const user = currentUser(c, conn);
    if (user) return go(c, "/find");
    return c.html(homePage(page(conn, user)));
  }),
);

app.post("/switch-user", async (c) => {
  const form = await readForm(c);
  const userId = form.user_id ?? "";
  if (!/^\d+$/.test(userId)) return go(c, "/");
  setCookie(c, "user_id", userId, { httpOnly: true, sameSite: "Lax", path: "/" });
  return go(c, "/find");
});

// ---------- find a free room ----------

app.get("/find", (c) =>
  db.session((conn) => {
    const user = currentUser(c, conn);
    if (user === undefined) return go(c, "/");
    const day = c.req.query("day") ?? "";
    const start = c.req.query("start") ?? "09:00";
    const end = c.req.query("end") ?? "10:00";
    const people = c.req.query("people") ?? "";
    const minPeople = /^\d+$/.test(people) && Number(people) > 0 ? Number(people) : undefined;
    let rooms, error;
    if (day) {
      try {
        const [d, s, e] = [booking.parseDay(day), booking.parseTime(start), booking.parseTime(end)];
        booking.checkTimes(s, e);
        rooms = booking.freeRooms(conn, d, s, e, minPeople);
      } catch (exc) {
        if (!(exc instanceof BookingError)) throw exc;
        error = exc.message;
      }
    }
    return c.html(findPage({ ...page(conn, user), rooms, error, day: day || clock.today(), start, end, minPeople }));
  }),
);

// ---------- book a room ----------

app.get("/book", (c) =>
  db.session((conn) => {
    const user = currentUser(c, conn);
    if (user === undefined) return go(c, "/");
    const room = booking.getRoom(conn, Number(c.req.query("room_id")));
    if (room === undefined) return go(c, "/find");
    const day = c.req.query("day") ?? "";
    const start = c.req.query("start") ?? "09:00";
    const end = c.req.query("end") ?? "10:00";
    return c.html(bookPage({ ...page(conn, user), room, day, start, end, title: "", error: undefined }));
  }),
);

app.post("/book", async (c) => {
  const form = await readForm(c);
  const roomId = Number(form.room_id);
  const [day, start, end, title] = [form.day ?? "", form.start ?? "", form.end ?? "", form.title ?? ""];
  return db.session((conn) => {
    const user = currentUser(c, conn);
    if (user === undefined) return go(c, "/");
    try {
      booking.createBooking(
        conn, roomId, user.id, title, booking.parseDay(day),
        booking.parseTime(start), booking.parseTime(end), clock.now(),
      );
    } catch (exc) {
      if (!(exc instanceof BookingError)) throw exc;
      const room = booking.getRoom(conn, roomId);
      if (room === undefined) return go(c, "/find");
      return c.html(bookPage({ ...page(conn, user), room, day, start, end, title, error: exc.message }), 400);
    }
    return go(c, "/my?booked=1");
  });
});

// ---------- my bookings ----------

app.get("/my", (c) =>
  db.session((conn) => {
    const user = currentUser(c, conn);
    if (user === undefined) return go(c, "/");
    const bookings = booking.bookingsForUser(conn, user.id, clock.today());
    return c.html(myPage({
      ...page(conn, user), bookings,
      booked: c.req.query("booked") === "1", cancelled: c.req.query("cancelled") === "1",
    }));
  }),
);

app.post("/bookings/:id/cancel", async (c) => {
  const form = await readForm(c);
  const back = form.back ?? "/my?cancelled=1";
  return db.session((conn) => {
    const user = currentUser(c, conn);
    if (user === undefined) return go(c, "/");
    try {
      booking.cancelBooking(conn, Number(c.req.param("id")), user);
    } catch (exc) {
      if (!(exc instanceof BookingError)) throw exc;
      return c.html(messagePage({ ...page(conn, user), message: exc.message }), 403);
    }
    return go(c, back.startsWith("/") ? back : "/my");
  });
});

// ---------- admin: all bookings for a day ----------

app.get("/admin", (c) =>
  db.session((conn) => {
    const user = currentUser(c, conn);
    if (user === undefined) return go(c, "/");
    if (user.role !== "room_admin") {
      return c.html(messagePage({ ...page(conn, user), message: "Only room admins can see the admin page." }), 403);
    }
    let day = clock.today();
    try {
      day = booking.parseDay(c.req.query("day") || day);
    } catch {
      // not a valid date: show today
    }
    return c.html(adminPage({
      ...page(conn, user), day,
      bookings: booking.bookingsForDay(conn, day), rooms: booking.listRooms(conn),
    }));
  }),
);
