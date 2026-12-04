import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { name: "Home", path: "/" },
  { name: "Company", path: "/about" },
  { name: "Expertise", path: "/services" },
  { name: "Projects", path: "/projects" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">MT</span>
          <span className="brand-name">
            MAA TARINI
            <small>ENGINEERING & CONSTRUCTION</small>
          </span>
        </Link>

        <nav className={`nav-links ${open ? "nav-open" : ""}`}>
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/contact"
            className="nav-contact"
            onClick={() => setOpen(false)}
          >
            Let's Talk <ArrowUpRight size={16} />
          </Link>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}