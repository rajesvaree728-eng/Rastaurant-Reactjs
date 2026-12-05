function About() {
  return (
    <section className="about" id="about">
      <div className="about-image">
        <img
          src="/images/3c.jpg"
          alt="coffee"
        />
      </div>

      <div className="about-content">
        <p className="subtitle">ABOUT OUR Dinings</p>

        <h2>SIMPLE INGREDIENTS.</h2>

        <p>
          From carefully chosen beans to the final pour, every step is intentional-simple ingredients, thoughtfull carft, and a little patience in every cup.
        </p>

        <a href="#contact" className="primary-button">
          Know More
        </a>
      </div>
    </section>
  );
}

export default About;