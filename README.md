# 🔍 Float Search Notes

A Chrome extension that opens **sticky-note style floating windows** on top of any web page. Type a word or sentence, and Google search results appear right inside the note, so you never have to leave the page you're reading.

- Open **multiple notes** at once, each with its own colour
- Drag, resize, minimise or close every note
- **Keyboard shortcut:** `Alt + Shift + S`
- Select text on a page, press the shortcut, and it searches that text instantly

<img src="https://github.com/ADARSH-TKD/ADARSH-TKD/blob/main/floating.gif" width="100%" height="300px">

## 📦 Installation (from GitHub)

This extension is not on the Chrome Web Store, so you install it manually in **Developer mode**. It takes about one minute.

> Works on Google Chrome and other Chromium browsers (Edge, Brave, Opera, Vivaldi).

### Step 1: Download the code from GitHub

1. Open this repository's page on GitHub.
2. Click the green **`<> Code`** button.
3. Click **Download ZIP**.

<img src="https://github.com/ADARSH-TKD/ADARSH-TKD/blob/main/img1.png" width="100%" height="300px">

### Step 2: Unzip the file

1. Find the downloaded `.zip` file (usually in your **Downloads** folder).
2. Right-click it and choose **Extract All…** (Windows) or double-click it (Mac).
3. Move the extracted folder somewhere permanent, such as `Documents`.

> ⚠️ **Do not delete or move this folder after installing.** Chrome loads the extension directly from it. If the folder disappears, the extension stops working.

<img src="https://github.com/ADARSH-TKD/ADARSH-TKD/blob/main/img2.png" width="100%" height="300px">

Open the extracted folder and make sure you can see **`manifest.json`** directly inside it. If you only see another folder, open that one. The folder that contains `manifest.json` is the one you'll select in Step 5.

![manifest.json inside the folder](screenshots/03-manifest-check.png)

### Step 3: Open the Chrome extensions page

Type this into the address bar and press Enter:

```
chrome://extensions
```

(Or click the ⋮ menu → **Extensions** → **Manage Extensions**.)

<img src="https://github.com/ADARSH-TKD/ADARSH-TKD/blob/main/img3.gif" width="100%" height="300px">

### Step 4: Turn on Developer mode

Switch on the **Developer mode** toggle in the **top-right corner** of the page.

<img src="https://github.com/ADARSH-TKD/ADARSH-TKD/blob/main/img4.gif" width="100%" height="300px">

### Step 5: Load the extension

1. Click **Load unpacked** (top-left).
2. Select the folder that contains `manifest.json`.
3. Click **Select Folder**.(C:\Users\HP\Downloads\New folder\Floating-Search--main\Floating-Search--main)

<img src="https://github.com/ADARSH-TKD/ADARSH-TKD/blob/main/img4.gif" width="100%" height="300px">

You should now see **Float Search Notes** in your list of extensions.

![Extension installed](screenshots/07-installed.png)

### Step 6: Pin it to the toolbar (optional)

1. Click the 🧩 **puzzle icon** in the Chrome toolbar.
2. Click the 📌 **pin** next to *Float Search Notes*.

![Pin the extension](screenshots/08-pin-extension.png)

---

## 🚀 How to use

| Action | How |
|---|---|
| Open a new floating note | Press **`Alt + Shift + S`** or click the extension icon |
| Search | Type a word or sentence and press **Enter** |
| Search selected text | Highlight text on the page, then press the shortcut |
| Open another note | Press the shortcut again, or click **+** in a note's title bar |
| Move a note | Drag its coloured title bar |
| Resize a note | Drag the bottom-right corner |
| Minimise / close | Click **–** / **×** in the title bar |
| Open results in a normal tab | Click **↗** next to the search box |

![Using the floating notes](screenshots/09-usage.png)

### Change the keyboard shortcut

1. Go to `chrome://extensions/shortcuts`
2. Find **Float Search Notes**
3. Click the ✏️ pencil icon and press your preferred key combination

![Change shortcut](screenshots/10-change-shortcut.png)

---

## 🔄 Updating to a newer version

1. Download the new ZIP from GitHub (Step 1).
2. Replace the contents of your existing extension folder with the new files.
3. Go to `chrome://extensions` and click the 🔄 **reload** icon on the extension card.

*Using Git instead?* Run `git pull` inside the folder, then click the reload icon.

---

## 🧑‍💻 Install with Git (alternative)

```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
```

Then follow **Steps 3 to 5** above and select the cloned folder.

---

## 🛠 Troubleshooting

| Problem | Fix |
|---|---|
| **"Manifest file is missing or unreadable"** | You selected the wrong folder. Pick the folder that directly contains `manifest.json`. |
| **Shortcut does nothing** | Another extension or app may be using it. Change it at `chrome://extensions/shortcuts`. |
| **Nothing appears on some pages** | Chrome blocks extensions on `chrome://` pages and the Chrome Web Store. Try a normal website. |
| **Note doesn't show on a page that was already open** | Refresh the page once after installing. |
| **Google shows a consent page or "verify you're human"** | Complete it inside the note, or use the **↗** button to search in a normal tab. |
| **A clicked result won't load inside the note** | Some websites refuse to be shown in small windows. Use the **↗** button. |
| **Extension disappeared after moving the folder** | Chrome loads it from the original location. Move the folder back, or repeat Step 5. |

---

## 🔒 Permissions & privacy

| Permission | Why it's needed |
|---|---|
| `declarativeNetRequest` + access to all sites | Google normally blocks being displayed inside another page. The extension removes that block **only** for Google results shown inside the notes, and for pages you click through to from them. |
| `scripting` / `activeTab` | To show the floating note on the page you're viewing. |

The extension **does not collect, store or send your searches anywhere** other than to Google, exactly as if you had searched on google.com. The full source code is in this repository, so you can read it yourself.

---

## 📁 Project structure

```
float-search-notes/
├── manifest.json     # Extension configuration
├── background.js     # Handles the keyboard shortcut and toolbar icon
├── content.js        # Creates the draggable floating notes on the page
├── note.html         # Search box + results inside each note
├── note.js           # Search logic for each note
├── rules.json        # Allows Google results to appear inside the note
└── screenshots/      # Images used in this guide
```

---

## 📸 Screenshot checklist (for the repo owner)

Save these images inside a `screenshots/` folder in the repo, using the exact names below, and the guide above will display them automatically:

| File name | What to capture |
|---|---|
| `00-demo.png` | A web page with one or two floating notes showing search results |
| `01-download-zip.png` | GitHub page with the **Code** dropdown open and **Download ZIP** visible |
| `02-extract-zip.png` | The extracted folder in File Explorer / Finder |
| `03-manifest-check.png` | Inside the folder, with `manifest.json` visible |
| `04-extensions-page.png` | Address bar showing `chrome://extensions` |
| `05-developer-mode.png` | Top-right **Developer mode** toggle switched on |
| `06-load-unpacked.png` | **Load unpacked** button and the folder picker |
| `07-installed.png` | The extension card in the extensions list |
| `08-pin-extension.png` | The puzzle-piece menu with the pin icon |
| `09-usage.png` | Multiple notes open on a page |
| `10-change-shortcut.png` | The `chrome://extensions/shortcuts` page |

> Delete this section once your screenshots are added.

---

## 📄 License

Add your preferred license here (for example MIT).
