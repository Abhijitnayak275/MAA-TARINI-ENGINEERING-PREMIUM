// import { FormEvent, useState } from "react";
// import emailjs from "@emailjs/browser";
// import { ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";

// const ContactForm = () => {
//   const [loading, setLoading] = useState(false);
//   const [status, setStatus] = useState<"success" | "error" | null>(null);

//   const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault();

//     const form = event.currentTarget;

//     setLoading(true);
//     setStatus(null);

//     const formData = new FormData(form);

//     const templateParams = {
//       from_name: formData.get("name"),
//       from_email: formData.get("email"),
//       phone: formData.get("phone"),
//       service: formData.get("service"),
//       subject: formData.get("subject"),
//       message: formData.get("message"),
//       reply_to: formData.get("email"),
//     };

//     try {
//       await emailjs.send(
//         "YOUR_SERVICE_ID",
//         "YOUR_TEMPLATE_ID",
//         templateParams,
//         {
//           publicKey: "YOUR_PUBLIC_KEY",
//         }
//       );

//       setStatus("success");
//       form.reset();
//     } catch (error) {
//       console.error("EmailJS error:", error);
//       setStatus("error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="contact-form-wrapper">
//       <div className="contact-form-heading">
//         <span className="section-label">SEND AN ENQUIRY</span>
//         <h2>Tell us about your project.</h2>
//         <p>
//           Fill out the form below and share a few details about your
//           requirement.
//         </p>
//       </div>

//       <form className="contact-form" onSubmit={handleSubmit}>
//         <div className="contact-form-row">
//           <div className="form-group">
//             <label htmlFor="name">Full Name *</label>
//             <input
//               id="name"
//               name="name"
//               type="text"
//               placeholder="Your name"
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label htmlFor="email">Email Address *</label>
//             <input
//               id="email"
//               name="email"
//               type="email"
//               placeholder="your@email.com"
//               required
//             />
//           </div>
//         </div>

//         <div className="contact-form-row">
//           <div className="form-group">
//             <label htmlFor="phone">Phone Number *</label>
//             <input
//               id="phone"
//               name="phone"
//               type="tel"
//               placeholder="+91"
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label htmlFor="service">Service Required *</label>
//             <select id="service" name="service" required defaultValue="">
//               <option value="" disabled>
//                 Select a service
//               </option>
//               <option value="Fabrication">Fabrication</option>
//               <option value="Erection">Erection</option>
//               <option value="Irrigation">Irrigation</option>
//               <option value="Construction">Construction</option>
//               <option value="Other">Other</option>
//             </select>
//           </div>
//         </div>

//         <div className="form-group">
//           <label htmlFor="subject">Subject</label>
//           <input
//             id="subject"
//             name="subject"
//             type="text"
//             placeholder="What is your enquiry about?"
//           />
//         </div>

//         <div className="form-group">
//           <label htmlFor="message">Project Details *</label>
//           <textarea
//             id="message"
//             name="message"
//             rows={5}
//             placeholder="Tell us about your project requirements..."
//             required
//           />
//         </div>

//         {status === "success" && (
//           <div className="form-status success">
//             <CheckCircle2 size={19} />
//             Your enquiry has been sent successfully.
//           </div>
//         )}

//         {status === "error" && (
//           <div className="form-status error">
//             <AlertCircle size={19} />
//             Unable to send your enquiry. Please try again.
//           </div>
//         )}

//         <button
//           type="submit"
//           className="contact-submit-button"
//           disabled={loading}
//         >
//           {loading ? "Sending..." : "Submit Enquiry"}
//           {!loading && <ArrowUpRight size={20} />}
//         </button>

//         <p className="form-privacy-note">
//           Your information will only be used to respond to your enquiry.
//         </p>
//       </form>
//     </div>
//   );
// };

// export default ContactForm;

import { type FormEvent, useState } from "react";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";

const ContactForm = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"success" | "error" | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;

    setLoading(true);
    setStatus(null);

    const formData = new FormData(form);

    const templateParams = {
      from_name: formData.get("name"),
      from_email: formData.get("email"),
      phone: formData.get("phone"),
      service: formData.get("service"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      reply_to: formData.get("email"),
    };

    try {
      await emailjs.send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        templateParams,
        {
          publicKey: "YOUR_PUBLIC_KEY",
        }
      );

      setStatus("success");
      form.reset();
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-form-wrapper">
      <div className="contact-form-heading">
        <span className="section-label">SEND AN ENQUIRY</span>
        <h2>Tell us about your project.</h2>
        <p>
          Fill out the form below and share a few details about your
          requirement.
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="contact-form-row">
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="your@email.com"
              required
            />
          </div>
        </div>

        <div className="contact-form-row">
          <div className="form-group">
            <label htmlFor="phone">Phone Number *</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+91"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="service">Service Required *</label>
            <select id="service" name="service" required defaultValue="">
              <option value="" disabled>
                Select a service
              </option>
              <option value="Fabrication">Fabrication</option>
              <option value="Erection">Erection</option>
              <option value="Irrigation">Irrigation</option>
              <option value="Construction">Construction</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="subject">Subject</label>
          <input
            id="subject"
            name="subject"
            type="text"
            placeholder="What is your enquiry about?"
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">Project Details *</label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Tell us about your project requirements..."
            required
          />
        </div>

        {status === "success" && (
          <div className="form-status success">
            <CheckCircle2 size={19} />
            Your enquiry has been sent successfully.
          </div>
        )}

        {status === "error" && (
          <div className="form-status error">
            <AlertCircle size={19} />
            Unable to send your enquiry. Please try again.
          </div>
        )}

        <button
          type="submit"
          className="contact-submit-button"
          disabled={loading}
        >
          {loading ? "Sending..." : "Submit Enquiry"}
          {!loading && <ArrowUpRight size={20} />}
        </button>

        <p className="form-privacy-note">
          Your information will only be used to respond to your enquiry.
        </p>
      </form>
    </div>
  );
};

export default ContactForm;