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
      <header>
        <Hero />
      </header>
      <main>
        <section>
          <Sponsers />
        </section>
        <section id="services-section">
          <Services />
        </section>
        <section id="ChooseUs-section">
          <WhyChooseUs />
        </section>
        <section id="getintouch-section">
          <GetInTouch />
        </section>
        <section id="Story-section">
          <StorySection />
        </section>
        <section id="news-section">
          <NewsUpdate />
        </section>
        <section id="Projects-section">
          <ProjectsCollection />
        </section>
      </main>

      {/*  FOOTER  */}
      <footer>
        <Footer />
      </footer>
    </>
  );
};

export default Home;
