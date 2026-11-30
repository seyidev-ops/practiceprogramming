# Set Up Your Computer

Before we cook, we set up the kitchen. 🍳 You will install **four free tools**. This takes 20–40 minutes.

| Tool | What it is (plain English) | Needed from |
|---|---|---|
| **Google Chrome** (or Edge/Firefox) | The browser that shows your web pages. Its *DevTools* let you look inside any page. | Week 1 |
| **Visual Studio Code (VS Code)** | A text editor made for code: colours, auto-complete, a built-in terminal. | Week 1 |
| **Git** | A "save game" system for code. It remembers every version of your project. | Class 0 |
| **Node.js** | Lets JavaScript run *outside* the browser — on your computer or a server. Comes with **npm**, an app store for code packages. | Week 8 (install now anyway) |

🎬 **Watch:** [VSCode Tutorial For Beginners - Getting Started With VSCode](https://www.youtube.com/watch?v=ORrELERGIHs)

## 1. Install a browser

Download Chrome from <https://www.google.com/chrome/>. Any modern browser works, but the screenshots in this class use Chrome.

## 2. Install VS Code

1. Download it from <https://code.visualstudio.com/> and install with the default options.
   - **Windows:** tick **"Add to PATH"** and **"Add 'Open with Code' action"** when asked.
2. Open VS Code → click the **Extensions** icon (four squares on the left) and install:
   - **Live Server** (by Ritwick Dey) — opens your page in the browser and refreshes it every time you save.
   - **Prettier – Code formatter** — tidies your code.
   - **Error Lens** — shows mistakes right on the line.
   - *(Module 3)* **REST Client** — lets you test APIs from a `.http` file.
3. Turn on **auto save**: *File → Auto Save*.

> 💡 **Using Live Server:** open a folder in VS Code (*File → Open Folder*), right-click your `index.html` and choose **"Open with Live Server"**.

## 3. Install Git

- **Windows:** download from <https://git-scm.com/download/win> and keep all defaults. This also gives you **Git Bash**, a terminal.
- **macOS:** open the **Terminal** app and type `git --version`. If Git is missing, macOS offers to install it — click *Install*.
- **Linux (Ubuntu/Debian):** `sudo apt install git`

Then tell Git who you are (use the email you will use on GitHub):

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
```

## 4. Install Node.js

Go to <https://nodejs.org/> and download the **LTS** ("Long Term Support") version. Install with the defaults.

## 5. Check that everything works

Open the terminal inside VS Code (*View → Terminal*, or press <kbd>Ctrl</kbd> + <kbd>`</kbd>) and type each line, pressing Enter after each one:

```bash
git --version
node --version
npm --version
```

You should see version numbers, something like:

```text
git version 2.47.0
v22.11.0
10.9.0
```

> ⚠️ **"command not found" / "not recognized"?** Close VS Code completely and open it again (it needs to notice the new programs). Still failing? Restart your computer. On Windows, re-run the installer and make sure "Add to PATH" is ticked.

## 6. Create your learning folder

```bash
mkdir fullstack-class
cd fullstack-class
code .
```

`mkdir` = *make directory* (folder), `cd` = *change directory* (go into it), `code .` = open this folder in VS Code.

## 7. Create a GitHub account

Go to <https://github.com/> and sign up. Pick a professional username (employers will see it!) — e.g. `ada-okafor-dev`, not `xX_gamer_Xx`.

## ✅ Checklist

- [ ] Chrome, VS Code, Git and Node.js are installed
- [ ] `git --version`, `node --version` and `npm --version` all print a version
- [ ] Live Server is installed in VS Code
- [ ] You have a GitHub account

Next: [How the web works →](/course/00-start-here/how-the-web-works.md)
