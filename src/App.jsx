import { Route, Routes } from "react-router";
import Layout from "./components/Layout.jsx";
import TasksPage from "./pages/TasksPage.jsx";
import StatsPage from "./pages/StatsPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import useTodos from "./hooks/useTodos.js";

// The tasks live here because two pages need them: Tasks and Stats.
export default function App() {
  const { todos, addTodo, toggleTodo, deleteTodo, clearCompleted } = useTodos();

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          index
          element={
            <TasksPage
              todos={todos}
              onAdd={addTodo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onClearCompleted={clearCompleted}
            />
          }
        />
        <Route path="stats" element={<StatsPage todos={todos} />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
