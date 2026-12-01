# My Task Manager — EdBytes Milestone 3 (TASK-FSD-02)

A clean, responsive, beginner-friendly **Task Management Web Application** built with **HTML5, CSS3, and Vanilla JavaScript** for the EdBytes Full-Stack Development Milestone 3 (`TASK-FSD-02`) assignment.

It runs completely client-side with zero external frameworks, build tools, or backend APIs, and persists tasks across page refreshes using browser `localStorage` under the `practice-tasks` key.

---

## Features

### Mandatory Core Features
- **Add Tasks**: Enter a task and submit using either the **Add Task** button or the **Enter** key.
- **Input Validation**: Trims leading/trailing whitespace, rejects empty or whitespace-only entries with a helpful validation message, and enforces a 200-character limit (with a live character counter).
- **Safe Rendering**: Renders user-entered task text using `textContent` (never `innerHTML`) to prevent HTML/script injection.
- **Per-Task Delete**: Every task card includes its own **Delete** button that removes only that specific task.
- **Local Storage Persistence**: Loads tasks on startup from `localStorage` (`practice-tasks`), saves automatically via the `save()` helper whenever tasks change, and safely handles invalid or corrupted stored JSON without crashing.
- **Refresh Persistence**: Added tasks remain visible and deleted tasks stay deleted after refreshing the browser.
- **Responsive Dashboard UI**: Mobile-first layout featuring a `"My Task Manager"` header, subtitle, total task count, empty-state panel, rounded task cards, hover effects, and footer.

### Optional Enhancements (Separated from Core Checks)
- **Completion Toggle**: Checkbox on each task card to mark tasks as completed or pending (persisted in `localStorage`).
- **Pending & Completed Counts**: Summary cards showing Total, Pending, and Completed task counts.
- **Clear All with Confirmation**: Inline confirmation prompt before removing all tasks.
- **Status Feedback**: Brief confirmation messages after adding, deleting, or clearing tasks.

---

## Technologies Used

- **HTML5** — Semantic structure (`header`, `main`, `section`, `form`, `ul`, `footer`) and accessible labels/ARIA attributes
- **CSS3** — Mobile-first Flexbox and CSS Grid layout, CSS custom properties, responsive breakpoints, and touch-friendly controls
- **Vanilla JavaScript (ES6+)** — DOM manipulation (`createElement`, `replaceChildren`, `textContent`), `addEventListener`, `localStorage.getItem` / `setItem`, and `JSON.parse` / `JSON.stringify`

---

## Project Structure

```text
.
├── index.html            # Main application page (repository root for GitHub Pages)
├── style.css             # Responsive mobile-first dashboard styles
├── app.js                # Task management logic & localStorage persistence
├── README.md             # Project documentation
├── PASS-CHECKLIST.md     # EdBytes required checks & verified test notes
├── START-HERE.md         # Original EdBytes starter instructions
├── guide.md              # Original EdBytes assignment guide
├── EXAMPLE-OUTPUT.md     # Original EdBytes target notes
├── LICENSE.txt           # Original CC0 1.0 starter pack license
├── screenshots/          # Verified desktop, mobile, and empty-state screenshots
└── starter-backup/       # Untouched backup of original starter ZIP files
```

---

## Screenshots

### Desktop View
![Desktop View](screenshots/desktop-view.png)

### Mobile View (`375px`)
![Mobile View](screenshots/mobile-view.png)

### Empty State
![Empty State View](screenshots/empty-state-view.png)

---

## Local Installation & Running

No package installation or build step is required.

1. Clone or download this repository/folder.
2. Open `index.html` directly in a modern web browser (Chrome, Edge, Firefox, or Safari), **or** serve the root folder with any static file server, for example:
   ```bash
   npx serve .
   ```
   or
   ```bash
   python -m http.server 8080
   ```
3. Open the local URL in your browser and start adding and managing tasks.

---

## Deploying with GitHub Pages

All asset paths (`style.css` and `app.js`) are relative, and `index.html` is in the repository root, so the project is ready for GitHub Pages:

1. Create a new repository on GitHub and push the project files (`index.html`, `style.css`, `app.js`, `README.md`, `screenshots/`, etc.) to the `main` branch.
2. Open your repository on GitHub and go to **Settings** → **Pages**.
3. Under **Build and deployment** → **Source**, select **Deploy from a branch**.
4. Select the **`main`** branch and **`/ (root)`** folder, then click **Save**.
5. Wait a minute for GitHub Actions/Pages to build and publish your site; GitHub Pages will display the live URL at the top of the **Pages** settings section.

---

## What Changed & What I Learned

- **Changes Made**: Built a responsive dashboard layout in `index.html` and `style.css` around the starter IDs (`#form`, `#text`, `#list`, `#message`), completed the Add and Delete TODOs in `app.js` using `save()` and `loadTasks()` with `practice-tasks`, added input trimming, 200-character validation, safe JSON parsing recovery, and optional completion/clear-all enhancements.
- **One Thing Learned**: Separating raw user data rendering (`textContent`) from DOM structure creation prevents accidental HTML injection, and wrapping `JSON.parse()` with `try/catch` plus strict type/shape validation ensures corrupted `localStorage` data never breaks page startup.
