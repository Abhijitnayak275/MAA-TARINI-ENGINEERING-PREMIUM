import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Project Showcase One",
    category: "Engineering & Construction",
    image: "/images/projects/project-1.jpg",
    size: "project-large",
  },
  {
    number: "02",
    title: "Project Showcase Two",
    category: "Fabrication",
    image: "/images/projects/project-2.jpg",
    size: "project-small",
  },
  {
    number: "03",
    title: "Project Showcase Three",
    category: "Infrastructure",
    image: "/images/projects/project-3.jpg",
    size: "project-small",
  },
  {
    number: "04",
    title: "Project Showcase Four",
    category: "Construction",
    image: "/images/projects/project-4.jpg",
    size: "project-large",
  },
];

export default function Projects() {
  return (
    <main className="inner-page">
      <section className="inner-hero projects-hero">
        <div className="page-container">
          <span className="eyebrow">OUR WORK / 03</span>
          <h1>
            Work that
            <br />
            speaks through <span>execution.</span>
          </h1>
          <p>
            A look at our engineering and construction project portfolio.
          </p>
        </div>
      </section>

      <section className="projects-section section-padding">
        <div className="page-container">
          <div className="projects-intro">
            <span className="eyebrow">PROJECT PORTFOLIO</span>
            <p>
              Every project has its own requirements. Our approach begins with
              understanding the scope and focusing on the details that matter.
            </p>
          </div>

          <div className="project-gallery">
            {projects.map((project) => (
              <article
                className={`project-item ${project.size}`}
                key={project.number}
              >
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                  <span className="project-number">{project.number}</span>
                  <span className="project-open">
                    <ArrowUpRight size={22} />
                  </span>
                </div>

                <div className="project-info">
                  <div>
                    <span>{project.category}</span>
                    <h3>{project.title}</h3>
                  </div>
                  <span className="project-info-arrow">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-cta">
        <div className="page-container">
          <span className="eyebrow light-eyebrow">YOUR PROJECT COULD BE NEXT</span>
          <h2>
            Let's create
            <br />
            something <span>lasting.</span>
          </h2>
          <Link to="/contact" className="button button-light">
            Start a Conversation <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}