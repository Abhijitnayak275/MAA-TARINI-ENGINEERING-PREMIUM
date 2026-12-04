import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
}

function PageBanner({
  eyebrow,
  title,
  description,
  image
}: PageBannerProps) {
  return (
    <section
      className="page-banner"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(23,28,32,0.94), rgba(23,28,32,0.48)), url(${image})`
      }}
    >
      <div className="container page-banner-content">

        <span className="eyebrow">{eyebrow}</span>

        <h1>{title}</h1>

        <p>{description}</p>

        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <ArrowRight size={15} />
          <span>{title}</span>
        </div>

      </div>
    </section>
  );
}

export default PageBanner;