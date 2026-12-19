import { Fragment } from "react";
import { Link } from "react-router-dom";
import { ExternalLinkIcon, SparkleIcon } from "./Icons";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/movies", label: "Movies" },
  { to: "/tv-shows", label: "TV Shows" },
  { to: "/popular", label: "Popular" },
  { to: "/library", label: "My Library" },
];

const PLATFORM_LINKS = [
  { to: "/about", label: "About MStream" },
  { to: "/disclaimer", label: "Legal Disclaimer" },
  {
    href: "https://github.com/cd-Crypton/mstream",
    label: "GitHub Source",
    title: "MStream Open Source Repository on GitHub",
    external: true,
  },
];

const PARTNERS = [
  {
    id: "aidrama",
    href: "https://aidrama.mstream.site/",
    title: "AI Drama",
    subtitle: "Unlimited AI Drama & Reels",
    description: "Want to stream unlimited AI Drama & Reels?",
    cta: "Watch AI Drama",
    linkTitle: "Watch AI Drama and Reels Online",
    ctaTitle: "Stream AI Drama and Reels Online",
  },
  {
    id: "panelrift",
    href: "https://panelrift.eu.cc/",
    title: "PanelRift",
    subtitle: "Free Manhwa & Manga Reader",
    description: "Read thousands of free Manhwa chapters with daily updates.",
    cta: "Read Manhwa Online",
    linkTitle: "Read Free Manhwa, Manga, and Webtoons Online at PanelRift",
    ctaTitle: "Read Free Manhwa and Manga Online on PanelRift",
  },
];

const BOTTOM_LINKS = [
  { to: "/about", label: "About" },
  { to: "/disclaimer", label: "Disclaimer" },
  {
    href: "https://aidrama.mstream.site/",
    label: "AI Drama",
    title: "AI Drama - Stream Unlimited AI Drama and Reels",
  },
  {
    href: "https://panelrift.eu.cc/",
    label: "PanelRift Manhwa",
    title: "PanelRift - Read Free Manhwa & Webtoons Online",
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-col footer-col-brand">
            <Link
              to="/"
              className="footer-brand-title"
              aria-label="MStream Home"
            >
              <span className="brand-accent">M</span>STREAM
            </Link>

            <p className="footer-brand-desc">
              Your free cinematic portal for streaming trending movies, TV
              shows, and top-tier anime in ultra-crisp high definition.
            </p>

            <div className="footer-status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>Ultra-Fast Cinema Architecture</span>
            </div>
          </div>

          {/* Navigation Column */}
          <nav className="footer-col" aria-label="Footer navigation">
            <h4 className="footer-heading">Navigation</h4>
            <ul className="footer-nav-list">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Platform / Legal Column */}
          <nav className="footer-col" aria-label="Platform links">
            <h4 className="footer-heading">Platform</h4>
            <ul className="footer-nav-list">
              {PLATFORM_LINKS.map((l) => (
                <li key={l.label}>
                  {l.external ? (
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-external-link"
                      title={l.title}
                    >
                      {l.label}{" "}
                      <ExternalLinkIcon size={12} aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <Link to={l.to}>{l.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Explore Our Platforms */}
          <div className="footer-col footer-col-partner">
            <h4 className="footer-heading">
              <span className="partner-badge-glow">
                <SparkleIcon size={13} aria-hidden="true" />
                Explore Our Platforms
              </span>
            </h4>

            {PARTNERS.map((p) => (
              <article key={p.id} className="footer-partner-card">
                <div className="partner-card-header">
                  <div>
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-partner-title"
                      title={p.linkTitle}
                    >
                      {p.title}
                      <ExternalLinkIcon size={13} aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>

                    <span className="partner-subtitle">{p.subtitle}</span>
                  </div>
                </div>

                <p className="footer-partner-desc">{p.description}</p>

                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-partner-cta"
                  title={p.ctaTitle}
                >
                  <span>{p.cta}</span>
                  <span className="partner-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </article>
            ))}
          </div>
        </div>

        {/* Footer Bottom Strip */}
        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {currentYear} MSTREAM. Curated for cinema &amp; entertainment
            enthusiasts.
          </p>

          <div className="footer-bottom-links">
            {BOTTOM_LINKS.map((l, i) => (
              <Fragment key={l.label}>
                {i > 0 && (
                  <span className="footer-dot" aria-hidden="true">
                    •
                  </span>
                )}
                {l.href ? (
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-backlink-highlight"
                    title={l.title}
                  >
                    {l.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <Link to={l.to}>{l.label}</Link>
                )}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
