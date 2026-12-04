import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/animations/Reveal";

function CompanyOverview() {
  return (
    <section className="section company-overview">
      <div className="container">

        <div className="company-overview-grid">

          <Reveal direction="left">
            <div className="company-overview-image">

              <img
                src="/images/hero/hero-about.png"
                alt="Engineering and construction operations"
              />

              <div className="company-image-label">
                <span>ENGINEERING</span>
                <span>01 / COMPANY</span>
              </div>

            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="company-overview-content">

              <span className="eyebrow">
                WHO WE ARE
              </span>

              <h2 className="section-title">
                A Focus on
                <br />
                <span className="text-accent">Engineering</span>
                Excellence.
              </h2>

              <p className="company-overview-lead">
                Practical engineering. Responsible execution.
                A commitment to quality.
              </p>

              <p className="section-description">
                Maa Tarini Engineering & Construction focuses
                on delivering engineering and construction
                solutions across fabrication, structural
                erection, irrigation and construction work.
              </p>

              <p className="section-description">
                Our approach emphasizes understanding project
                requirements, planning the work carefully and
                maintaining attention to quality and coordination
                throughout execution.
              </p>

              <Link to="/services" className="text-link">
                Explore Our Capabilities
                <ArrowUpRight size={19} />
              </Link>

            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
}

export default CompanyOverview;