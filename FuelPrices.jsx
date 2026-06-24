import { useState, useEffect } from "react";
import "./FuelPrices.css";

const DEFAULTS = { regular: "3.29", premium: "3.79", diesel: "3.59" };

const LABELS = {
  regular: { label: "Regular",  octane: "87" },
  premium: { label: "Premium",  octane: "93" },
  diesel:  { label: "Diesel",   octane: "—"  },
};

function FuelPrices() {
  const [prices, setPrices] = useState(DEFAULTS);

  useEffect(() => {
    const saved = localStorage.getItem("fuelPrices");
    if (saved) setPrices(JSON.parse(saved));
  }, []);

  return (
    <section id="fuel-prices" className="fuel-section">
      <p className="section-eyebrow">Updated Daily</p>
      <h2 className="section-heading">Today's Prices</h2>

      <div className="fuel-grid">
        {Object.entries(prices).map(([type, price]) => {
          const [dollars, cents] = price.split(".");
          const info = LABELS[type];
          return (
            <div className="fuel-card" key={type}>
              <div className="fuel-type-label">{info.label}</div>
              <div className="fuel-price">
                <span className="fuel-dollar">$</span>
                <span className="fuel-amount">{dollars}</span>
                <span className="fuel-cents">.{cents}</span>
              </div>
              <div className="fuel-octane">Octane {info.octane}</div>
              <div className="fuel-glow" aria-hidden="true"></div>
            </div>
          );
        })}
      </div>

      <p className="fuel-disclaimer">Prices subject to change. Cash price shown.</p>
    </section>
  );
}

export default FuelPrices;
