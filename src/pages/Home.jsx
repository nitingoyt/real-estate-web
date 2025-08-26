import Sponsers from "../components/Sponsers";
import Services from "./Services";
import WhyChooseUs from "./WhyChooseUs";
import GetInTouch from "./GetInTouch";
import StorySection from "./StorySection";
import NewsUpdate from "./NewsUpdate";
import ProjectsCollection from "./ProjectsCollection";
import Footer from "../components/Footer";
import Hero from "./Hero";

const Home = () => {
  return (
    <>
      {/*  HERO SECTION  */}

      <Hero />

      {/*  PAGE SECTIONS  */}
      <Sponsers />
      <Services />
      <WhyChooseUs />
      <GetInTouch />
      <StorySection />
      <NewsUpdate />
      <ProjectsCollection />

      {/*  FOOTER  */}
      <footer>
        <Footer />
      </footer>
    </>
  );
};

export default Home;
