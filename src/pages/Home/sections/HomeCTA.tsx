import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

function HomeCTA() {
  return (
    <section className="home-cta-section">

      <div className="home-cta-background" />

      <div className="container home-cta-content">

        <span className="eyebrow">
          HAVE A PROJECT IN MIND?
        </span>

        <h2>
          Let's Build
          <br />
          Something <span>Meaningful.</span>
        </h2>

        <p>
          Tell us about your engineering or construction
          requirements. Let's start a conversation.
        </p>

        <Link to="/contact" className="home-cta-button">
          Discuss Your Project
          <ArrowUpRight size={20} />
        </Link>

      </div>

      <div className="home-cta-bottom">
        <div className="container">
          <span>MAA TARINI ENGINEERING & CONSTRUCTION</span>
          <span>ENGINEERING WITH PURPOSE.</span>
        </div>
      </div>

    </section>
  );
}

export default HomeCTA;