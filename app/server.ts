/** Start RoomBook: `npm start`. */
import { createServer } from "node:net";
import { serve } from "@hono/node-server";
import { app } from "./pages.ts";

/** True if nothing else is using this port. */
function isFree(host: string, port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const probe = createServer();
    probe.once("error", () => resolve(false));
    probe.listen(port, host, () => probe.close(() => resolve(true)));
  });
}

/** The first port from `first` upwards that nothing else is using. */
async function freePort(host: string, first: number): Promise<number> {
  for (let port = first; port < first + 20; port++) {
    if (await isFree(host, port)) return port;
  }
  console.error(`Ports ${first} to ${first + 19} are all in use. Close another app and try again.`);
  process.exit(1);
}

const host = process.env.HOST || "127.0.0.1";
const port = await freePort(host, Number(process.env.PORT || 8000));
serve({ fetch: app.fetch, hostname: host, port }, () => {
  console.log(`\n  RoomBook is running. Open this link in your browser:  http://${host}:${port}\n` +
    "  To stop it, click in this window and press Ctrl+C.\n");
});
