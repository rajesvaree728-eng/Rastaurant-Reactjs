const galleryImages = [
  {
    id: 1,
    image:
      "/images/1c.jpg",
      price:"$5.00",
      badgeColor:"#d9e2ff",
      title: "CLASSIC BLACK",
      p:"Bold, crisp, and deeply refreshing",
      featured:false,
  },
  {
    id: 2,
    image:
      "/images/2c.jpg",
      price: "$5.50",
      badgeColor: "#f7a8b8", // Soft pink
      title: "CARAMEL FLAVOUR",
      p:"Rich, velvety, and irresistibly sweet",
          featured: true,

  },
  {
    id: 3,
    image: "/images/3c.jpg",
    price: "$5.50",
    badgeColor: "#d9e2ff",
    title: "VANILLA FLAVOUR",
    p: "Espresso · Vanilla · Cold Foam",
    featured: false,

  },
  {
    id: 4,
    image: "/images/4c.jpg",
    price: "$5.50",
    badgeColor: "#f7a8b8",
    title: "HAZELNUT FLAVOUR",
    p: "Espresso · Hazelnut · Silky Milk",
    featured: false,
  },
];

function Gallery() {
  return (
    <>
    <section className="gallery" id="gallery">
      <div className="section-heading">
        <p className="subtitle">OUR BLENDS</p>
        <h2>Signature Coffee Flavours</h2>
      </div>

      <div className="gallery-grid">
        {galleryImages.map((item) => (
          <div className={item.featured ? "gallery-card featured" : "gallery-card"}
            key={item.id}>
            <img src={item.image} alt={item.title} />
             <div
              className="price-badge"
              style={{ backgroundColor: item.badgeColor }}
            >
              <span>STARTING AT</span>
              <strong>{item.price}</strong>
            </div>
            <h3>{item.title}</h3>
            <p>{item.p}</p>
             {item.featured && (
              <div className="featured-options">
                <div className="size-selector">
                  <span>S</span>
                  <span className="active">M</span>
                  <span>L</span>
                </div>

                <div className="temp-meter">
                  <small>Hot</small>
                  <div className="temp-bars">
                    <i className="filled"></i>
                    <i className="filled"></i>
                    <i className="filled"></i>
                    <i className="filled"></i>
                    <i></i>
                  </div>
                  <small>Cold</small>
                </div>
              </div>
            )}
            <button>ADD TO CART 🫘</button>
          </div>
        ))}
      </div>
    </section>
    </>
  );
}

export default Gallery;