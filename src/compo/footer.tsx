function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <h2>
            Raya's <span>Coffee Zone</span>
          </h2>

          <p>
            Coffee, confidence and Health in every experience.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#services">Blends</a>
          <a href="#gallery">Offer</a>
          <a href="#about">pages</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-links">
          <h3>Follow Us</h3>

          <a href="https://instagram.com/" target="_blank" rel="noreferrer">
            Instagram
          </a>

          <a href="https://facebook.com/" target="_blank" rel="noreferrer">
            Facebook
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Raya's Cafe Zone.
          All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;