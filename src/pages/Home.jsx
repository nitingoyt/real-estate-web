import Sponsers from "../components/Sponsers";
import Services from "./Services";
import WhyChooseUs from "./WhyChooseUs";
import GetInTouch from "./GetInTouch";
import StorySection from "./StorySection";
import NewsUpdate from "./NewsUpdate";
import ProjectsCollection from "./ProjectsCollection";
import Footer from "../components/Footer";
import Hero from "./Hero";
import Navbar from "../components/Navbar";
import Testimonials from "./Testimonials";

const Home = () => {
  return (
    <>
      {/*  HERO SECTION  */}
      <header>
        <Navbar />
      </header>
      <main>
        <Hero />
        <Sponsers />
        <Services />
        <WhyChooseUs />
        <GetInTouch />
        <StorySection />
        <NewsUpdate />
        <ProjectsCollection />
      </main>

      {/*  FOOTER  */}
      <footer className="grid pt-18">
        <Testimonials/>
        <Footer />
      </footer>
    </>
  );
};

export default Home;
