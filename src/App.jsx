import { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm.jsx";
import FilterBar from "./components/FilterBar.jsx";
import TodoList from "./components/TodoList.jsx";
import TodoFooter from "./components/TodoFooter.jsx";
import { loadTodos, saveTodos } from "./storage.js";

// App owns the state that several components share: the tasks and the filter.
export default function App() {
  const [todos, setTodos] = useState(loadTodos);
  const [filter, setFilter] = useState("all");

  // Save to localStorage every time the tasks change
  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  function addTodo(text) {
    const todo = { id: Date.now().toString(), text, completed: false };
    setTodos((current) => [...current, todo]);
  }

  function toggleTodo(id) {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function deleteTodo(id) {
    setTodos((current) => current.filter((todo) => todo.id !== id));
  }

  function clearCompleted() {
    setTodos((current) => current.filter((todo) => !todo.completed));
  }

  // These are worked out from state on each render, so they need no state of their own
  const visibleTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });
  const remaining = todos.filter((todo) => !todo.completed).length;

  return (
    <>
      <main className="app">
        <header className="app-header">
          <h1>To-Do List</h1>
          <p className="subtitle">
            Add, complete, filter and delete tasks. Saved in your browser.
          </p>
        </header>

        <TodoForm onAdd={addTodo} />
        <FilterBar current={filter} onChange={setFilter} />
        <TodoList todos={visibleTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
        <TodoFooter
          remaining={remaining}
          hasCompleted={remaining < todos.length}
          onClearCompleted={clearCompleted}
        />
      </main>

      <p className="credit">Built by Rakshan Kumar · SDM Technology Internship</p>
    </>
  );
}
