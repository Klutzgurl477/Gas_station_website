import "./Services.css";

const services = [
  { icon: "⛽", title: "Fuel Pumps",        description: "Regular, Premium, and Diesel fuel available around the clock." },
  { icon: "🏪", title: "Convenience Store", description: "Snacks, drinks, groceries, and travel essentials." },
  { icon: "☕", title: "Fresh Coffee",      description: "Premium coffee and hot beverages served daily." },
  { icon: "🛞", title: "Air & Vacuum",      description: "Free air pumps and vacuum stations on-site." },
];

function ServiceCard({ service }) {
  const handleMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 20;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -20;
    card.style.transform = `perspective(800px) rotateY(${x}deg) rotateX(${y}deg) translateY(-8px)`;
  };

  const handleLeave = (e) => {
    e.currentTarget.style.transform = "";
  };

  return (
    <div
      className="service-card"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="service-icon">{service.icon}</div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <div className="card-shine" aria-hidden="true"></div>
    </div>
  );
}

function Services() {
  return (
    <section className="services-section" id="services">
      <p className="section-eyebrow">What We Offer</p>
      <h2 className="section-heading">Our Services</h2>

      <div className="services-grid">
        {services.map((s) => (
          <ServiceCard key={s.title} service={s} />
        ))}
      </div>
    </section>
  );
}

export default Services;
