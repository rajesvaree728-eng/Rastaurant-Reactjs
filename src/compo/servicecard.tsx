import type { Service } from "../types";

interface Props{
    service:Service;
}
function ServiceCard({service}:Props){
    return  (
        <article className="service-card">
            <span>{service.icon}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
        </article>
    )
}
export default ServiceCard;