import Nav from "../Component/Nav";
import AnimatedCursor from "react-animated-cursor";
import { TypeAnimation } from "react-type-animation";
import { FaEnvelope, FaDownload, FaMusic } from "react-icons/fa";
import Med from "../Component/Media";
import Hero from "../Component/ScrambledText";
import { useEffect, useRef, type PointerEvent } from "react";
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
import Projects from "../Component/Project";
import projectsData from "../Component/Projectdata";
import Experience from "../Component/Experience";
import ContactForm from "../Component/Form";
import Footer from "../Component/Footer";
import portfolioImage from "./assets/image.png";

function App() {
  const heroSectionRef = useRef<HTMLElement>(null);
  const photoCardRef = useRef<HTMLDivElement>(null);
  const photoImageRef = useRef<HTMLImageElement>(null);
  const photoVisualRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<HTMLDivElement>(null);
  const currentTilt = useRef({ rotateX: 5, rotateY: -9 });
  const targetTilt = useRef({ rotateX: 5, rotateY: -9 });
  const tiltFrame = useRef<number | null>(null);

  const animateTilt = () => {
    const card = photoCardRef.current;
    const image = photoImageRef.current;
    const visual = photoVisualRef.current;
    if (!card || !image || !visual) return;

    const current = currentTilt.current;
    const target = targetTilt.current;
    current.rotateX += (target.rotateX - current.rotateX) * 0.08;
    current.rotateY += (target.rotateY - current.rotateY) * 0.08;

    card.style.transform = `perspective(900px) rotateY(${current.rotateY}deg) rotateX(${current.rotateX}deg)`;
    image.style.setProperty("--image-shift-x", `${-current.rotateY * 1.4}px`);
    image.style.setProperty("--image-shift-y", `${-current.rotateX * 1.4}px`);
    visual.style.setProperty("--orbit-x", `${-current.rotateY * 0.4}px`);
    visual.style.setProperty("--orbit-y", `${current.rotateX * 0.4}px`);
    card.style.setProperty("--shadow-x", `${-current.rotateY * 1.2}px`);
    card.style.setProperty("--shadow-y", `${current.rotateX * 1.2}px`);

    if (
      Math.abs(target.rotateX - current.rotateX) > 0.01 ||
      Math.abs(target.rotateY - current.rotateY) > 0.01
    ) {
      tiltFrame.current = requestAnimationFrame(animateTilt);
    } else {
      tiltFrame.current = null;
    }
  };

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const progress = scrollProgressRef.current;
      if (!progress) return;
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
      progress.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (tiltFrame.current !== null) cancelAnimationFrame(tiltFrame.current);
    };
  }, []);

  const handleHeroPointerMove = (event: PointerEvent<HTMLElement>) => {
    const card = photoCardRef.current;
    const visual = photoVisualRef.current;
    if (!card || !visual) return;

    const cardBounds = card.getBoundingClientRect();
    const heroBounds = heroSectionRef.current?.getBoundingClientRect();
    const normalizedX = Math.max(
      -0.5,
      Math.min(0.5, (event.clientX - cardBounds.left) / cardBounds.width - 0.5),
    );
    const normalizedY = Math.max(
      -0.5,
      Math.min(0.5, (event.clientY - cardBounds.top) / cardBounds.height - 0.5),
    );
    const overCard = card.contains(event.target as Node);
    card.classList.toggle("is-pointer-over", overCard);
    const strength = overCard ? 1 : 0.35;

    targetTilt.current = {
      rotateX: -normalizedY * 14 * strength,
      rotateY: normalizedX * 14 * strength,
    };
    card.style.setProperty(
      "--glare-x",
      `${Math.max(0, Math.min(100, (normalizedX + 0.5) * 100))}%`,
    );
    card.style.setProperty(
      "--glare-y",
      `${Math.max(0, Math.min(100, (normalizedY + 0.5) * 100))}%`,
    );
    if (heroBounds) {
      heroSectionRef.current?.style.setProperty(
        "--pointer-x",
        `${event.clientX - heroBounds.left}px`,
      );
      heroSectionRef.current?.style.setProperty(
        "--pointer-y",
        `${event.clientY - heroBounds.top}px`,
      );
    }

    if (
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      tiltFrame.current === null
    ) {
      tiltFrame.current = requestAnimationFrame(animateTilt);
    }
  };

  const handleHeroPointerLeave = () => {
    targetTilt.current = { rotateX: 5, rotateY: -9 };
    photoCardRef.current?.classList.remove("is-pointer-over");
    if (
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      tiltFrame.current === null
    ) {
      tiltFrame.current = requestAnimationFrame(animateTilt);
    }
  };

  return (
    <div className="app-root">
      <div
        ref={scrollProgressRef}
        className="scroll-progress"
        aria-hidden="true"
      />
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
      <main
        id="home"
        ref={heroSectionRef}
        className="hero-section"
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        aria-label="Introduction"
      >
        <div className="hero-glows" aria-hidden="true" />
        <div className="hero-spotlight" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="hero-greeting">
              <span className="greeting-dot" aria-hidden="true" />
              Hey there I'm Bebi.
            </p>
            <h1 className="headings">Bienvenue sur mon portfolio !.</h1>
            <TypeAnimation
              className="typewriter"
              sequence={[
                "Cybersecurity Enthusiast",
                2000,
                "Bebi",
                2000,
                "a Creative Developer",
                2000,
                "I, Build . Deploy . Repair",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
            <p className="titles">Fullstack Developer & Passionate in music</p>
            <p className="intro-description">
              Hey there My name is{" "}
              <span className="name">Paulos Girmachew</span> a computer{" "}
              science student ant University of Gondar, also music addict
              <FaMusic className="music-note" aria-hidden="true" />, I enjoy
              Building Emmersive and highstandard products focusing on
              impactfull and modern fullstack projects , using modern tech
              stands i built fast and scalable web apps and
              <br />
              loves learning new techs.
            </p>

            <ul className="hero-stats" aria-label="Portfolio highlights">
              <li className="hero-stat">
                <strong className="hero-stat-value">1+</strong>
                <span className="hero-stat-label">Year Experience</span>
              </li>
              <li className="hero-stat">
                <strong className="hero-stat-value">500+</strong>
                <span className="hero-stat-label">Commits</span>
              </li>
              <li className="hero-stat">
                <strong className="hero-stat-value">3</strong>
                <span className="hero-stat-label">Projects Delivered</span>
              </li>
            </ul>

            <div className="hero-actions">
              <a className="hero-button hero-button-primary" href="#contact">
                <FaEnvelope aria-hidden="true" />
                <span>Get in touch</span>
              </a>
              <a
                className="hero-button hero-button-outline"
                href="/Certificates/Paulos_Girmachew_CV_Proffesional.pdf"
                download="Paulos_Girmachew_CV_Proffesional.pdf"
              >
                <FaDownload aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
            <Med />
          </div>
          <div className="hero-visual" ref={photoVisualRef}>
            <div className="photo-orbits" aria-hidden="true">
              <span className="orbit-dot orbit-dot-one" />
              <span className="orbit-dot orbit-dot-two" />
              <span className="orbit-dot orbit-dot-three" />
            </div>
            <div className="photo-glow" aria-hidden="true" />
            <div className="photo-float">
              <div className="photo-card" ref={photoCardRef}>
                <div className="photo-inner">
                  <img
                    ref={photoImageRef}
                    src={portfolioImage}
                    alt="Cat wearing glasses"
                    className="photo-image"
                  />
                  <div className="photo-glare" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mouse-scroll" aria-hidden="true">
          <span />
        </div>
      </main>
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
