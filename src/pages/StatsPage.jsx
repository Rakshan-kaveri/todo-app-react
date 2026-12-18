import { Link } from "react-router";
import PageHeader from "../components/PageHeader.jsx";
import usePageTitle from "../hooks/usePageTitle.js";

export default function StatsPage({ todos }) {
  usePageTitle("Stats");

  // Worked out from the tasks, so no useState or useEffect is needed for them
  const total = todos.length;
  const completed = todos.filter((todo) => todo.completed).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <>
      <PageHeader title="Stats" subtitle="How your tasks are going." />
      {total === 0 ? (
        <p className="empty-message show">
          No tasks yet. <Link to="/">Add your first one</Link>.
        </p>
      ) : (
        <>
          <dl className="stats">
            <div>
              <dt>Total</dt>
              <dd>{total}</dd>
            </div>
            <div>
              <dt>Active</dt>
              <dd>{total - completed}</dd>
            </div>
            <div>
              <dt>Done</dt>
              <dd>{completed}</dd>
            </div>
          </dl>
          <label className="progress-label" htmlFor="progress">
            {percent}% completed
          </label>
          <progress id="progress" value={completed} max={total} />
        </>
      )}
    </>
  );
}
