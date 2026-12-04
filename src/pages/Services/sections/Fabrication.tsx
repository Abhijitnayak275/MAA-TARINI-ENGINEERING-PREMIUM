import Reveal from "../../../components/animations/Reveal";

const Fabrication = () => {
  return (
    <section className="service-detail-section" id="fabrication">
      <div className="container service-detail-grid">
        <Reveal>
          <div className="service-detail-image">
            <img
              src="/images/services/fabrication-01.png"
              alt="Industrial fabrication work"
            />
            <span className="service-image-number">01 / 04</span>
          </div>
        </Reveal>

        <Reveal>
          <div className="service-detail-content">
            <span className="section-label">01 — OUR SERVICES</span>

            <h2>Fabrication</h2>

            <p className="service-lead">
              Fabrication solutions focused on accuracy, strength and
              practical project requirements.
            </p>

            <p className="service-description">
              We undertake fabrication work with attention to material
              selection, measurements, workmanship and finishing. Our
              approach focuses on delivering components that meet the
              functional and structural requirements of each project.
            </p>

            <div className="service-feature-list">
              <span>Structural fabrication</span>
              <span>Steel fabrication</span>
              <span>Custom metal work</span>
              <span>Fabrication support</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Fabrication;