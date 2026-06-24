import { useState } from "react";
import "./Navbar.css";
import logo from "../assets/FastBreak_logo.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (id) => {
    setMenuOpen(false);

    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="navbar">
      <div className="brand">
        <img
          src={logo}
          alt="FastBreak Logo"
          className="logo-image"
        />

        <div>
          <h2 className="logo">Independent Gas Station </h2>
        </div>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li onClick={() => handleNavClick("home")}>Home</li>
        <li onClick={() => handleNavClick("services")}>Services</li>
        <li onClick={() => handleNavClick("fuel-prices")}>Fuel Prices</li>
        <li onClick={() => handleNavClick("contact")}>Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;
