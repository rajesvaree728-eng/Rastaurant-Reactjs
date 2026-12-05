function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-grid">
        {/* Top-Left Cream Location Card */}
        <div className="contact-card location-card">
          <p className="card-eyebrow">Raya's Cafe Zone is here</p>
          <span>📍</span>
          <h3>OUR LOCATION</h3>
          <p>Add your Hotel address here.</p>
        </div>

        {/* Top-Right Vertical Periwinkle Contact Pill */}
        <a href="tel:+910000000000" className="contact-card hello-card">
          <span>✉️</span>
          <h3>SAY HELLO</h3>
          <p>Add your contact number here.</p>
        </a>

        {/* Bottom-Wide Yellow Opening Hours Banner */}
        <div className="contact-card hours-card">
          <p className="card-eyebrow">See you there</p>
          <span>📌</span>
          <h3>OPENING HOURS</h3>
          <p>MONDAY — SATURDAY · 10:00 AM — 08:00 PM</p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
