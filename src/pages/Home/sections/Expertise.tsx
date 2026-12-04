import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { servicesData } from "../../../data/servicesData";
import Reveal from "../../../components/animations/Reveal";
import SectionHeading from "../../../components/common/SectionHeading";

function Expertise() {
  return (
    <section className="section expertise-section">
      <div className="container">

        <div className="expertise-heading-row">
          <SectionHeading
            eyebrow="WHAT WE DO"
            title="Our Areas of<br />Expertise."
            description="Integrated engineering and construction capabilities for industrial and infrastructure requirements."
          />

          <Link to="/services" className="expertise-view-link">
            Explore All Services
            <ArrowUpRight size={19} />
          </Link>
        </div>

        <div className="expertise-grid">
          {servicesData.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal key={service.id} delay={index * 0.1}>
                <Link
                  to="/services"
                  className="expertise-card"
                >
                  <div className="expertise-card-top">
                    <span>{service.number}</span>
                    <Icon size={30} strokeWidth={1.4} />
                  </div>

                  <div className="expertise-card-content">
                    <span>{service.subtitle}</span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>

                  <div className="expertise-card-bottom">
                    <span>EXPLORE SERVICE</span>
                    <ArrowUpRight size={20} />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Expertise;