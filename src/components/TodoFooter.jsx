export default function TodoFooter({ remaining, hasCompleted, onClearCompleted }) {
  return (
    <footer className="app-footer">
      <span>
        {remaining} item{remaining === 1 ? "" : "s"} left
      </span>
      {hasCompleted && (
        <button type="button" className="link-btn" onClick={onClearCompleted}>
          Clear completed
        </button>
      )}
    </footer>
  );
}
