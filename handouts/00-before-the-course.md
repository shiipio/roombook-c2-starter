# Before the course: set up your laptop (about 30 minutes)

Please do this **at least two days before the course**, so we can help if something doesn't work. You don't need to write code at any point in the course.

## 1. Install the tools
1. **Node.js 22.18 or newer:** download the LTS installer from nodejs.org and run it.
2. **uv:** follow the one-line install at docs.astral.sh/uv. BMAD runs its small Python helper scripts with it. You don't need to install Python: uv fetches its own.
3. **Git:** from git-scm.com (Windows) or run `git --version` on a Mac and accept the prompt.
4. **Claude Code:** install it from claude.com/claude-code and log in with the account details we sent you.
5. **Optional: VS Code** (free, from code.visualstudio.com), to read the course documents with their formatting. You can also ask Claude Code to summarise any file for you.

Then close the terminal and open a new one, so it finds the new tools.

## 2. Get the course project
Open a terminal (Windows: *Terminal* or *PowerShell*; Mac: *Terminal*) and run:

```
git clone https://github.com/shiipio/roombook-c2-starter roombook
cd roombook
```

This is your own copy of the course project, on your laptop. In class you save your work in it, and you never send anything back to GitHub, so you don't need to sign in to GitHub.

If you have never used git on this laptop, tell it your name once, so you can save your work in class (use your own name and work email):

```
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

## 3. Run the setup check
```
npm run check
```
The first time, it installs RoomBook's packages, which takes a minute. Every line should say **PASS**, including "Claude Code is logged in" and "Checkpoint branches".

If the "Checkpoint branches" line says **WARN**, your copy is missing the course's checkpoints (for example, you downloaded a ZIP instead of cloning). The line says what to do.

If any line says **FAIL**, do what its "What to do" line says, then run the check again. If you're unsure or still stuck, send a screenshot of the whole window to the course team; we'll help.

On Windows, if `npm` stops with "npm.ps1 cannot be loaded because running scripts is disabled on this system", type `npm.cmd` instead of `npm` (for example `npm.cmd run check`), or run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once in PowerShell and answer **Y**.

## 4. Check BMAD inside Claude Code
In the same folder, type `claude` to start Claude Code (log in if it asks), then type:
```
/bmad status
```
It should say BMad Method 7.3.0 is installed. **If it offers to run `bmad setup`, say no:** the course pins BMAD's version, and setup would change it. Type `/exit` to leave Claude Code.

## 5. Try the app
```
npm start
```
Open the link it prints in your browser, choose a user from the dropdown, and book any room. If that works, you're ready. Press **Ctrl+C** in the terminal to stop it (on a Mac too: Control+C, not Cmd+C).

## On the day
- Bring your laptop and charger.
- We'll work in groups of 3–4 with a mix of roles: product and system managers, designers and QA.
