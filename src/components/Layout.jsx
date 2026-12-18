import { Outlet } from "react-router";
import NavBar from "./NavBar.jsx";

// Shared by every page. <Outlet /> is where the current page appears.
export default function Layout() {
  return (
    <>
      <NavBar />
      <main className="app">
        <Outlet />
      </main>
      <p className="credit">Built by Rakshan Kumar · SDM Technology Internship, Week 3</p>
    </>
  );
}
