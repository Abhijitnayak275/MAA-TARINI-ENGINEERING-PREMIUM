import PageLayout from "../../components/layout/PageLayout";
import PageBanner from "../../components/common/PageBanner";
import Fabrication from "./sections/Fabrication";
import Erection from "./sections/Erection";
import Irrigation from "./sections/Irrigation";
import Construction from "./sections/Construction";

const Services = () => {
  return (
    <PageLayout>
      <PageBanner
        eyebrow="WHAT WE DO"
        title="Our Services"
        description="Engineering, fabrication and construction solutions built around quality, precision and reliable execution."
        image="/images/hero/hero-about.png"
      />

      <div className="services-intro">
        <div className="container services-intro-grid">
          <span className="section-label">OUR EXPERTISE / 01</span>

          <div>
            <h2>
              Practical engineering.
              <br />
              <span>Built for lasting performance.</span>
            </h2>

            <p>
              From fabrication and erection to irrigation and construction,
              we focus on delivering dependable solutions with attention to
              workmanship, safety and project requirements.
            </p>
          </div>
        </div>
      </div>

      <Fabrication />
      <Erection />
      <Irrigation />
      <Construction />

      <section className="services-bottom-cta">
        <div className="container services-bottom-content">
          <div>
            <span className="section-label">HAVE A PROJECT IN MIND?</span>
            <h2>
              Let's build something
              <br />
              <span>that lasts.</span>
            </h2>
          </div>

          <a href="/contact" className="services-cta-button">
            Discuss Your Project <span>↗</span>
          </a>
        </div>
      </section>
    </PageLayout>
  );
};

export default Services;