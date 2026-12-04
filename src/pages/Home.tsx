import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  MoveUpRight,
} from "lucide-react";
import { motion } from "framer-motion";

const capabilities = [
  {
    number: "01",
    title: "Industrial Fabrication",
    description:
      "Fabrication solutions designed to support industrial and infrastructure requirements.",
    image: "/images/services/fabrication.jpg",
  },
  {
    number: "02",
    title: "Irrigation Infrastructure",
    description:
      "Infrastructure solutions supporting water management and irrigation development.",
    image: "/images/services/irrigation.jpg",
  },
  {
    number: "03",
    title: "Civil Construction",
    description:
      "Construction services focused on practical execution and dependable quality.",
    image: "/images/services/construction.jpg",
  },
  {
    number: "04",
    title: "Engineering Solutions",
    description:
      "Engineering and structural support for project-specific requirements.",
    image: "/images/services/engineering.jpg",
  },
];

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="hero-image" />

        <div className="hero-overlay" />

        <div className="hero-content page-container">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow light-eyebrow">
              ENGINEERING · FABRICATION · CONSTRUCTION
            </span>

            <h1>
              Built on
              <br />
              <span>Engineering.</span>
              <br />
              Driven by
              <br />
              Purpose.
            </h1>

            <p>
              Delivering practical engineering, fabrication and construction
              solutions with a focus on quality and lasting value.
            </p>

            <div className="hero-actions">
              <Link to="/services" className="button button-orange">
                Explore Our Expertise <ArrowUpRight size={18} />
              </Link>

              <Link to="/contact" className="hero-text-link">
                Start a Project <ArrowRight size={17} />
              </Link>
            </div>
          </motion.div>

          <div className="hero-side-label">
            <span>ENGINEERING THE FUTURE</span>
            <span className="hero-line" />
            <span>01 — 05</span>
          </div>
        </div>

        <div className="hero-bottom page-container">
          <span>MAA TARINI ENGINEERING & CONSTRUCTION</span>
          <span>QUALITY IN EVERY DETAIL</span>
          <a href="#introduction">
            SCROLL TO EXPLORE <ArrowDown size={15} />
          </a>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro-section section-padding" id="introduction">
        <div className="page-container intro-grid">
          <div className="intro-left">
            <span className="eyebrow">01 / WHO WE ARE</span>

            <h2>
              Creating
              <br />
              <span>foundations</span>
              for progress.
            </h2>

            <div className="intro-image">
              <img
                src="/images/about-company.png"
                alt="Engineering and construction work"
              />
              <span>ENGINEERING WITH PURPOSE</span>
            </div>
          </div>

          <div className="intro-right">
            <span className="intro-symbol">MT.</span>

            <p className="intro-lead">
              Engineering is not just about building structures. It is about
              creating solutions that serve people, businesses and communities.
            </p>

            <p className="body-copy">
              MAA TARINI ENGINEERING & CONSTRUCTION focuses on fabrication,
              irrigation and construction-related work. Our approach is built
              around practical execution, attention to detail and a commitment
              to dependable project delivery.
            </p>

            <Link to="/about" className="underlined-link">
              Discover Our Company <ArrowUpRight size={18} />
            </Link>

            <div className="intro-note">
              <span>OUR APPROACH</span>
              <strong>Practical thinking. Responsible execution.</strong>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="capabilities-section section-padding">
        <div className="page-container">
          <div className="section-topline">
            <span className="eyebrow">02 / WHAT WE DO</span>
            <span className="section-side-text">OUR CORE CAPABILITIES</span>
          </div>

          <div className="capabilities-heading">
            <h2>
              Expertise that
              <br />
              <span>moves projects forward.</span>
            </h2>

            <p>
              A focused range of engineering and construction services
              developed around real project requirements.
            </p>
          </div>

          <div className="capability-list">
            {capabilities.map((item) => (
              <Link
                to="/services"
                className="capability-row"
                key={item.number}
              >
                <span className="capability-number">{item.number}</span>

                <div className="capability-title">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <div className="capability-preview">
                  <img src={item.image} alt={item.title} />
                </div>

                <span className="capability-arrow">
                  <ArrowUpRight />
                </span>
              </Link>
            ))}
          </div>

          <div className="capabilities-footer">
            <span>ENGINEERING SOLUTIONS FOR EVERY REQUIREMENT</span>
            <Link to="/services">
              View All Services <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECT */}
      <section className="featured-section">
        <div className="featured-image">
          <img
            src="/images/projects/project-1.jpg"
            alt="Engineering project showcase"
          />
        </div>

        <div className="featured-content">
          <span className="eyebrow light-eyebrow">03 / PROJECT SHOWCASE</span>

          <span className="featured-index">01</span>

          <h2>
            Every project
            <br />
            deserves
            <br />
            <span>precision.</span>
          </h2>

          <p>
            Explore our project portfolio and discover the work, capabilities
            and engineering approach behind each undertaking.
          </p>

          <Link to="/projects" className="button button-light">
            Explore Projects <MoveUpRight size={18} />
          </Link>
        </div>
      </section>

      {/* WHY US */}
      <section className="why-section section-padding">
        <div className="page-container">
          <div className="section-topline">
            <span className="eyebrow light-eyebrow">04 / WHY MAA TARINI</span>
            <span className="section-side-text">OUR COMMITMENT</span>
          </div>

          <div className="why-heading">
            <h2>
              Built around
              <br />
              <span>what matters.</span>
            </h2>
            <p>
              A responsible approach to engineering, project execution and
              professional relationships.
            </p>
          </div>

          <div className="why-grid">
            {[
              ["01", "Quality Focus", "Attention to workmanship and project requirements."],
              ["02", "Practical Execution", "Solutions guided by real-world project needs."],
              ["03", "Professional Approach", "Clear communication and responsible coordination."],
              ["04", "Long-Term Value", "A focus on dependable outcomes and lasting value."],
            ].map(([number, title, description]) => (
              <div className="why-item" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="home-cta">
        <div className="page-container home-cta-inner">
          <div>
            <span className="eyebrow">LET'S BUILD SOMETHING MEANINGFUL</span>
            <h2>
              Have a project
              <br />
              <span>in mind?</span>
            </h2>
          </div>

          <Link to="/contact" className="cta-circle">
            <ArrowUpRight size={34} />
          </Link>
        </div>
      </section>
    </main>
  );
}