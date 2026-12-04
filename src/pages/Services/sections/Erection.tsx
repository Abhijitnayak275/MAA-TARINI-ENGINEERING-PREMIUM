import Reveal from "../../../components/animations/Reveal";

const Erection = () => {
  return (
    <section className="service-detail-section service-detail-reverse" id="erection">
      <div className="container service-detail-grid">
        <Reveal>
          <div className="service-detail-image">
            <img
              src="/images/services/erection-01.png"
              alt="Industrial structural erection work"
            />
            <span className="service-image-number">02 / 04</span>
          </div>
        </Reveal>

        <Reveal>
          <div className="service-detail-content">
            <span className="section-label">02 — OUR SERVICES</span>

            <h2>Erection</h2>

            <p className="service-lead">
              Reliable erection work with a focus on proper alignment,
              structural stability and execution.
            </p>

            <p className="service-description">
              We provide erection services for structural and fabricated
              components, with attention to site conditions, installation
              requirements and coordination throughout the work.
            </p>

            <div className="service-feature-list">
              <span>Structural erection</span>
              <span>Steel structure installation</span>
              <span>On-site assembly</span>
              <span>Installation support</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Erection;