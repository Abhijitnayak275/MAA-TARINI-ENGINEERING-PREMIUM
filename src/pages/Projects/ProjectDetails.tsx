import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import PageLayout from "../../components/layout/PageLayout";
import { projectsData } from "../../data/projectsData";

const ProjectDetails = () => {
  const { id } = useParams();

  const project = projectsData.find((item) => item.id === id);

  if (!project) {
    return (
      <PageLayout>
        <section className="project-not-found">
          <span className="section-label">PROJECT NOT FOUND</span>
          <h1>This project could not be found.</h1>
          <Link to="/projects" className="project-back-link">
            <ArrowLeft size={17} /> Back to Projects
          </Link>
        </section>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <section className="project-detail-hero">
        <div className="container">
          <Link to="/projects" className="project-back-link">
            <ArrowLeft size={17} /> Back to Projects
          </Link>

          <div className="project-detail-heading">
            <div>
              <span className="section-label">
                PROJECT {project.number} / {project.category}
              </span>

              <h1>{project.title}</h1>
              <p>{project.location}</p>
            </div>
          </div>

          <div className="project-detail-image">
            <img src={project.image} alt={project.title} />
          </div>
        </div>
      </section>

      <section className="project-detail-overview">
        <div className="container project-overview-grid">
          <div>
            <span className="section-label">PROJECT OVERVIEW</span>
            <h2>
              Work with
              <br />
              <span>purpose and precision.</span>
            </h2>
          </div>

          <div>
            <p>{project.description}</p>

            <h3>Scope of Work</h3>

            <ul>
              {project.scope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="project-detail-cta">
        <div className="container">
          <span className="section-label">HAVE A SIMILAR REQUIREMENT?</span>

          <h2>
            Let's discuss
            <br />
            your next project.
          </h2>

          <Link to="/contact">
            Contact Us <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>
    </PageLayout>
  );
};

export default ProjectDetails;