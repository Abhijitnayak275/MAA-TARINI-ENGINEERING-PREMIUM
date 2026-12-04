import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { companyData } from "../../data/companyData";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="navbar container">

        {/* Logo */}
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <div className="brand-mark">MT</div>

          <div className="brand-text">
            <span>MAA TARINI</span>
            <small>ENGINEERING & CONSTRUCTION</small>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className={`navbar-menu ${menuOpen ? "menu-open" : ""}`}>
          {companyData.navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                `navbar-link ${isActive ? "active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* CTA */}
        <Link
          to="/contact"
          className="navbar-cta"
          onClick={closeMenu}
        >
          <span>Let's Talk</span>
          <ArrowUpRight size={19} />
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>
    </header>
  );
}

export default Navbar;