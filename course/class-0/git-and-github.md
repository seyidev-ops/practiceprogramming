# Class 0 · Git and GitHub

## 🧠 The idea

> 🧠 **Git is a "save game" system for your code.** Every time you reach a good point you make a **commit** (a save point with a note). If you break something later, you can go back.
> **GitHub** is a website that keeps a copy of your saves online — a backup, a portfolio that employers look at, and a place to work with other people.

🎬 **Watch:** [Git and GitHub for Beginners - Crash Course](https://www.youtube.com/watch?v=RGOj5yH7evk)

## The 5 commands you will use every day

| Command | What it does | Everyday meaning |
|---|---|---|
| `git init` | Start tracking this folder with Git | "Start a new save file" |
| `git status` | Show what changed | "What's different since my last save?" |
| `git add .` | Choose all changes for the next save | "Put everything in the box" |
| `git commit -m "message"` | Make a save point | "Close the box and label it" |
| `git push` | Upload your saves to GitHub | "Send the box to the cloud" |

```text
 your files ──git add──► staging area ──git commit──► local history ──git push──► GitHub
 (working)               ("the box")                   (on your PC)                (online)
```

## ⌨️ Practical: your first repository (follow along)

### 1. Create a project and make the first commit

```bash
mkdir hello-git
cd hello-git
git init
echo "# Hello Git" > README.md
git status
git add .
git commit -m "Add README"
git log --oneline
```

`git log --oneline` shows your history — one line per commit.

### 2. Create the repository on GitHub

1. On GitHub click **+ → New repository**.
2. Name it `hello-git`, leave it **Public**, do **not** tick "Add a README" (you already have one).
3. Click **Create repository**. GitHub shows you some commands — use the ones under **"…or push an existing repository from the command line"**:

```bash
git remote add origin https://github.com/YOUR-USERNAME/hello-git.git
git branch -M main
git push -u origin main
```

4. Refresh the GitHub page — your README is online! 🎉

> 💡 **Logging in from the terminal:** the first time you push, a browser window asks you to log in to GitHub. If you're asked for a password in the terminal, use a **Personal Access Token** (GitHub → Settings → Developer settings → Tokens), not your normal password. Or install the friendly [GitHub Desktop](https://desktop.github.com/) app.

### 3. The daily loop

Change something, then:

```bash
git add .
git commit -m "Describe what you changed"
git push
```

### 4. Branches (working on a feature safely)

```bash
git switch -c add-footer      # create a new branch and move to it
# ...edit files...
git add . && git commit -m "Add footer"
git push -u origin add-footer
```

On GitHub you'll see **"Compare & pull request"**. A **pull request (PR)** asks: "please merge my branch into `main`". In a team, someone reviews it first. Then:

```bash
git switch main
git pull                       # download the latest main
```

### 5. Copy someone else's project

```bash
git clone https://github.com/seyidev-ops/practiceprogramming.git
```

## Writing good commit messages

| ❌ Bad | ✅ Good |
|---|---|
| `stuff` | `Add search box to home page` |
| `fix` | `Fix price sorting on filter page` |
| `asdfgh` | `Style restaurant cards with flexbox` |

Rule of thumb: finish the sentence *"This commit will…"*.

## The `.gitignore` file

Some files should **never** go to GitHub: secrets (`.env`), and big folders you can recreate (`node_modules`). Create a file named `.gitignore`:

```text
node_modules
.env
dist
.DS_Store
```

> ⚠️ **Never commit passwords, API keys or `.env` files.** Bots scan GitHub for leaked keys within minutes. If it happens, change (rotate) the key immediately.

## ✍️ Exercises

1. Create a repo called `fullstack-class` and push it to GitHub. You'll put all your class work in it.
2. Make 3 commits with good messages.
3. Create a branch, change the README, push the branch and open a pull request. Merge it on GitHub.

## 🏆 Capstone link

Create a **public** repository named `foodiehub`. Every capstone milestone ends with a commit and a push. Your commit history becomes proof of your work.

## ✅ Checklist

- [ ] I can explain commit, push and pull in my own words
- [ ] My `fullstack-class` repo is on GitHub
- [ ] I know what `.gitignore` is for
- [ ] I opened and merged a pull request

Next: [How a site like Zomato is built →](/course/class-0/how-a-food-app-is-built.md)
