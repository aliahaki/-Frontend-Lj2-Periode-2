import { useState } from "react";

function Navbar() {
  // Mobiel menu openen en sluiten
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { naam: "Home", id: "home" },
    { naam: "Over mij", id: "over-mij" },
    { naam: "Vaardigheden", id: "vaardigheden" },
    { naam: "Projecten", id: "projecten" },
    { naam: "Ervaring", id: "ervaring" },
    { naam: "Contact", id: "contact" },
  ];

  return (
    <header className="site-header">
      <nav className="container navbar navbar-expand-lg">
        {/* Logo */}
        <a className="navbar-brand brand" href="#home">
          alia<span>.</span>
        </a>

        {/* Mobiel menu */}
        <button
          className="navbar-toggler"
          type="button"
          aria-label="Menu openen of sluiten"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i className={menuOpen ? "bi bi-x-lg" : "bi bi-list"}></i>
        </button>

        {/* Navigatielinks */}
        <div className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}>
          <ul className="navbar-nav mx-auto">
            {links.map((link) => (
              <li className="nav-item" key={link.id}>
                <a
                  className="nav-link"
                  href={`#${link.id}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.naam}
                </a>
              </li>
            ))}
          </ul>

          {/* Beschikbaarheid */}
          <a href="#contact" className="availability">
            <span className="status-dot"></span>
            Open voor stage
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
