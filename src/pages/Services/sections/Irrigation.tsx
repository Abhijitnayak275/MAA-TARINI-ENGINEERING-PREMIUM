import Reveal from "../../../components/animations/Reveal";

const Irrigation = () => {
  return (
    <section className="service-detail-section" id="irrigation">
      <div className="container service-detail-grid">
        <Reveal>
          <div className="service-detail-image">
            <img
              src="/images/services/irrigation-02.png"
              alt="Irrigation infrastructure work"
            />
            <span className="service-image-number">03 / 04</span>
          </div>
        </Reveal>

        <Reveal>
          <div className="service-detail-content">
            <span className="section-label">03 — OUR SERVICES</span>

            <h2>Irrigation</h2>

            <p className="service-lead">
              Infrastructure solutions designed to support effective water
              management and irrigation requirements.
            </p>

            <p className="service-description">
              We undertake irrigation-related work based on project
              specifications and site requirements. Our focus is on practical
              execution, coordination and dependable infrastructure work.
            </p>

            <div className="service-feature-list">
              <span>Irrigation infrastructure</span>
              <span>Water distribution work</span>
              <span>Pipeline-related work</span>
              <span>Site development support</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Irrigation;