import "./Location.css";

function Location() {
  const address = "2228 Oak Grove Church Rd, Manning, SC 29102";
  const mapEmbedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=15&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;

  return (
    <section className="location-section">
      <div className="location-content">
        <p className="section-eyebrow">Find Us</p>
        <h2>Visit Our Location</h2>

        <div className="location-details">
          <p>📍 2228 Oak Grove Church Rd, Manning, SC 29102</p>
          <p>📞 (803) 473-4000</p>
          <p>🕒 Open 24 Hours · Every Day</p>
        </div>

        <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="location-btn">
          Get Directions
        </a>
      </div>

      <div className="map-embed">
        <iframe
          title="FastBreak Gas Station Location"
          src={mapEmbedSrc}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </section>
  );
}

export default Location;
