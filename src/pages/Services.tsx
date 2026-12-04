import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Industrial Fabrication",
    description:
      "Fabrication work supporting industrial requirements, structural applications and project-specific needs. Our focus is on understanding specifications and delivering work with attention to detail.",
    image: "/images/services/fabrication-02.png",
    label: "FABRICATION",
  },
  {
    number: "02",
    title: "Irrigation Infrastructure",
    description:
      "Irrigation-related infrastructure solutions designed around project requirements, practical implementation and dependable execution.",
    image: "/images/services/irrigation-01.png",
    label: "IRRIGATION",
  },
  {
    number: "03",
    title: "Civil Construction",
    description:
      "Construction-related services with an emphasis on project coordination, quality workmanship and responsible execution.",
    image: "/images/services/construction-02.png",
    label: "CONSTRUCTION",
  },
  {
    number: "04",
    title: "Engineering Solutions",
    description:
      "Engineering and structural support tailored to the requirements and scope of individual projects.",
    image: "/images/services/engineering-02.png",
    label: "ENGINEERING",
  },
];

export default function Services() {
  return (
    <main className="inner-page">
      <section className="inner-hero services-hero">
        <div className="page-container">
          <span className="eyebrow">OUR EXPERTISE / 02</span>
          <h1>
            Capabilities
            <br />
            built for <span>progress.</span>
          </h1>
          <p>
            Engineering and construction services shaped around project needs.
          </p>
        </div>
      </section>

      <section className="services-intro section-padding">
        <div className="page-container services-intro-grid">
          <span className="eyebrow">WHAT WE BRING</span>
          <h2>
            The right expertise.
            <br />
            The right approach.
            <br />
            <span>One project at a time.</span>
          </h2>
        </div>
      </section>

      <section className="service-details">
        {services.map((service, index) => (
          <article
            className={`service-detail ${index % 2 ? "reverse" : ""}`}
            key={service.number}
          >
            <div className="service-detail-image">
              <img src={service.image} alt={service.title} />
              <span>{service.label}</span>
            </div>

            <div className="service-detail-content">
              <span className="eyebrow">SERVICE {service.number}</span>
              <h2>{service.title}</h2>
              <p>{service.description}</p>

              <Link to="/contact" className="underlined-link">
                Discuss Your Requirement <ArrowUpRight size={18} />
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="services-bottom section-padding">
        <div className="page-container">
          <span className="eyebrow">HAVE A REQUIREMENT?</span>
          <h2>
            Let's find the
            <br />
            right <span>solution.</span>
          </h2>
          <Link to="/contact" className="button button-orange">
            Enquire Now <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}