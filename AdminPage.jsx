import { useState, useEffect } from "react";
import "./AdminPage.css";

const ADMIN_PASSWORD = "fastbreak2026";

const DEFAULTS = {
  regular: "3.29",
  premium: "3.79",
  diesel: "3.59",
};

function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [error, setError] = useState("");
  const [prices, setPrices] = useState(DEFAULTS);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("fuelPrices");
    if (stored) {
      setPrices(JSON.parse(stored));
    }
  }, []);

  const handleLogin = () => {
    if (passwordInput === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setError("");
    } else {
      setError("Incorrect password. Please try again.");
    }
  };

  const handleSave = () => {
    localStorage.setItem("fuelPrices", JSON.stringify(prices));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (!authenticated) {
    return (
      <div className="admin-login">
        <div className="admin-login-card">
          <h2>Admin Login</h2>
          <p>Enter your password to manage fuel prices.</p>

          <input
            type="password"
            placeholder="Password"
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            className="admin-input"
          />

          {error && <p className="admin-error">{error}</p>}

          <button onClick={handleLogin} className="admin-btn">
            Log In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Fuel Price Manager</h1>
        <p>Update prices below. Changes appear on the site immediately after saving.</p>
      </div>

      <div className="admin-cards">
        {["regular", "premium", "diesel"].map((type) => (
          <div className="admin-card" key={type}>
            <h3>{type.charAt(0).toUpperCase() + type.slice(1)}</h3>
            <div className="admin-price-input">
              <span className="dollar-sign">$</span>
              <input
                type="number"
                step="0.01"
                min="0"
                value={prices[type]}
                onChange={(e) =>
                  setPrices({ ...prices, [type]: e.target.value })
                }
                className="admin-input price-field"
              />
            </div>
          </div>
        ))}
      </div>

      <button onClick={handleSave} className="admin-btn save-btn">
        {saved ? "✅ Saved!" : "Save Prices"}
      </button>

      <a href="/" className="admin-back">← Back to site</a>
    </div>
  );
}

export default AdminPage;
