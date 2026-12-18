# To-Do App in React

My Week 2 to-do app (plain HTML, CSS and JavaScript) converted to React with Vite, then extended with React Router, for the SDM Technology internship (Week 3).

## Run it
Needs Node.js 22.22+ (or a newer version).

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

## Pages
| Address | Page | What it shows |
|---|---|---|
| `/` | Tasks | Add, complete, filter and delete tasks |
| `/stats` | Stats | Total, active and completed counts with a progress bar |
| `/about` | About | What the app is and how it is built |

Any other address shows a "Page not found" message.

## How hooks are used
| Hook | Where | Why |
|---|---|---|
| `useState` | `useTodos` | The tasks. Used by `App`, because both Tasks and Stats need them |
| `useState` | `TasksPage` | The selected filter |
| `useState` | `TodoForm` | The typed text and the error message |
| `useEffect` | `useTodos` | Saves to localStorage when `todos` changes |
| `useEffect` | `usePageTitle` | Updates the browser tab title when the page changes |
| `useRef` | `TodoForm` | Puts the cursor back in the box after adding |

Counts and the filtered list are calculated while rendering, so they need no state or effect.

## Folders
- `src/pages`: one component per page
- `src/components`: smaller parts used by the pages
- `src/hooks`: `useTodos`, `usePageTitle` and the localStorage helpers
