import "./Footer.css";

function Footer() {
  const handleLinkClick = (id) => {
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>FastBreak</h2>
          <p>Your trusted neighborhood station — fuel, food, and convenience 24/7 in Manning, SC.</p>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>
          <ul>
            <li onClick={() => handleLinkClick("home")}>Home</li>
            <li onClick={() => handleLinkClick("services")}>Services</li>
            <li onClick={() => handleLinkClick("fuel-prices")}>Fuel Prices</li>
            <li onClick={() => handleLinkClick("contact")}>Contact</li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Contact</h3>
          <p>2228 Oak Grove Church Rd</p>
          <p>Manning, SC 29102</p>
          <p>(803) 473-4000</p>
          <p>Open 24 Hours</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 FastBreak Independent Gas Station. All Rights Reserved.</p>
        <a href="/admin" className="footer-admin-link">Owner Login</a>
      </div>
    </footer>
  );
}

export default Footer;
