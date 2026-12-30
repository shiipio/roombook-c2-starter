# RoomBook: course project for "Product Development with AI"

RoomBook is a small web app for booking the meeting rooms in one office. Version 1 is already built and documented. On the course you take a new feature from a stakeholder's request to a built, checked story, using Claude Code and the BMAD Method.

You do not need to write or read code. You will type a few commands in a terminal; each one is written out below.

## 1. Before the course: set up your laptop (about 30 minutes)

Do this at least two days before the course, so we can help if something goes wrong.

1. **Install the tools.**
   - **Node.js 22.18 or newer:** the LTS installer from [nodejs.org](https://nodejs.org). RoomBook runs on it, and so does `/grill-with-ui`.
   - **uv:** follow the one-line install at [docs.astral.sh/uv](https://docs.astral.sh/uv/getting-started/installation/). BMAD's skills run small Python helper scripts with uv. You do not need to install Python: uv fetches its own the first time (if your network blocks that, the setup check tells you what to do).
   - **Git:** from [git-scm.com](https://git-scm.com) on Windows. On a Mac, run `git --version` in Terminal and accept the prompt.
   - **Claude Code:** install it from [claude.com/claude-code](https://claude.com/claude-code) and log in with the course account.

   After installing, close the terminal and open a new one, so it can find the new tools.

2. **Get the course project.** You work in your own copy of it on GitHub, called a **fork**, and save your work there.
   - Sign in to GitHub, open <https://github.com/shiipio/roombook-c2-starter> and click **Fork**. On the "Create a new fork" page, **untick "Copy the main branch only"** (the course needs the checkpoint branches too), then click **Create fork**.
   - Open a terminal (Windows: *Terminal* or *PowerShell*; Mac: *Terminal*) and clone your fork, with your GitHub username instead of `<you>`:

   ```
   git clone https://github.com/<you>/roombook-c2-starter roombook
   cd roombook
   git remote add upstream https://github.com/shiipio/roombook-c2-starter
   git config checkout.defaultRemote origin
   ```

   The last two lines link the course's own project as `upstream`, so the trainer can get you a fresh copy of a checkpoint if you need one, and keep `git switch` using your fork. Your fork is public, like the course project, so only made-up RoomBook data goes in it.

   If you have never used git on this laptop, tell it your name once, so you can save your work in class: `git config --global user.name "Your Name"` and `git config --global user.email "you@example.com"`. Then run `git push`: it should say *Everything up-to-date* (the first time, git may ask you to sign in to GitHub).

3. **Run the setup check.**

   ```
   npm run check
   ```

   The first time, it installs RoomBook's packages (`npm install`; nothing needs compiling). Every line should say **PASS**, including "Claude Code is logged in" and "Your fork". If a line says **FAIL** or **WARN**, it tells you what to do. If you are stuck, send a screenshot of the whole window to the course team.

4. **Check BMAD inside Claude Code.** In the same folder, type `claude` to start Claude Code, then type:

   ```
   /bmad status
   ```

   It should say BMad Method 7.3.0 is installed. **If it offers to run `bmad setup`, say no:** the course pins BMAD's version, and setup would change it. Type `/exit` to leave Claude Code.

## 2. Start RoomBook

```
npm start
```

Open the link it prints (usually <http://127.0.0.1:8000>) in your browser. Choose who you are from the list, then find and book a room. To stop RoomBook, click in the terminal window and press **Ctrl+C**.

To run the tests: `npm test`.

## 3. Checkpoint branches

A branch is a named version of the project; switching to one changes the files in your `roombook` folder to that version. The course moves through 7 checkpoints, plus one extra branch for Activity 5. Each checkpoint is a save point for one stage of the course, and you can switch to one at any time, for example if your group falls behind. Your fork has its own copy of every checkpoint, so you work on the checkpoint branches directly.

| Branch | What it contains |
|---|---|
| `checkpoint/c2-cp0` | The starting point: RoomBook v1, its documents, Mei Ling's request and Mr Tan's email (same as `main`) |
| `checkpoint/c2-cp1` | A feature brief from Mary, the analyst |
| `checkpoint/c2-cp2` | A PRD addendum from John, the product manager |
| `checkpoint/c2-cp2-stories` | Checkpoint 2 plus Sofia's story breakdown, as she writes it (8 stories in `tickets.toml`), so Activity 5 can start from it |
| `checkpoint/c2-cp3` | Epics and stories from Sofia, the product owner, and sketches of the changed screens |
| `checkpoint/c2-cp4` | The project context file (`AGENTS.md`) with a guard rule added |
| `checkpoint/c2-cp5` | Story S1.1 built |
| `checkpoint/c2-cp6` | Both epics released, plus 4 weeks of evidence from after the release |

**Switch to a checkpoint:**

```
git switch checkpoint/c2-cp2
```

This works on a fresh clone too: the first time, git makes a local copy of the checkpoint branch from your fork.

If git says you have changes that would be overwritten, either save your work first (see below), or throw the changes away with `git restore .` (this cannot be undone).

After switching, stop RoomBook (Ctrl+C) and start it again. The demo data resets itself if a checkpoint needs it.

**Save your work** on the checkpoint you are on, and push it to your fork:

```
git add -A
git commit -m "our feature brief"
git push
```

`git push` sends your work to your fork on GitHub, never to the course's project. If a checkpoint goes wrong, ask the trainer: they can get you a fresh copy of it from the course's project (`upstream`).

## 4. Where things are

| Folder or file | What it is |
|---|---|
| `docs/` | RoomBook's v1 PRD and architecture, Mei Ling's request and Mr Tan's email |
| `AGENTS.md` | The project context: the house rules every AI agent reads first |
| `_bmad-output/` | Where BMAD writes the brief, PRD, epics and stories (from checkpoint 1) |
| `handouts/` | Course handouts and templates |
| `app/` | RoomBook's code (TypeScript). You will not need to read it. |

To read the documents, ask Claude Code to summarise a file, or open it in VS Code and press Ctrl+Shift+V (Mac: Cmd+Shift+V) for a formatted preview. Open `.html` prototypes in your browser. The cheat sheet (`handouts/01-cheat-sheet.md`) has more.
| `tests/` | RoomBook's tests |
| `check.mjs` | The setup check (`npm run check`) |

## 5. Tool versions (pinned for this course)

- **BMAD Method 7.3.0** (Core Tools and Method modules, for Claude Code), installed with `npx bmad-method@7.3.0 install -m method -t claude-code -y` and then `bmad setup`. The skills are in `.claude/skills/`, the setup in `_bmad/`. Please do not run `bmad update` during the course.
- **grill-with-ui** by Jason Ku, MIT licence, copied from <https://github.com/jasonku09/grill-with-ui> at commit `fc0de407ff3ca5c981304afba0ecf059ed5ce6cd` into `.claude/skills/grill-with-ui/` (its `LICENSE` is kept there).
- **Node.js packages:** exact versions in `package.json` and `package-lock.json` (Hono 4.13.28, @hono/node-server 2.2.0, TypeScript 6.0.3, @types/node 22.20.8). None of them contains native code. The database is `node:sqlite`, which is part of Node.js.

BMAD Method is MIT licensed, © BMad Code, LLC (<https://github.com/bmad-code-org/BMAD-METHOD>).

## 6. If something goes wrong

- **"command not found" or "is not recognized"** after installing a tool: close the terminal, open a new one, and try again.
- **`npm install` fails behind a company proxy:** ask IT for the proxy address, then run `npm config set proxy http://<address>` and `npm config set https-proxy http://<address>`, and run the check again.
- **RoomBook says a port is in use:** it picks the next free port by itself; use the link it prints.
- **The demo data looks odd:** stop RoomBook, delete the `data` folder, and start it again.
- **Anything else:** run `npm run check` and send a screenshot to the course team.
