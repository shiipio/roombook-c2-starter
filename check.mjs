// RoomBook setup check.
//
// Run it from the roombook folder:   npm run check
//
// Every line should say PASS. If a line says FAIL, read the hint under it,
// or send a screenshot of the whole window to the course team.
//
// This one file is plain JavaScript, not TypeScript, so that it still runs, and
// tells you what to do, on a laptop whose Node.js is too old to run RoomBook.
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { delimiter, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const BMAD_VERSION = "7.3.0";
const NODE_MIN = [22, 18];
const WINDOWS = process.platform === "win32";
const results = [];
let warnings = 0;

function report(ok, name, detail = "", hint = "") {
  results.push(ok);
  console.log((ok ? "PASS  " : "FAIL  ") + name + (detail ? ": " + detail : ""));
  if (!ok && hint) console.log("      What to do: " + hint);
}

/** A problem you should fix before the course, but not one that stops RoomBook working. */
function warn(name, detail, hint) {
  warnings++;
  console.log("WARN  " + name + ": " + detail);
  console.log("      What to do: " + hint);
}

/** Full path of a program on the PATH, or null. Finds .exe and .cmd files on Windows too. */
function tool(name) {
  const endings = WINDOWS ? (process.env.PATHEXT || ".EXE;.CMD;.BAT").split(";") : [""];
  for (const folder of (process.env.PATH || "").split(delimiter)) {
    for (const ending of endings) {
      const file = join(folder, name + ending.toLowerCase());
      if (folder && existsSync(file)) return file;
    }
  }
  return null;
}

/** Run a program; return { code, out }. Never throws. */
function run(program, args, timeout = 300_000) {
  const shell = WINDOWS && /\.(cmd|bat)$/i.test(program);
  const command = shell ? `"${program}"` : program;
  const done = spawnSync(command, args, { cwd: HERE, encoding: "utf8", timeout, shell });
  const out = ((done.stdout || "") + (done.stderr || "") + (done.error ? String(done.error) : "")).trim();
  return { code: done.status ?? 1, out };
}

function checkNode() {
  const [major, minor] = process.versions.node.split(".").map(Number);
  const ok = major > NODE_MIN[0] || (major === NODE_MIN[0] && minor >= NODE_MIN[1]);
  report(ok, `Node.js ${NODE_MIN.join(".")} or newer`, "you have " + process.version,
    "install the Node.js LTS version from nodejs.org, then open a new terminal and run this check again.");
  return ok;
}

/** True if every package in package.json is installed at the exact version it asks for. */
function packagesInstalled() {
  const wanted = JSON.parse(readFileSync(join(HERE, "package.json"), "utf8"));
  const all = { ...wanted.dependencies, ...wanted.devDependencies };
  return Object.entries(all).every(([name, version]) => {
    const file = join(HERE, "node_modules", name, "package.json");
    return existsSync(file) && JSON.parse(readFileSync(file, "utf8")).version === version;
  });
}

function checkPackages() {
  if (!packagesInstalled()) {
    console.log("      Installing RoomBook's packages (the first time can take a minute)...");
    // npm_execpath is set when this runs as `npm run check`; otherwise use npm from the PATH.
    const npmCli = process.env.npm_execpath;
    const { code, out } = npmCli && npmCli.endsWith(".js")
      ? run(process.execPath, [npmCli, "ci", "--no-audit", "--no-fund"])
      : run(tool("npm") || "npm", ["ci", "--no-audit", "--no-fund"]);
    if (code !== 0) {
      report(false, "RoomBook's packages", out.slice(-300),
        "check your internet connection (or the company proxy), then run the check again.");
      return false;
    }
  }
  const ok = packagesInstalled();
  report(ok, "RoomBook's packages", ok ? "installed" : "not complete", "run: npm ci");
  return ok;
}

function checkClaude() {
  const claude = tool("claude");
  if (!claude) {
    report(false, "Claude Code", "the 'claude' command was not found",
      "install Claude Code, then open a new terminal and run this check again.");
    return;
  }
  const { code, out } = run(claude, ["--version"], 60_000);
  report(code === 0, "Claude Code", out.split("\n")[0] || "found",
    "run 'claude' once in a terminal and log in with the course account.");
  if (code !== 0) return;
  // `claude auth status` reads the saved login; it sends no prompt and uses none of your allowance.
  // Only the yes/no is shown, never the account details it prints.
  const status = run(claude, ["auth", "status", "--json"], 60_000);
  const match = status.out.match(/"loggedIn"\s*:\s*(true|false)/);
  const loggedIn = match?.[1] === "true";
  report(loggedIn, "Claude Code is logged in", match ? (loggedIn ? "yes" : "no") : "could not check",
    "run 'claude' in a terminal, log in with the course account, type /exit, then run this check again.");
}

function checkUv() {
  // BMAD's skills run small Python helper scripts with `uv run`. uv brings its own Python
  // if the laptop has none, so you do not need to install Python yourself.
  const uv = tool("uv");
  if (!uv) {
    report(false, "uv (BMAD needs it)", "the 'uv' command was not found",
      "install uv from docs.astral.sh/uv, then open a new terminal and run this check again.");
    return;
  }
  console.log("      Checking that uv can run BMAD's helper scripts (the first time it may download Python)...");
  const { code, out } = run(uv, ["run", "--quiet", "_bmad/scripts/resolve_config.py", "--help"]);
  report(code === 0, "uv runs BMAD's helper scripts", code === 0 ? "" : out.slice(-300),
    "if uv cannot download Python on your network, install Python 3.12 from python.org " +
      "(Windows: tick \"Add Python to PATH\"), open a new terminal and run this check again.");
}

function checkBmad() {
  const skills = join(HERE, ".claude", "skills");
  const needed = ["bmad", "bmad-agent-analyst", "bmad-agent-pm", "bmad-agent-po", "bmad-agent-dev",
    "bmad-deep-recon", "bmad-advanced-elicitation", "bmad-project-context", "bmad-retrospective"];
  const missing = needed.filter((s) => !existsSync(join(skills, s, "SKILL.md")));
  if (!existsSync(join(HERE, "_bmad", "config.toml"))) missing.push("_bmad/config.toml");
  const record = join(skills, "bmod-method", "bmod.toml");
  const match = existsSync(record) ? readFileSync(record, "utf8").match(/version\s*=\s*"([^"]+)"/) : null;
  const version = match ? match[1] : "";
  report(missing.length === 0 && version === BMAD_VERSION, "BMAD Method " + BMAD_VERSION,
    "version " + (version || "unknown") + (missing.length ? ", missing: " + missing.join(", ") : ""),
    "the course folder is incomplete. Clone it again, or ask the course team.");
}

function checkGrill() {
  const folder = join(HERE, ".claude", "skills", "grill-with-ui");
  const ok = existsSync(join(folder, "SKILL.md")) && existsSync(join(folder, "server.mjs"));
  report(ok, "grill-with-ui skill", ok ? "found" : "not found in .claude/skills/grill-with-ui",
    "the course folder is incomplete. Clone it again, or ask the course team.");
}

function checkFork() {
  // In class you push your work to your own fork. This only reads your local git setup;
  // it does not contact GitHub.
  const name = "Your fork";
  const git = tool("git");
  const origin = git ? run(git, ["remote", "get-url", "origin"], 60_000) : { code: 1, out: "" };
  if (origin.code !== 0) {
    warn(name, "this folder is not a git clone with an 'origin'",
      "fork the course project on GitHub and clone your fork (handout 00, step 2).");
    return;
  }
  if (/github\.com[/:]shiipio\/roombook-c2-starter(\.git)?\/?$/i.test(origin.out)) {
    warn(name, "you cloned the course's own project, not your fork, so you can't save your work to GitHub",
      "fork it on GitHub (handout 00, step 2), clone your fork into a new folder, and run this check there.");
    return;
  }
  const branches = run(git, ["branch", "-r", "--list", "origin/checkpoint/c2-cp*"], 60_000).out;
  const count = branches.split("\n").filter((line) => line.trim()).length;
  if (count < 8) {
    warn(name, `it has ${count} of the 8 checkpoint branches`,
      "you probably left \"Copy the main branch only\" ticked. Delete the fork on GitHub (its Settings, at the bottom), " +
        "fork again with that box unticked, then clone it again.");
    return;
  }
  report(true, name, origin.out.replace(/^.*github\.com[/:]/i, "").replace(/\.git$/, "") + ", with all 8 checkpoint branches");
}

function freePort() {
  return new Promise((resolve) => {
    const probe = createServer();
    probe.listen(0, "127.0.0.1", () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });
}

async function checkApp(ready) {
  const name = "RoomBook starts";
  if (!ready) {
    report(false, name, "skipped, because a line above failed", "fix the lines above first.");
    return;
  }
  const port = await freePort();
  const env = { ...process.env, PORT: String(port), ROOMBOOK_DB: join(mkdtempSync(join(tmpdir(), "roombook-check-")), "check.db") };
  const app = spawn(process.execPath, ["--disable-warning=ExperimentalWarning", "app/server.ts"],
    { cwd: HERE, env, stdio: ["ignore", "ignore", "pipe"] });
  let errors = "";
  let stopped = false;
  app.stderr.on("data", (chunk) => (errors += chunk));
  app.on("exit", () => (stopped = true));
  let ok = false;
  let detail = "it did not answer within 30 seconds";
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline && !stopped) {
    try {
      const page = await fetch(`http://127.0.0.1:${port}/`);
      ok = page.status === 200 && (await page.text()).includes("RoomBook");
      detail = `it answered on port ${port}, then stopped again`;
      break;
    } catch {
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  if (stopped && !ok) detail = "it stopped with an error: " + errors.slice(-300);
  app.kill();
  report(ok, name, detail, "send a screenshot of this window to the course team.");
}

console.log("RoomBook setup check");
console.log("====================");
const nodeOk = checkNode();
const packagesOk = nodeOk && checkPackages();
checkClaude();
checkUv();
checkBmad();
checkGrill();
checkFork();
await checkApp(nodeOk && packagesOk);
console.log();
if (results.every(Boolean)) {
  console.log(warnings
    ? `All checks passed, but fix the ${warnings} warning(s) above before the course. See 'What to do'.`
    : "All checks passed. You're ready for the course.");
  console.log("Last step: open Claude Code in this folder and type  /bmad status");
  console.log("If it offers to run bmad setup, say no: the course pins BMAD's version.");
} else {
  console.log(`${results.filter((ok) => !ok).length} check(s) failed. See 'What to do' above.`);
  process.exitCode = 1;
}
