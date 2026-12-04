import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <main className="inner-page">
      <section className="inner-hero">
        <div className="page-container">
          <span className="eyebrow">THE COMPANY / 01</span>
          <h1>
            Engineering
            <br />
            with <span>intention.</span>
          </h1>
          <p>
            A practical approach to fabrication, irrigation and construction
            solutions.
          </p>
        </div>
      </section>

      <section className="about-story section-padding">
        <div className="page-container about-story-grid">
          <div>
            <span className="eyebrow">OUR STORY</span>
            <h2>
              A commitment
              <br />
              to doing things
              <br />
              <span>the right way.</span>
            </h2>
          </div>

          <div className="about-story-content">
            <img
              src="/images/hero/hero-about.png."
              alt="Engineering company"
            />

            <p className="intro-lead">
              Good engineering begins with understanding the requirement and
              ends with responsible execution.
            </p>

            <p className="body-copy">
              MAA TARINI ENGINEERING & CONSTRUCTION works across engineering
              and construction-related activities, with an emphasis on
              fabrication, irrigation and project requirements.
            </p>

            <p className="body-copy">
              We believe that every project deserves careful planning,
              attention to quality and a professional approach from beginning
              to completion.
            </p>
          </div>
        </div>
      </section>

      <section className="mission-section">
        <div className="page-container mission-grid">
          <div>
            <span className="eyebrow light-eyebrow">OUR MISSION</span>
            <h2>Delivering dependable solutions through quality and commitment.</h2>
            <p>
              To approach every assignment with practical thinking,
              responsible execution and a focus on client requirements.
            </p>
          </div>

          <div>
            <span className="eyebrow light-eyebrow">OUR VISION</span>
            <h2>Building lasting value through engineering excellence.</h2>
            <p>
              To grow as a trusted engineering and construction partner through
              consistent work and professional relationships.
            </p>
          </div>
        </div>
      </section>

      <section className="philosophy-section section-padding">
        <div className="page-container philosophy-grid">
          <span className="eyebrow">OUR PHILOSOPHY</span>
          <div>
            <h2>
              Strong work.
              <br />
              Clear commitments.
              <br />
              <span>Lasting value.</span>
            </h2>
            <Link to="/contact" className="underlined-link">
              Work With Us <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}