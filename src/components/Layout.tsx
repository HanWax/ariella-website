import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "About" },
  { to: "/cv", label: "CV" },
  { to: "/speaking", label: "Speaking" },
  { to: "/research", label: "Research" },
];

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      <nav className="nav">
        <NavLink to="/" className="nav__logo">
          Ariella Kristal
        </NavLink>

        <button
          className="nav__toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "\u2715" : "\u2630"}
        </button>

        <ul className={`nav__links${menuOpen ? " open" : ""}`}>
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `nav__link${isActive ? " active" : ""}`
                }
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <main className="page" key={location.pathname}>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="footer__left">
          Ariella Kristal &copy; {new Date().getFullYear()}
        </div>
        <div className="footer__links">
          <a href="mailto:akristal@ucla.edu">Email</a>
          <a
            href="https://www.psychologytoday.com/us/contributors/ariella-kristal-phd"
            target="_blank"
            rel="noopener noreferrer"
          >
            Psychology Today
          </a>
        </div>
      </footer>
    </>
  );
}
