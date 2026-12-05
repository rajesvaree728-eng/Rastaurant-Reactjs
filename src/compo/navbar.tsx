import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    "STORY",
    "BLENDS",
    "OFFER",
    "CONTACT",
    "PAGES",
  ];

  return (
    <header className="navbar">
      <a href="#home" className="logo">
        Raya's <span>Cafe's Zone</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        ☰
      </button>

      <nav className={menuOpen ? "nav-links active" : "nav-links"}>
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={() => setMenuOpen(false)}
          >
            {link}
          </a>
        ))}
      </nav>

      <a href="#booking" className="nav-button">
        Book ☕
      </a>
    </header>
  );
}

export default Navbar;