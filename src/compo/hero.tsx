function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="subtitle">WELCOME TO RAYA'S CAFE ZONE</p>

        <h1>
          GOOD COFFEE.
          <br />
          BETTER MOMENTS.
        </h1>

        <p>
          Rich, smooth, and freshly roasted coffee, crafted from carefully selected beans to make every moment more enjoyable.
        </p>

        <a href="#booking" className="primary-button">
          ORDER COFEE 🫘
        </a>

        <div className="hero-rating">
          <span>22★</span>
          <p>Flavours</p>
            <span>12k+</span>
          <p>Customer</p>
            <span>75★</span>
          <p>Products</p>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="/images/hero-bg.jpg"
          alt="Modern dinings room interior"
        />
      </div>
    </section>
  );
}

export default Hero;