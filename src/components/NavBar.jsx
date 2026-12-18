import { NavLink } from "react-router";

// NavLink adds the "active" class to the link of the current page by itself.
export default function NavBar() {
  return (
    <nav className="navbar" aria-label="Pages">
      <NavLink to="/" end>
        Tasks
      </NavLink>
      <NavLink to="/stats">Stats</NavLink>
      <NavLink to="/about">About</NavLink>
    </nav>
  );
}
