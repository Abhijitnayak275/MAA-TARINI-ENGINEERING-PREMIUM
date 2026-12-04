import { Link } from "react-router-dom";
import {
  ArrowUpRight,
} from "lucide-react";

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M14 8.2V6.7c0-.7.5-1.2 1.2-1.2h1.9V2.3H14.8C12.1 2.3 10 4.4 10 7.1v1.1H7.5v3.6H10V22h4V11.8h3l.5-3.6H14z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M5.3 8.5H1.7V22h3.6V8.5zM3.5 2A2.1 2.1 0 1 0 3.5 6.2 2.1 2.1 0 0 0 3.5 6.2zM22.3 14.2c0-4.1-2.2-6-5.1-6a4.4 4.4 0 0 0-4 2.2V8.5H9.6V22h3.6v-6.7c0-1.8.3-3.5 2.5-3.5s2.1 2 2.1 3.6V22h3.6l.9-7.8z" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <span className="footer-logo">MT</span>
          <h2>MAA TARINI</h2>
          <p>ENGINEERING & CONSTRUCTION</p>
          <span className="footer-description">
            Engineering solutions built around quality, reliability and
            long-term value.
          </span>
        </div>

        <div className="footer-column">
          <span className="footer-heading">EXPLORE</span>
          <Link to="/">Home</Link>
          <Link to="/about">Our Company</Link>
          <Link to="/services">Expertise</Link>
          <Link to="/projects">Projects</Link>
        </div>

        <div className="footer-column">
          <span className="footer-heading">GET IN TOUCH</span>
          <Link to="/contact">Contact Us</Link>
          <a href="mailto:your-email@example.com">Email Us</a>
          <a href="tel:+910000000000">+91 XXXXX XXXXX</a>
        </div>

        <div className="footer-cta">
          <span className="footer-heading">HAVE A PROJECT IN MIND?</span>
          <Link to="/contact">
            Let's discuss <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} MAA TARINI ENGINEERING & CONSTRUCTION.</span>
        <span>Built with purpose. Engineered for progress.</span>

        <div className="footer-socials">
          <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookIcon /></a>
          <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon /></a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
        </div>
      </div>
    </footer>
  );
}