import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
const BASE = import.meta.env.BASE_URL;

import Reveal from "../../../components/animations/Reveal";

function Introduction() {
  return (
    <section className="section introduction-section" id="introduction">
      <div className="container">

        <div className="introduction-grid">

          <Reveal direction="left">
            <div className="introduction-image-wrap">
              <img
                // src="/images/about/company.png"
                 src={`${BASE}images/about/company.png`}
                alt="Engineering and construction work"
                className="introduction-image"
                loading="lazy"
              />

              <div className="image-caption">
                <span>01 / OUR APPROACH</span>
                <span>ENGINEERED TO DELIVER</span>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="introduction-content">

              <span className="eyebrow">ABOUT OUR COMPANY</span>

              <h2 className="section-title">
                Engineering
                <br />
                <span className="text-accent">Beyond</span>
                Expectations.
              </h2>

              <p className="introduction-lead">
                Strong foundations. Thoughtful engineering.
                Reliable execution.
              </p>

              <p className="section-description">
                Maa Tarini Engineering & Construction is focused
                on engineering, industrial fabrication, structural
                erection, irrigation and construction solutions.
                We approach every requirement with attention to
                quality, coordination and practical execution.
              </p>

              <Link to="/about" className="text-link">
                Discover Our Company
                <ArrowUpRight size={19} />
              </Link>

            </div>
          </Reveal>

        </div>

        <div className="introduction-bottom">
          <span>OUR FOUNDATION</span>
          <p>
            Practical thinking. Responsible execution.
            A commitment to quality.
          </p>
          <span>MAA TARINI / 001</span>
        </div>

      </div>
    </section>
  );
}

export default Introduction;