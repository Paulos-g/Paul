import Nav from "../Component/Nav";
import AnimatedCursor from "react-animated-cursor";
import { TypeAnimation } from "react-type-animation";
import Button from "../Component/Button";
import { FaEnvelope, FaDownload } from "react-icons/fa";
import Med from "../Component/Media";
import ScrollIndicator from "../Component/ScrollBar";
import Hero from "../Component/ScrambledText";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { EffectCoverflow, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Profession from "../Component/MyProfession";
import Skills from "../Component/Skills";
import Image from "../Component/Image";
import Projects from "../Component/Project";
import projectsData from "../Component/Projectdata";
import Experience from "../Component/Experience";
import ContactForm from "../Component/Form";
import Footer from "../Component/Footer";
function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);
  return (
    <div className="app-root">
      <AnimatedCursor
        innerSize={10}
        outerSize={20}
        color="0,255,170"
        outerAlpha={0.4}
        innerScale={1}
        outerScale={2.5}
        outerStyle={{
          zIndex: 9999,
          boxShadow: "0 0 20px rgba(0,255,170,0.8)",
        }}
      />
      <Nav />
      <div data-aos="fade-up">
        <main
          id="home"
          className="container"
          style={{ paddingTop: 48, paddingBottom: 48 }}
        >
          <div className="content">
            <h1 className="headings">Bienvenue sur mon portfolio !.</h1>
            <p style={{ fontSize: 18, color: "lightblue" }}>
              Hey there I'm Bebi.
            </p>
            <TypeAnimation
              className="typewriter"
              sequence={[
                "Bebi",
                2000,
                "a Creative Developer",
                2000,
                "Cybersecurity Enthusiast",
                2000,
                "I, Build . Deploy . Repair",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
            <p className="titles">Fullstack Developer & Passionate in music</p>
            <p className="intro-description">
              {" "}
              Hey there My name is{" "}
              <span className="name">Paulos Girmachew</span> a computer <br />{" "}
              science student ant University of Gondar, also music addict🎵,{" "}
              <br /> I enjoy Building Emmersive and highstandard products <br />{" "}
              focusing on impactfull and modern fullstack projects , using{" "}
              <br /> modern tech stands i built fast and scalable web apps and{" "}
              <br />
              loves learning new techs.{" "}
            </p>

            <div className="hero-actions">
              <a href="#contact" style={{ textDecoration: "none" }}>
                <Button
                  className="Btn"
                  text="Get in touch"
                  icon={<FaEnvelope />}
                />
              </a>
              <a
                href="/Certificates/Paulos_Girmachew_CV_Proffesional.pdf"
                download="Paulos_Girmachew_CV_Proffesional.pdf"
              >
                <Button
                  className="btn"
                  text="Download Resume"
                  icon={<FaDownload />}
                />
              </a>
            </div>
            <Med />
          </div>
          <Image />
        </main>
      </div>
      <ScrollIndicator />
      <div id="about" data-aos="fade-up" data-aos-delay="300">
        <Hero text="My professional Slide" />
        <Profession />
      </div>

      <div id="skills" className="Skill-back" data-aos="fade-up">
        <Hero text="Skills" />

        <Skills />
      </div>
      <section
        id="projects"
        className="projects-section"
        aria-label="Featured projects"
      >
        <Hero text="Things I built" />
        <div className="project-carousel-viewport">
          <Swiper
            modules={[EffectCoverflow, Navigation, Pagination]}
            effect="coverflow"
            centeredSlides
            grabCursor
            slidesPerView="auto"
            spaceBetween={-18}
            loop={projectsData.length >= 3}
            speed={700}
            coverflowEffect={{
              rotate: 35,
              stretch: 0,
              depth: 150,
              modifier: 1,
              slideShadows: true,
            }}
            navigation
            pagination={{ clickable: true }}
            className="project-carousel"
            role="region"
            aria-label="Portfolio projects"
            aria-roledescription="carousel"
          >
            {projectsData.map((project) => (
              <SwiperSlide className="project-carousel-slide" key={project.id}>
                <Projects {...project} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
      <div id="experience">
        <Hero text="Experience & Certification." />
        <Experience />
      </div>
      <div id="contact">
        <ContactForm />
      </div>
      <Footer />
    </div>
  );
}

export default App;
