import { ArrowRight } from "lucide-react";

import Reveal from "../../../components/animations/Reveal";
import SectionHeading from "../../../components/common/SectionHeading";

const steps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We begin by understanding the project requirements, scope and expectations."
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We consider the technical requirements, resources and execution approach."
  },
  {
    number: "03",
    title: "Execute",
    description:
      "The work progresses with attention to coordination and quality."
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "We work towards completing the agreed scope and project requirements."
  }
];

function WorkProcess() {
  return (
    <section className="section process-section">
      <div className="container">

        <SectionHeading
          eyebrow="HOW WE WORK"
          title="From Requirement<br />to Execution."
          description="A structured approach helps keep engineering and construction work organized."
        />

        <div className="process-grid">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.12}>
              <div className="process-card">

                <div className="process-number">
                  {step.number}
                </div>

                <div className="process-line">
                  <span />
                  {index !== steps.length - 1 && (
                    <ArrowRight size={18} />
                  )}
                </div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>

              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WorkProcess;