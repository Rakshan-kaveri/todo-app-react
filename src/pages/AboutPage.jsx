import PageHeader from "../components/PageHeader.jsx";
import usePageTitle from "../hooks/usePageTitle.js";

export default function AboutPage() {
  usePageTitle("About");

  return (
    <>
      <PageHeader title="About" subtitle="What this app is and how it is built." />
      <div className="about">
        <p>
          A to-do app that started as plain HTML, CSS and JavaScript in Week 2 and
          was converted to React in Week 3.
        </p>
        <ul>
          <li>React and Vite</li>
          <li>React Router for the pages</li>
          <li>localStorage to keep tasks after a refresh</li>
        </ul>
      </div>
    </>
  );
}
