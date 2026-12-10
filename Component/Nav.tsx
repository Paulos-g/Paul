import { useEffect, useRef, useState } from "react";
import "./Nav.css";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const navPillRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = (href?: string) => {
    setMenuOpen(false);
    if (href) setActiveHref(href);
  };

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const sections = links
      .map(({ href }) => document.querySelector<HTMLElement>(href))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              Math.abs(first.boundingClientRect.top) -
              Math.abs(second.boundingClientRect.top),
          );
        const section = visibleSections[0]?.target as HTMLElement | undefined;
        if (section) setActiveHref(`#${section.id}`);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateIndicator = () => {
      const pill = navPillRef.current;
      const activeLink = pill?.querySelector<HTMLAnchorElement>(
        `.nav-link[href="${activeHref}"]`,
      );
      if (!pill || !activeLink) return;

      const pillBounds = pill.getBoundingClientRect();
      const linkBounds = activeLink.getBoundingClientRect();
      setIndicator({
        left: linkBounds.left - pillBounds.left,
        width: linkBounds.width,
      });
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    const resizeObserver = navPillRef.current
      ? new ResizeObserver(updateIndicator)
      : null;
    if (navPillRef.current && resizeObserver) {
      resizeObserver.observe(navPillRef.current);
    }

    return () => {
      window.removeEventListener("resize", updateIndicator);
      resizeObserver?.disconnect();
    };
  }, [activeHref]);

  return (
    <header className="site-nav">
      <div className="nav-inner">
        <a href="#home" className="brand" onClick={() => closeMenu("#home")}>
          Bebi.
        </a>

        <button
          type="button"
          className={`hamburger ${menuOpen ? "is-open" : ""}`}
          onClick={toggleMenu}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>

        <div
          className={`nav-overlay ${menuOpen ? "is-open" : ""}`}
          onClick={() => closeMenu()}
          aria-hidden="true"
        />

        <nav className={`nav-menu ${menuOpen ? "is-open" : ""}`}>
          <div className="nav-pill" ref={navPillRef}>
            <span
              className="nav-active-indicator"
              style={{ left: indicator.left, width: indicator.width }}
              aria-hidden="true"
            />
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`nav-link ${activeHref === link.href ? "is-active" : ""}`}
                onClick={() => closeMenu(link.href)}
                aria-current={activeHref === link.href ? "location" : undefined}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
