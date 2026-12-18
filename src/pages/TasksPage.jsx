import { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import TodoForm from "../components/TodoForm.jsx";
import FilterBar from "../components/FilterBar.jsx";
import TodoList from "../components/TodoList.jsx";
import TodoFooter from "../components/TodoFooter.jsx";
import usePageTitle from "../hooks/usePageTitle.js";

export default function TasksPage({ todos, onAdd, onToggle, onDelete, onClearCompleted }) {
  usePageTitle("Tasks");

  // Only this page uses the filter, so its state stays here
  const [filter, setFilter] = useState("all");

  // These are worked out from state on each render, so they need no state of their own
  const visibleTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });
  const remaining = todos.filter((todo) => !todo.completed).length;

  return (
    <>
      <PageHeader
        title="To-Do List"
        subtitle="Add, complete, filter and delete tasks. Saved in your browser."
      />
      <TodoForm onAdd={onAdd} />
      <FilterBar current={filter} onChange={setFilter} />
      <TodoList todos={visibleTodos} onToggle={onToggle} onDelete={onDelete} />
      <TodoFooter
        remaining={remaining}
        hasCompleted={remaining < todos.length}
        onClearCompleted={onClearCompleted}
      />
    </>
  );
}
