import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  ArrowRight
} from "lucide-react";

import { companyData } from "../../data/companyData";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">

      <div className="footer-main container">

        {/* Company Information */}
        <div className="footer-brand-column">
          <Link to="/" className="footer-brand">
            <div className="footer-brand-mark">MT</div>

            <div>
              <h3>MAA TARINI</h3>
              <span>ENGINEERING & CONSTRUCTION</span>
            </div>
          </Link>

          <p>
            {companyData.description}
          </p>

          <Link to="/about" className="footer-read-more">
            Discover our company <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Navigation */}
        <div className="footer-column">
          <h4>Explore</h4>

          <ul>
            {companyData.navigation.map((item) => (
              <li key={item.path}>
                <Link to={item.path}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="footer-column">
          <h4>Our Expertise</h4>

          <ul>
            <li><Link to="/services">Fabrication</Link></li>
            <li><Link to="/services">Structural Erection</Link></li>
            <li><Link to="/services">Irrigation</Link></li>
            <li><Link to="/services">Construction</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-column footer-contact">
          <h4>Get in Touch</h4>

          <div className="footer-contact-item">
            <MapPin size={18} />
            <span>{companyData.location}</span>
          </div>

          <div className="footer-contact-item">
            <Phone size={18} />
            <span>{companyData.phone}</span>
          </div>

          <div className="footer-contact-item">
            <Mail size={18} />
            <span>{companyData.email}</span>
          </div>

          <Link to="/contact" className="footer-contact-link">
            Start a conversation <ArrowRight size={17} />
          </Link>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            © {currentYear} Maa Tarini Engineering & Construction.
            All rights reserved.
          </p>

          <p>Designed with purpose. Built with precision.</p>
        </div>
      </div>

    </footer>
  );
}

export default Footer;