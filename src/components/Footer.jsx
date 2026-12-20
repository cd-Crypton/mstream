import { Link } from "react-router-dom";
import { usePWAInstall } from "../hooks/usePWAInstall";
import {
  ExternalLinkIcon,
  SparkleIcon,
  GitHubIcon,
  DownloadIcon,
  FilmIcon,
  BookOpenIcon,
} from "./Icons";

const CURRENT_YEAR = new Date().getFullYear();

const BROWSE_LINKS = [
  { to: "/", label: "Home" },
  { to: "/movies", label: "Movies" },
  { to: "/tv-shows", label: "TV Shows" },
  { to: "/library", label: "My Library" },
];

const DISCOVER_LINKS = [
  { to: "/popular", label: "Popular" },
  { to: "/upcoming", label: "Upcoming" },
  { to: "/top-rated", label: "Top Rated" },
  { to: "/tv-shows?with_genres=16", label: "Anime" },
];

const RESOURCE_LINKS = [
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
    description: "Stream unlimited AI-generated vertical dramas and short reels.",
    cta: "Watch AI Drama",
    linkTitle: "Watch AI Drama and Reels Online",
    icon: FilmIcon,
  },
  {
    id: "panelrift",
    href: "https://panelrift.eu.cc/",
    title: "PanelRift",
    subtitle: "Free Manhwa & Manga Reader",
    description: "Read thousands of free Manhwa & Webtoon chapters updated daily.",
    cta: "Read Manhwa",
    linkTitle: "Read Free Manhwa, Manga, and Webtoons Online at PanelRift",
    icon: BookOpenIcon,
  },
];

const Footer = () => {
  const { canInstall, hasNativePrompt, promptInstall } = usePWAInstall();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-container">
        {/* Top Multi-Column Grid */}
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-col footer-col-brand">
            <Link
              to="/"
              className="footer-brand-title"
              aria-label="MStream Home"
              onClick={scrollToTop}
            >
              <img
                src="/logo/mstream-new.png"
                alt="MSTREAM"
                className="footer-logo-image"
              />
            </Link>

            <p className="footer-brand-desc">
              A fast, account-free cinema experience for discovering trending
              movies, TV series, and anime — built for desktop and mobile.
            </p>

            <div className="footer-brand-actions">
              {canInstall && hasNativePrompt && (
                <button
                  type="button"
                  className="footer-install-pill"
                  onClick={promptInstall}
                >
                  <DownloadIcon size={14} />
                  <span>Install App</span>
                </button>
              )}

              <a
                href="https://github.com/cd-Crypton/mstream"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-pill"
                aria-label="MStream on GitHub"
                title="View source on GitHub"
              >
                <GitHubIcon size={15} />
                <span>Open Source</span>
              </a>
            </div>
          </div>

          {/* Browse Column */}
          <nav className="footer-col" aria-label="Browse catalog">
            <h4 className="footer-heading">Browse</h4>
            <ul className="footer-nav-list">
              {BROWSE_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} onClick={scrollToTop}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Discover Column */}
          <nav className="footer-col" aria-label="Discover lists">
            <h4 className="footer-heading">Discover</h4>
            <ul className="footer-nav-list">
              {DISCOVER_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} onClick={scrollToTop}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Resources Column */}
          <nav className="footer-col" aria-label="Resources and legal">
            <h4 className="footer-heading">Resources</h4>
            <ul className="footer-nav-list">
              {RESOURCE_LINKS.map((l) => (
                <li key={l.label}>
                  {l.external ? (
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-external-link"
                      title={l.title}
                    >
                      {l.label}
                      <ExternalLinkIcon size={12} />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <Link to={l.to} onClick={scrollToTop}>
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Horizontal Ecosystem / Partner Strip */}
        <section
          className="footer-ecosystem"
          aria-label="Explore our platforms"
        >
          <div className="footer-ecosystem-header">
            <span className="partner-badge-glow">
              <SparkleIcon size={13} />
              Explore Our Platforms
            </span>
          </div>

          <div className="footer-partners-grid">
            {PARTNERS.map((p) => {
              const Icon = p.icon;
              return (
                <a
                  key={p.id}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-partner-card"
                  title={p.linkTitle}
                >
                  <div className="partner-card-top">
                    <div className="partner-icon-wrapper" aria-hidden="true">
                      <Icon size={17} />
                    </div>
                    <div className="partner-meta">
                      <span className="footer-partner-title">
                        {p.title}
                        <ExternalLinkIcon size={12} />
                      </span>
                      <span className="partner-subtitle">{p.subtitle}</span>
                    </div>
                    <span className="footer-partner-cta">
                      <span>{p.cta}</span>
                      <span className="partner-arrow" aria-hidden="true">
                        &rarr;
                      </span>
                    </span>
                  </div>
                  <p className="footer-partner-desc">{p.description}</p>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              );
            })}
          </div>
        </section>

        {/* Bottom Legal & Attribution Strip */}
        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {CURRENT_YEAR} MSTREAM &middot; Metadata powered by TMDB.
            MSTREAM does not host any media files.
          </p>

          <div className="footer-bottom-links">
            <Link to="/about" onClick={scrollToTop}>
              About
            </Link>
            <span className="footer-dot" aria-hidden="true">
              &bull;
            </span>
            <Link to="/disclaimer" onClick={scrollToTop}>
              Disclaimer
            </Link>
            <span className="footer-dot" aria-hidden="true">
              &bull;
            </span>
            <Link to="/library" onClick={scrollToTop}>
              Library
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
