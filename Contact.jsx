import "./Contact.css";

const details = [
  { icon: "📍", title: "Address",  lines: ["2228 Oak Grove Church Rd", "Manning, SC 29102"] },
  { icon: "📞", title: "Phone",    lines: ["(803) 473-4000"] },
  { icon: "🕒", title: "Hours",    lines: ["Open 24 Hours", "Every Day of the Year"] },
];

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <p className="section-eyebrow">Get In Touch</p>
      <h2 className="section-heading">Contact Us</h2>

      <div className="contact-grid">
        {details.map((d) => (
          <div className="contact-card" key={d.title}>
            <div className="contact-icon">{d.icon}</div>
            <h3>{d.title}</h3>
            {d.lines.map((line) => <p key={line}>{line}</p>)}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Contact;
