import PageLayout from "../../components/layout/PageLayout";
import PageBanner from "../../components/common/PageBanner";

import CompanyOverview from "./sections/CompanyOverview";
import MissionVision from "./sections/MissionVision";
import OurValues from "./sections/OurValues";

function About() {
  return (
    <PageLayout className="about-page">

      <PageBanner
        eyebrow="GET TO KNOW US"
        title="Engineering with Purpose."
        description="Discover our approach to engineering, fabrication, infrastructure and construction."
        image="/images/hero/hero-about.png"
      />

      <CompanyOverview />

      <MissionVision />

      <OurValues />

    </PageLayout>
  );
}

export default About;