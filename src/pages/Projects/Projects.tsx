import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import PageLayout from "../../components/layout/PageLayout";
import PageBanner from "../../components/common/PageBanner";
import Reveal from "../../components/animations/Reveal";
import { projectsData } from "../../data/projectsData";

const categories = [
  "All",
  "Fabrication",
  "Erection",
  "Irrigation",
  "Construction",
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projectsData;

    return projectsData.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <PageLayout>
      <PageBanner
        eyebrow="OUR WORK"
        title="Projects & Experience"
        description="Explore our areas of work across fabrication, erection, irrigation and construction."
        image="/images/hero/hero-about.png"
      />

      <section className="projects-intro">
        <div className="container projects-intro-grid">
          <span className="section-label">SELECTED WORK / 01</span>

          <div>
            <h2>
              Built through
              <br />
              <span>planning and precision.</span>
            </h2>

            <p>
              Every project has its own requirements. Our approach is to
              understand the scope, coordinate the work and focus on
              dependable execution.
            </p>
          </div>
        </div>
      </section>

      <section className="projects-gallery-section">
        <div className="container">
          <div className="projects-gallery-heading">
            <div>
              <span className="section-label">PROJECT PORTFOLIO</span>
              <h2>Our Work</h2>
            </div>

            <span className="projects-count">
              {filteredProjects.length.toString().padStart(2, "0")} PROJECTS
            </span>
          </div>

          <div className="project-filters">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  activeCategory === category ? "active" : ""
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <Reveal key={project.id}>
                <Link
                  to={`/projects/${project.id}`}
                  className={`project-card ${
                    index % 3 === 1 ? "project-card-offset" : ""
                  }`}
                >
                  <div className="project-card-image">
                    <img src={project.image} alt={project.title} />

                    <span className="project-card-number">
                      {project.number}
                    </span>

                    <span className="project-card-arrow">
                      <ArrowUpRight size={22} />
                    </span>
                  </div>

                  <div className="project-card-info">
                    <div>
                      <span>{project.category}</span>
                      <h3>{project.title}</h3>
                      <p>{project.location}</p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-cta">
        <div className="container projects-cta-inner">
          <div>
            <span className="section-label">LET'S WORK TOGETHER</span>
            <h2>
              Have a project
              <br />
              <span>to discuss?</span>
            </h2>
          </div>

          <Link to="/contact" className="projects-cta-button">
            Start a Conversation <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>
    </PageLayout>
  );
};

export default Projects;