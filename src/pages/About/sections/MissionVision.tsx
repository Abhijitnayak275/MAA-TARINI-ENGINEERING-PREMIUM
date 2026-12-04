import { Eye, Target } from "lucide-react";

import Reveal from "../../../components/animations/Reveal";

function MissionVision() {
  return (
    <section className="section mission-vision-section">
      <div className="container">

        <div className="mission-vision-heading">

          <span className="eyebrow">
            OUR DIRECTION
          </span>

          <h2 className="section-title">
            What Guides
            <br />
            <span className="text-accent">Our Work.</span>
          </h2>

        </div>

        <div className="mission-vision-grid">

          <Reveal direction="left">
            <div className="mission-card">

              <div className="mission-icon">
                <Target size={32} strokeWidth={1.4} />
              </div>

              <span className="mission-number">01 / MISSION</span>

              <h3>Our Mission</h3>

              <p>
                To approach every engineering and construction
                requirement with practical planning, quality
                workmanship and responsible execution.
              </p>

              <div className="mission-card-line" />

            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="vision-card">

              <div className="mission-icon">
                <Eye size={32} strokeWidth={1.4} />
              </div>

              <span className="mission-number">02 / VISION</span>

              <h3>Our Vision</h3>

              <p>
                To develop as a dependable engineering and
                construction partner through consistent work,
                continuous improvement and strong professional
                relationships.
              </p>

              <div className="mission-card-line" />

            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
}

export default MissionVision;