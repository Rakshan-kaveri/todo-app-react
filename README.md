# To-Do App in React

My Week 2 to-do app (plain HTML, CSS and JavaScript) converted to React with Vite, for the SDM Technology internship.

## Run it
Needs Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

## Features
- Add a task (empty input shows an error)
- Mark a task complete, or delete it
- Filter: All / Active / Completed
- Clear completed tasks
- Tasks stay after a page refresh (localStorage)

## Components
| Component | Job | Props | State |
|---|---|---|---|
| `App` | Holds the shared data and the functions that change it | none | `todos`, `filter` |
| `TodoForm` | Input box, Add button, empty-input error | `onAdd` | `text`, `error` |
| `FilterBar` | All / Active / Completed buttons | `current`, `onChange` | none |
| `TodoList` | Shows the tasks or the empty message | `todos`, `onToggle`, `onDelete` | none |
| `TodoItem` | One task | `todo`, `onToggle`, `onDelete` | none |
| `TodoFooter` | Items left, Clear completed | `remaining`, `hasCompleted`, `onClearCompleted` | none |

## What changed from the plain JavaScript version
- `createElement` and the manual `render()` function are replaced by JSX. React re-renders when state changes.
- Data goes down through props, and child components report back by calling functions passed as props.
- `useEffect` saves to localStorage whenever `todos` changes.
