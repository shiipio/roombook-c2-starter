# Before the course: set up your laptop (about 30 minutes)

Please do this **at least two days before the course**, so we can help if something doesn't work. You don't need to write code at any point in the course.

## 1. Install the tools
1. **Node.js 22.18 or newer:** download the LTS installer from nodejs.org and run it.
2. **uv:** follow the one-line install at docs.astral.sh/uv. BMAD runs its small Python helper scripts with it. You don't need to install Python: uv fetches its own.
3. **Git:** from git-scm.com (Windows) or run `git --version` on a Mac and accept the prompt.
4. **Claude Code:** install it and log in with the account details we sent you.
5. **Optional: VS Code** (free, from code.visualstudio.com), to read the course documents with their formatting. You can also ask Claude Code to summarise any file for you.

Then close the terminal and open a new one, so it finds the new tools.

## 2. Get the course project
You work in your own copy of the course project on GitHub, called a **fork**. In class you save your work there.

1. Sign in to github.com and open github.com/shiipio/roombook-c2-starter.
2. Click **Fork**. On the "Create a new fork" page, **untick "Copy the main branch only"**: the course needs the checkpoint branches too. Then click **Create fork**.
3. Open a terminal (Windows: *Terminal* or *PowerShell*; Mac: *Terminal*) and clone your fork. Type your GitHub username instead of `<you>`:

```
git clone https://github.com/<you>/roombook-c2-starter roombook
cd roombook
git remote add upstream https://github.com/shiipio/roombook-c2-starter
git config checkout.defaultRemote origin
```

The last two lines link the course's own project as `upstream`, so the trainer can get you a fresh copy of a checkpoint if you need one, and keep `git switch` using your fork.

Your fork is public, like the course project, so only made-up RoomBook data ever goes in it.

If you have never used git on this laptop, tell it your name once, so you can save your work in class (use your own name and work email):

```
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Then check that you can save to your fork:

```
git push
```

It should say **Everything up-to-date**. The first time, git may ask you to sign in to GitHub. If it can't sign you in, send a screenshot to the course team.

## 3. Run the setup check
```
npm run check
```
The first time, it installs RoomBook's packages, which takes a minute. Every line should say **PASS**, including "Claude Code is logged in" and "Your fork".

If the "Your fork" line says **WARN**, you cloned the course's project instead of your fork, or your fork has no checkpoint branches. The line says what to do.

If any line says **FAIL**, send a screenshot of the whole window to the course team. Please don't try to fix it in a way you're unsure of; we'll help.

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
Open the link it prints in your browser, choose a user from the dropdown, and book any room. If that works, you're ready. Press **Ctrl+C** in the terminal to stop it.

## On the day
- Bring your laptop and charger.
- We'll work in groups of 3–4 with a mix of roles: product and system managers, designers and QA.
