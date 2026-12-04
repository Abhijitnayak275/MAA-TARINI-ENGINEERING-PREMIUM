import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="home-hero">
      <div className="hero-background" />

      <div className="hero-overlay" />

      <div className="container hero-container">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="hero-eyebrow">
            ENGINEERING · FABRICATION · CONSTRUCTION
          </span>

          <h1>
            Building the
            <br />
            <span>Structures</span>
            <br />
            That Move Us Forward.
          </h1>

          <p className="hero-description">
            Engineering solutions shaped by precision,
            practical expertise and a commitment to
            dependable execution.
          </p>

          <div className="hero-actions">
            <Link to="/services" className="hero-primary-button">
              Explore Our Services
              <ArrowUpRight size={19} />
            </Link>

            <Link to="/projects" className="hero-secondary-button">
              View Projects
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="hero-side-note"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          <span>ENGINEERING WITH PURPOSE</span>
          <div />
          <span>BUILT FOR THE FUTURE</span>
        </motion.div>

      </div>

      <div className="hero-bottom">
        <div className="container hero-bottom-inner">
          <span>MAA TARINI ENGINEERING & CONSTRUCTION</span>

          <a href="#introduction">
            SCROLL TO EXPLORE
            <ArrowDown size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;