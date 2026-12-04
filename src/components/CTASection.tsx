import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <div>
          <span className="section-label">LET'S WORK TOGETHER</span>
          <h2>Have an Engineering Project in Mind?</h2>
          <p>
            Let's discuss your requirements and explore the right solution
            for your project.
          </p>
        </div>

        <Link to="/contact" className="primary-btn">
          Discuss Your Project <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
};

export default CTASection;