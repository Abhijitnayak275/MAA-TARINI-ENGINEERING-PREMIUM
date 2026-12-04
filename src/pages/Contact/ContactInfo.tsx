import { Mail, MapPin, Phone, Clock } from "lucide-react";

const ContactInfo = () => {
  return (
    <div className="contact-info">
      <span className="section-label">CONTACT INFORMATION</span>

      <h2>
        Let's connect
        <br />
        <span>and get started.</span>
      </h2>

      <p className="contact-info-description">
        Reach out to discuss fabrication, erection, irrigation or
        construction requirements.
      </p>

      <div className="contact-info-list">
        <div className="contact-info-item">
          <div className="contact-info-icon">
            <Phone size={20} />
          </div>

          <div>
            <span>PHONE</span>
            <a href="tel:+910000000000">+91 XXXXX XXXXX</a>
          </div>
        </div>

        <div className="contact-info-item">
          <div className="contact-info-icon">
            <Mail size={20} />
          </div>

          <div>
            <span>EMAIL</span>
            <a href="mailto:your-email@example.com">
              your-email@example.com
            </a>
          </div>
        </div>

        <div className="contact-info-item">
          <div className="contact-info-icon">
            <MapPin size={20} />
          </div>

          <div>
            <span>LOCATION</span>
            <p>Update with registered business address</p>
          </div>
        </div>

        <div className="contact-info-item">
          <div className="contact-info-icon">
            <Clock size={20} />
          </div>

          <div>
            <span>BUSINESS HOURS</span>
            <p>Update with actual working hours</p>
          </div>
        </div>
      </div>

      <div className="contact-info-bottom">
        <span>MAA TARINI ENGINEERING & CONSTRUCTION</span>
        <p>Engineering • Fabrication • Construction</p>
      </div>
    </div>
  );
};

export default ContactInfo;