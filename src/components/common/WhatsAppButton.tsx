import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phoneNumber = "910000000000";

  const message = encodeURIComponent(
    "Hello, I would like to enquire about your engineering and construction services."
  );

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      className="whatsapp-button"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle size={23} />
      <span>WhatsApp</span>
    </a>
  );
};

export default WhatsAppButton;