import { useEffect, useState } from "react";
import { loadTodos, saveTodos } from "./storage.js";

// Custom hook: keeps the tasks in state, saves them, and gives back functions to change them.
export default function useTodos() {
  // Passing the function itself (not loadTodos()) means it only runs on the first render
  const [todos, setTodos] = useState(loadTodos);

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

  return { todos, addTodo, toggleTodo, deleteTodo, clearCompleted };
}
