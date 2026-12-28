# Before the course: set up your laptop (about 30 minutes)

Please do this **at least two days before the course**, so we can help if something doesn't work. You don't need to write code at any point in the course.

## 1. Install the tools
1. **Node.js 22.18 or newer:** download the LTS installer from nodejs.org and run it.
2. **uv:** follow the one-line install at docs.astral.sh/uv. BMAD runs its small Python helper scripts with it. You don't need to install Python: uv fetches its own.
3. **Git:** from git-scm.com (Windows) or run `git --version` on a Mac and accept the prompt.
4. **Claude Code:** install it and log in with the account details we sent you.

Then close the terminal and open a new one, so it finds the new tools.

## 2. Get the course project
Open a terminal (Windows: *Terminal* or *PowerShell*; Mac: *Terminal*) and run:

```
git clone <course repository link> roombook
cd roombook
```

## 3. Run the setup check
```
npm run check
```
The first time, it installs RoomBook's packages, which takes a minute. Every line should say **PASS**.

If any line says **FAIL**, send a screenshot of the whole window to the course team. Please don't try to fix it in a way you're unsure of; we'll help.

## 4. Try the app
```
npm start
```
Open the link it prints in your browser, choose a user from the dropdown, and book any room. If that works, you're ready. Press **Ctrl+C** in the terminal to stop it.

## On the day
- Bring your laptop and charger.
- We'll work in groups of 3–4 with a mix of roles: product and system managers, designers and QA.
