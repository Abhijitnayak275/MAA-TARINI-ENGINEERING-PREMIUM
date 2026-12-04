import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phone = "91XXXXXXXXXX";

  return (
    <a
      href={`https://wa.me/${phone}?text=${encodeURIComponent(
        "Hello, I would like to enquire about your services."
      )}`}
      className="whatsapp-button"
      target="_blank"
      rel="noreferrer"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle size={27} />
    </a>
  );
};

export default WhatsAppButton;