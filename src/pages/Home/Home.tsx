import PageLayout from "../../components/layout/PageLayout";

import Hero from "./sections/Hero";
import Introduction from "./sections/Introduction";
import Expertise from "./sections/Expertise";
import FeaturedProjects from "./sections/FeaturedProjects";
import WhyChooseUs from "./sections/WhyChooseUs";
import WorkProcess from "./sections/WorkProcess";
import HomeCTA from "./sections/HomeCTA";

const Home = () => {
  return (
    <PageLayout>
      <div className="home-page">
        <Hero />
        <Introduction />
        <Expertise />
        <FeaturedProjects />
        <WhyChooseUs />
        <WorkProcess />
        <HomeCTA />
      </div>
    </PageLayout>
  );
};

export default Home;