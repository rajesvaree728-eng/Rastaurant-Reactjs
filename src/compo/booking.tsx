import { useState } from "react";

function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
  });

  const [message, setMessage] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMessage(
      `Thank you ${formData.name}! Your appointment request has been received.`
    );

    setFormData({
      name: "",
      phone: "",
      service: "",
      date: "",
    });
  }

  return (
    <section className="booking" id="booking">
      <div className="booking-content">
        <p className="subtitle">BOOK YOUR COFFEE</p>

        <h2>Let's Make You Feel Serving</h2>

        <p>
          Schedule your Date Coffee and enjoy a
          personalized Coffee experience.
        </p>
      </div>

      <form className="booking-form" onSubmit={handleSubmit}>
        <h3>Book An Table</h3>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          pattern="[0-9]{10}"
          title="Enter a 10-digit phone number"
          required
        />


        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          min={new Date().toISOString().split("T")[0]}
          required
        />

        <button type="submit" className="primary-button">
          Submit 
        </button>

        {message && <p className="success-message">{message}</p>}
      </form>
    </section>
  );
}

export default Booking;