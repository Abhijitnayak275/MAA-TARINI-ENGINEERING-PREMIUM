import {
  ShieldCheck,
  Handshake,
  Settings,
  Award
} from "lucide-react";

import Reveal from "../../../components/animations/Reveal";
import SectionHeading from "../../../components/common/SectionHeading";

const values = [
  {
    number: "01",
    title: "Quality",
    description:
      "Maintaining attention to workmanship, materials and project requirements.",
    icon: ShieldCheck
  },
  {
    number: "02",
    title: "Integrity",
    description:
      "Building professional relationships through transparency and responsibility.",
    icon: Handshake
  },
  {
    number: "03",
    title: "Precision",
    description:
      "Giving importance to accuracy, planning and technical requirements.",
    icon: Settings
  },
  {
    number: "04",
    title: "Commitment",
    description:
      "Approaching responsibilities with dedication and focus on execution.",
    icon: Award
  }
];

function OurValues() {
  return (
    <section className="section our-values-section">

      <div className="container">

        <SectionHeading
          eyebrow="WHAT WE BELIEVE IN"
          title="The Principles Behind<br />Every Project."
          description="The values that shape our approach to engineering and construction."
        />

        <div className="values-grid">

          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <Reveal key={value.number} delay={index * 0.12}>

                <div className="value-card">

                  <div className="value-card-top">
                    <span>{value.number}</span>
                    <Icon size={30} strokeWidth={1.4} />
                  </div>

                  <h3>{value.title}</h3>

                  <p>{value.description}</p>

                  <div className="value-card-bottom">
                    <span>OUR CORE VALUE</span>
                  </div>

                </div>

              </Reveal>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default OurValues;