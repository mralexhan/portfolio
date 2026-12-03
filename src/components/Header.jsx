import { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header>
      <Link to="/" id="homeLink" onClick={closeMenu}>
        Alex Han's Portfolio
      </Link>

      <button
        type="button"
        className="hamburgerBtn"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span className={menuOpen ? "bar open" : "bar"} />
        <span className={menuOpen ? "bar open" : "bar"} />
        <span className={menuOpen ? "bar open" : "bar"} />
      </button>

      <nav className={menuOpen ? "navMenu open" : "navMenu"}>
        <Link to="/" className="navLink" onClick={closeMenu}>
          Home
        </Link>
        <Link to="/projects" className="navLink" onClick={closeMenu}>
          Projects
        </Link>
        <Link to="/additionals" className="navLink" onClick={closeMenu}>
          Additionals
        </Link>
        <Link to="/about" className="navLink" onClick={closeMenu}>
          About Me
        </Link>
      </nav>
    </header>
  );
}

export default Header;