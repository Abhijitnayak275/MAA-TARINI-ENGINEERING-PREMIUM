import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppButton from "../common/WhatsAppButton";

interface PageLayoutProps {
  children: React.ReactNode;
  className?: string;
}

const PageLayout = ({
  children,
  className = "",
}: PageLayoutProps) => {
  return (
    <div className={`page-layout ${className}`}>
      <Navbar />

      <main>{children}</main>

      <Footer />

      <WhatsAppButton />
    </div>
  );
};

export default PageLayout;