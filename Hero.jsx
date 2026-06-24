import "./Hero.css";

function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero" id="home">
      {/* Perspective grid — the signature element */}
      <div className="hero-grid" aria-hidden="true"></div>

      {/* Red ambient glow */}
      <div className="hero-glow" aria-hidden="true"></div>

      <div className="hero-content">
        <p className="hero-eyebrow">Manning, SC · Open 24 / 7</p>

        <h1 className="hero-headline">
          Fuel Up.<br />
          <span className="hero-headline-accent">Fast.</span>
        </h1>

        <p className="hero-sub">
          Your neighborhood station — fuel, coffee, and convenience,<br />
          any hour of the day or night.
        </p>

        <div className="hero-actions">
          <button className="hero-btn hero-btn--primary" onClick={() => scrollTo("fuel-prices")}>
            Today's Prices
          </button>
          <button className="hero-btn hero-btn--outline" onClick={() => scrollTo("contact")}>
            Find Us
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
