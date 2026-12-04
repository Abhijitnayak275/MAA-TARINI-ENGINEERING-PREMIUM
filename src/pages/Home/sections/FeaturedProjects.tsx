import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { projectsData } from "../../../data/projectsData";
import Reveal from "../../../components/animations/Reveal";
import SectionHeading from "../../../components/common/SectionHeading";

function FeaturedProjects() {
  const featured = projectsData.slice(0, 3);

  return (
    <section className="section projects-section">
      <div className="container">

        <div className="projects-heading-row">
          <SectionHeading
            eyebrow="SELECTED WORK"
            title="Work That Reflects<br />Our Capabilities."
            description="Explore examples of the engineering and construction work represented in our portfolio."
          />

          <Link to="/projects" className="projects-view-link">
            View All Projects
            <ArrowUpRight size={19} />
          </Link>
        </div>

        <div className="featured-projects-grid">
          {featured.map((project, index) => (
            <Reveal
              key={project.id}
              delay={index * 0.15}
            >
              <Link
                to={`/projects/${project.id}`}
                className={`featured-project-card project-card-${index + 1}`}
              >
                <div className="featured-project-image">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                  />

                  <div className="project-image-overlay" />

                  <span className="project-number">
                    {project.number}
                  </span>

                  <div className="project-arrow">
                    <ArrowUpRight size={23} />
                  </div>
                </div>

                <div className="featured-project-info">
                  <span>{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.location}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FeaturedProjects;