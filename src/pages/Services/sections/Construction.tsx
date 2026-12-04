import Reveal from "../../../components/animations/Reveal";

const Construction = () => {
  return (
    <section className="service-detail-section service-detail-reverse" id="construction">
      <div className="container service-detail-grid">
        <Reveal>
          <div className="service-detail-image">
            <img
              src="/images/services/construction-01.png"
              alt="Construction and infrastructure work"
            />
            <span className="service-image-number">04 / 04</span>
          </div>
        </Reveal>

        <Reveal>
          <div className="service-detail-content">
            <span className="section-label">04 — OUR SERVICES</span>

            <h2>Construction</h2>

            <p className="service-lead">
              Construction work approached with planning, coordination and
              attention to execution quality.
            </p>

            <p className="service-description">
              We undertake construction-related work according to project
              requirements, focusing on practical solutions, site
              coordination and quality workmanship.
            </p>

            <div className="service-feature-list">
              <span>Civil construction</span>
              <span>Infrastructure work</span>
              <span>Site development</span>
              <span>Project execution support</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Construction;