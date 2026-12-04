import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

interface Props {
  icon: React.ReactNode;
  title: string;
  description: string;
  image: string;
}

const ServiceCard = ({ icon, title, description, image }: Props) => {
  return (
    <article className="service-card">
      <div className="service-image">
        <img src={image} alt={title} loading="lazy" />
        <div className="service-icon">{icon}</div>
      </div>

      <div className="service-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <Link to="/contact" className="text-link">
          Enquire Now <ArrowUpRight size={17} />
        </Link>
      </div>
    </article>
  );
};

export default ServiceCard;