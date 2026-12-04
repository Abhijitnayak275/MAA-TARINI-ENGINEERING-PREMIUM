import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

interface Props {
  title: string;
  subtitle: string;
  image?: string;
}

const PageBanner = ({
  title,
  subtitle,
  image = "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=1800",
}: Props) => {
  return (
    <section
      className="page-banner"
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className="page-banner-overlay" />

      <div className="container page-banner-content">
        <div className="breadcrumb">
          <Link to="/"><Home size={15} /> Home</Link>
          <ChevronRight size={15} />
          <span>{title}</span>
        </div>

        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  );
};

export default PageBanner;