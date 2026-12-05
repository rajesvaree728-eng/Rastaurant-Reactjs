import { services } from "../data/service";
import ServiceCard from "./servicecard";

function Services(){
    return (
        <section className="services">
            <h2>Coffee Services We Offer</h2>
<div className="services-grid">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
          />))}
        </div>
        </section>
    )
}
export default Services;