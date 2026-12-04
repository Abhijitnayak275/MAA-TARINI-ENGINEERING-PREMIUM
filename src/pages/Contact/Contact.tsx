import PageLayout from "../../components/layout/PageLayout";
import PageBanner from "../../components/common/PageBanner";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

const Contact = () => {
  return (
    <PageLayout>
      <PageBanner
        eyebrow="GET IN TOUCH"
        title="Let's Talk About Your Project"
        description="Have a project or requirement in mind? Get in touch with our team to discuss your needs."
        image="/images/hero/hero-about.png"
      />

      <section className="contact-intro">
        <div className="container contact-intro-grid">
          <span className="section-label">START A CONVERSATION / 01</span>

          <div>
            <h2>
              Good projects
              <br />
              <span>start with a conversation.</span>
            </h2>

            <p>
              Share your project requirements with us. We will review your
              enquiry and get back to you using the contact details you
              provide.
            </p>
          </div>
        </div>
      </section>

      <section className="contact-main-section">
        <div className="container contact-main-grid">
          <ContactInfo />
          <ContactForm />
        </div>
      </section>
    </PageLayout>
  );
};

export default Contact;