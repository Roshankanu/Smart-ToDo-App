# TaskFlow — Smart Todo App

A modern, responsive Todo & Productivity web app built with **React** and **Vite**. TaskFlow upgrades a classic todo list with priorities, categories, due dates, inline editing, dark mode, search/filtering, undoable deletes, and automatic `localStorage` persistence—with zero extra UI library bloat.

---

## Features

- **Task Management**: Add, edit inline, mark done/active, delete with an **Undo** toast, and press **Enter** to submit.
- **Classic Bulk Actions**: Uppercase one task (`AA`), uppercase all tasks, toggle all done/unmark all, and clear completed tasks.
- **Organization**: Assign **Priority** (High / Medium / Low), **Category** (Personal / Work / Study / Other), and **Due Dates** with automatic overdue badges.
- **Search, Filter & Sort**: Filter by `All`, `Active`, or `Completed`; search by task title or category; sort by `Newest`, `Priority`, or `Due Date`.
- **Live Progress & Stats**: Real-time counters for Total, Active, and Completed tasks with an animated progress bar.
- **Dark / Light Mode**: Smooth theme toggle saved in `localStorage`.
- **Auto-Save**: All tasks and theme preferences persist locally in the browser.
- **Responsive Design**: Clean, mobile-friendly card layout with custom CSS variables.

---

## Tech Stack

- **React** (Hooks: `useState`, `useEffect`, `useMemo`, `useRef`)
- **Vite**
- **UUID** (`uuid`) for unique task IDs
- **CSS3** (Custom properties, Flexbox, Grid, smooth transitions)
- **Inter** font via Google Fonts

---

## Project Structure

```text
react-project-todo/
├── public/
│   └── vite.svg
├── src/
│   ├── App.css
│   ├── App.jsx          # Main app entry rendering <Todo />
│   ├── index.css        # Global reset & typography
│   ├── main.jsx
│   ├── todo.css         # TaskFlow styles & light/dark themes
│   ├── todo.jsx         # Core TaskFlow component
│   ├── Comment.jsx      # Extra practice component (optional)
│   ├── CommentForm.jsx  # Extra practice component (optional)
│   ├── Form.jsx         # Extra practice component (optional)
│   └── Joker.jsx        # Extra practice component (optional)
├── index.html           # Custom favicon, title & Inter font
└── package.json
```

---

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview the production build:**
   ```bash
   npm run preview
   ```

---

## Future Ideas

- Drag-and-drop task reordering
- Subtasks / checklists inside each task
- Built-in Pomodoro focus timer
- Tab switcher to access `Joker` and `Comment` components inside the app

---

## License

This project is open source and free to use for learning and personal projects.