import { useRef, useState } from "react";

// The typed text and the error are only used here, so their state stays here.
export default function TodoForm({ onAdd }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  function handleChange(event) {
    setText(event.target.value);
    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading
    const trimmed = text.trim();

    if (trimmed === "") {
      setError("Please type a task first.");
      return;
    }

    onAdd(trimmed);
    setText("");
    inputRef.current.focus(); // ready for the next task
  }

  return (
    <>
      <form className="todo-form" autoComplete="off" onSubmit={handleSubmit}>
        <label htmlFor="todo-input" className="visually-hidden">
          New task
        </label>
        <input
          id="todo-input"
          ref={inputRef}
          type="text"
          placeholder="What needs to be done?"
          maxLength={120}
          value={text}
          onChange={handleChange}
        />
        <button type="submit">Add</button>
      </form>
      <p className="form-error" role="alert">
        {error}
      </p>
    </>
  );
}
