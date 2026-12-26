# To-Do List — React State Management Checkpoint

A simple To-Do List application built with React and Vite. It uses React state and `localStorage` to manage tasks between sessions.

- Live: https://cp-managing-state-react.vercel.app
- Repository: https://github.com/Common-or/cp-managing-state-react

## Run locally

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

To build for production:

```bash
npm run build
npm run preview
```

## Features

- **Add a task** with a name and a description. Both fields are required; an error message is shown if one is empty.
- **Task list** showing active and completed tasks. Completed tasks have a green left border, a tinted background and a strikethrough title.
- **Mark as completed** using the checkbox on each task.
- **Edit a task** by clicking on the task text (or the Edit button). The form is pre-filled with the task's name and description and can be saved or cancelled.
- **Delete a task** with a confirmation prompt before it is removed.
- **Filter tasks** by status: All, Active or Completed.
- **Persistence**: tasks are loaded from `localStorage` on startup and saved on every change (key: `tasks`).

## Components

| Component | File | Purpose |
| --- | --- | --- |
| `App` | `src/App.jsx` | Holds tasks, editing state and filter; handles add / update / toggle / delete and `localStorage` persistence. |
| `TaskForm` | `src/components/TaskForm.jsx` | Form used to add and edit tasks; validates that both fields are filled. |
| `TaskList` | `src/components/TaskList.jsx` | Renders the list of tasks (or an empty message). |
| `TaskItem` | `src/components/TaskItem.jsx` | Displays one task with checkbox, edit click, Edit and Delete buttons. |

## Notes

- Sample tasks are shown the first time the app is opened; after that the saved tasks are used. Deleting all tasks keeps the list empty.
- Hooks used: `useState` and `useEffect`. Filtering is done with a simple `Array.filter` in `App`.
