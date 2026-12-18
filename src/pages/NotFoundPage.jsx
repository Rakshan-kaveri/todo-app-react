import { Link } from "react-router";
import PageHeader from "../components/PageHeader.jsx";
import usePageTitle from "../hooks/usePageTitle.js";

export default function NotFoundPage() {
  usePageTitle("Page not found");

  return (
    <>
      <PageHeader title="Page not found" subtitle="There is no page at this address." />
      <p className="about">
        <Link to="/">Go to your tasks</Link>
      </p>
    </>
  );
}
