import {
  ShieldCheck,
  Target,
  Settings,
  Users
} from "lucide-react";

import Reveal from "../../../components/animations/Reveal";
import SectionHeading from "../../../components/common/SectionHeading";

const reasons = [
  {
    number: "01",
    title: "Quality Focus",
    description:
      "Attention to materials, workmanship and execution requirements.",
    icon: ShieldCheck
  },
  {
    number: "02",
    title: "Practical Approach",
    description:
      "Solutions shaped around actual project needs and site conditions.",
    icon: Target
  },
  {
    number: "03",
    title: "Technical Execution",
    description:
      "A focus on precision, coordination and engineering requirements.",
    icon: Settings
  },
  {
    number: "04",
    title: "Project Coordination",
    description:
      "Clear communication and coordination throughout the work.",
    icon: Users
  }
];

function WhyChooseUs() {
  return (
    <section className="section why-section">
      <div className="container">

        <div className="why-heading">
          <SectionHeading
            eyebrow="WHY WORK WITH US"
            title="Built on Principles.<br />Driven by Execution."
            description="Our approach is guided by the fundamentals that matter in engineering and construction."
            light
          />
        </div>

        <div className="why-grid">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <Reveal key={reason.number} delay={index * 0.12}>
                <div className="why-card">

                  <div className="why-card-top">
                    <span>{reason.number}</span>
                    <Icon size={29} strokeWidth={1.4} />
                  </div>

                  <h3>{reason.title}</h3>

                  <p>{reason.description}</p>

                  <div className="why-card-line" />

                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="why-bottom">
          <span>OUR COMMITMENT</span>
          <p>
            Every requirement deserves thoughtful planning
            and responsible execution.
          </p>
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;