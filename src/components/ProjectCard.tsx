import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

interface Props {
  title: string;
  category: string;
  image: string;
}

const ProjectCard = ({ title, category, image }: Props) => {
  return (
    <article className="project-card">
      <div className="project-image">
        <img src={image} alt={title} loading="lazy" />

        <Link to="/contact" className="project-arrow" aria-label={`Enquire about ${title}`}>
          <ArrowUpRight />
        </Link>
      </div>

      <div className="project-info">
        <span>{category}</span>
        <h3>{title}</h3>
      </div>
    </article>
  );
};

export default ProjectCard;