import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLibrary } from "../context/LibraryContext";
import { usePWAInstall } from "../hooks/usePWAInstall";
import {
  SearchIcon,
  CloseIcon,
  FilmIcon,
  TvIcon,
  FlameIcon,
  StarIcon,
  BookmarkIcon,
  DownloadIcon,
  ChevronDownIcon,
  CalendarIcon,
} from "./Icons";

const Navbar = ({ onSearch, searchResults, onItemClick, isSearching }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDiscoverOpen, setIsDiscoverOpen] = useState(false);
  const [showIOSHint, setShowIOSHint] = useState(false);
  const searchTimeoutRef = useRef(null);
  const discoverRef = useRef(null);
  const { libraryCount } = useLibrary();
  const { canInstall, hasNativePrompt, isIOS, promptInstall } = usePWAInstall();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu and Discover dropdown on route change
  useEffect(() => {
    setIsMenuOpen(false);
    setIsDiscoverOpen(false);
  }, [location.pathname]);

  // Close Discover dropdown on outside click or Escape
  useEffect(() => {
    if (!isDiscoverOpen) return;

    const handleClickOutside = (e) => {
      if (discoverRef.current && !discoverRef.current.contains(e.target)) {
        setIsDiscoverOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsDiscoverOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDiscoverOpen]);

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, []);

  const getPosterUrl = (posterPath) => {
    if (!posterPath) return null;
    return `https://image.tmdb.org/t/p/w92${posterPath}`;
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    if (!value.trim()) {
      if (onSearch) onSearch("");
      return;
    }

    // Rate-limiting debounce for search typing
    searchTimeoutRef.current = setTimeout(() => {
      if (onSearch) {
        onSearch(value);
      }
    }, 280);
  };

  const handleClearSearch = () => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    setSearchQuery("");
    if (onSearch) {
      onSearch("");
    }
  };

  const handleInputFocus = () => {
    setIsSearchFocused(true);
  };

  const handleSearchBlur = () => {
    setTimeout(() => {
      setIsSearchFocused(false);
    }, 250);
  };

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleItemSelect = (item) => {
    if (onItemClick) {
      onItemClick(item);
    }
    setSearchQuery("");
    setIsSearchFocused(false);
  };

  const handleInstallClick = async () => {
    if (hasNativePrompt) {
      await promptInstall();
      closeMenu();
    } else if (isIOS) {
      setShowIOSHint((prev) => !prev);
      closeMenu();
    }
  };

  const isCurrent = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" aria-label="MSTREAM Home">
          <img
            src="/logo/mstream-new.png"
            alt="MSTREAM"
            className="logo-image"
          />
        </Link>

        <div className="navbar-links">
          <Link to="/" className={`nav-link ${isCurrent("/") ? "active" : ""}`}>
            Home
          </Link>
          <Link
            to="/tv-shows"
            className={`nav-link ${isCurrent("/tv-shows") ? "active" : ""}`}
          >
            TV Shows
          </Link>
          <Link
            to="/movies"
            className={`nav-link ${isCurrent("/movies") ? "active" : ""}`}
          >
            Movies
          </Link>
          <div className="nav-dropdown" ref={discoverRef}>
            <button
              type="button"
              className={`nav-link nav-dropdown-trigger ${
                isCurrent("/popular") ||
                isCurrent("/upcoming") ||
                isCurrent("/top-rated")
                  ? "active"
                  : ""
              }`}
              onClick={() => setIsDiscoverOpen((prev) => !prev)}
              aria-expanded={isDiscoverOpen}
              aria-haspopup="menu"
            >
              Discover
              <ChevronDownIcon
                size={15}
                className={`nav-dropdown-chevron ${isDiscoverOpen ? "open" : ""}`}
              />
            </button>

            {isDiscoverOpen && (
              <div className="nav-dropdown-menu" role="menu">
                <Link
                  to="/popular"
                  role="menuitem"
                  className={`nav-dropdown-item ${isCurrent("/popular") ? "active" : ""}`}
                  onClick={() => setIsDiscoverOpen(false)}
                >
                  <FlameIcon size={16} fill="currentColor" />
                  <span>Popular</span>
                </Link>
                <Link
                  to="/upcoming"
                  role="menuitem"
                  className={`nav-dropdown-item ${isCurrent("/upcoming") ? "active" : ""}`}
                  onClick={() => setIsDiscoverOpen(false)}
                >
                  <CalendarIcon size={16} />
                  <span>Upcoming</span>
                </Link>
                <Link
                  to="/top-rated"
                  role="menuitem"
                  className={`nav-dropdown-item ${isCurrent("/top-rated") ? "active" : ""}`}
                  onClick={() => setIsDiscoverOpen(false)}
                >
                  <StarIcon size={16} fill="currentColor" />
                  <span>Top Rated</span>
                </Link>
              </div>
            )}
          </div>
          <Link
            to="/library"
            className={`nav-link ${isCurrent("/library") ? "active" : ""}`}
          >
            <BookmarkIcon size={16} />
            Library
            {libraryCount > 0 && (
              <span className="nav-badge">{libraryCount}</span>
            )}
          </Link>
        </div>

        <div className="navbar-search-container">
          <div
            className={`search-bar-wrapper ${isSearchFocused ? "focused" : ""}`}
          >
            <span className="search-icon-adornment">
              <SearchIcon size={18} />
            </span>
            <input
              type="text"
              placeholder="Search movies and TV shows..."
              value={searchQuery}
              onChange={handleInputChange}
              onFocus={handleInputFocus}
              onBlur={handleSearchBlur}
              className="navbar-search-input"
              autoComplete="off"
              aria-label="Search movies and TV shows"
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={handleClearSearch}
                aria-label="Clear search query"
              >
                <CloseIcon size={16} />
              </button>
            )}

            {/* Inline Search Results Dropdown */}
            {isSearchFocused && searchQuery && (
              <div className="search-results-dropdown">
                <div className="search-results-list">
                  {searchResults && searchResults.length > 0 ? (
                    searchResults.map((item) => (
                      <div
                        key={`${item.id}-${item.media_type || "item"}`}
                        className="search-result-item"
                        onMouseDown={() => handleItemSelect(item)}
                      >
                        <div className="search-result-poster">
                          {getPosterUrl(item.poster_path) ? (
                            <img
                              src={getPosterUrl(item.poster_path)}
                              alt={item.title || item.name}
                              loading="lazy"
                            />
                          ) : (
                            <div className="poster-placeholder">
                              <span>No Image</span>
                            </div>
                          )}
                        </div>

                        <div className="search-result-info">
                          <div className="search-result-title">
                            {item.title || item.name}
                          </div>
                          <div className="search-result-meta">
                            <span className="search-result-type">
                              {item.media_type ||
                                (item.first_air_date ? "tv" : "movie")}
                            </span>
                            {item.vote_average > 0 && (
                              <span
                                style={{
                                  display: "inline-flex",
                                  alignItems: "center",
                                  gap: "3px",
                                  color: "var(--accent-gold)",
                                }}
                              >
                                <StarIcon size={12} fill="currentColor" />
                                {item.vote_average.toFixed(1)}
                              </span>
                            )}
                            {(item.release_date || item.first_air_date) && (
                              <span className="search-result-year">
                                (
                                {new Date(
                                  item.release_date || item.first_air_date,
                                ).getFullYear()}
                                )
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : isSearching ? (
                    <div className="search-loading">
                      <p>Searching titles...</p>
                    </div>
                  ) : (
                    <div className="search-no-results">
                      <p>No titles found for "{searchQuery}"</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {canInstall && (
          <div className="pwa-install-wrapper">
            <button
              type="button"
              className="pwa-install-btn"
              onClick={handleInstallClick}
              aria-label="Install MSTREAM app"
              title="Install MSTREAM app"
            >
              <DownloadIcon size={16} />
              <span className="pwa-install-label">Install</span>
            </button>

            {showIOSHint && isIOS && (
              <div className="pwa-ios-hint" role="status">
                <p>
                  Tap <strong>Share</strong> then{" "}
                  <strong>Add to Home Screen</strong> to install MSTREAM.
                </p>
                <button
                  type="button"
                  className="pwa-ios-hint-close"
                  onClick={() => setShowIOSHint(false)}
                  aria-label="Dismiss install instructions"
                >
                  <CloseIcon size={14} />
                </button>
              </div>
            )}
          </div>
        )}

        <button
          className={`menu-toggle ${isMenuOpen ? "open" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`side-menu ${isMenuOpen ? "open" : ""}`}>
          <div className="side-menu-header">
            <h3>Menu</h3>
            <button
              className="close-menu"
              onClick={closeMenu}
              aria-label="Close menu"
            >
              <CloseIcon size={18} />
            </button>
          </div>
          <div className="side-menu-links">
            <Link
              to="/"
              className={`nav-link ${isCurrent("/") ? "active" : ""}`}
              onClick={closeMenu}
            >
              Home
            </Link>
            <Link
              to="/tv-shows"
              className={`nav-link ${isCurrent("/tv-shows") ? "active" : ""}`}
              onClick={closeMenu}
            >
              <TvIcon size={18} />
              TV Shows
            </Link>
            <Link
              to="/movies"
              className={`nav-link ${isCurrent("/movies") ? "active" : ""}`}
              onClick={closeMenu}
            >
              <FilmIcon size={18} />
              Movies
            </Link>
            <Link
              to="/popular"
              className={`nav-link ${isCurrent("/popular") ? "active" : ""}`}
              onClick={closeMenu}
            >
              <FlameIcon size={18} fill="currentColor" />
              Popular
            </Link>
            <Link
              to="/upcoming"
              className={`nav-link ${isCurrent("/upcoming") ? "active" : ""}`}
              onClick={closeMenu}
            >
              <CalendarIcon size={18} />
              Upcoming
            </Link>
            <Link
              to="/top-rated"
              className={`nav-link ${isCurrent("/top-rated") ? "active" : ""}`}
              onClick={closeMenu}
            >
              <StarIcon size={18} fill="currentColor" />
              Top Rated
            </Link>
            <Link
              to="/library"
              className={`nav-link ${isCurrent("/library") ? "active" : ""}`}
              onClick={closeMenu}
            >
              <BookmarkIcon size={18} />
              Library
              {libraryCount > 0 && (
                <span className="nav-badge">{libraryCount}</span>
              )}
            </Link>
            {canInstall && (
              <button
                type="button"
                className="nav-link pwa-install-menu-btn"
                onClick={handleInstallClick}
              >
                <DownloadIcon size={18} />
                Install App
              </button>
            )}
          </div>
        </div>

        {isMenuOpen && (
          <div className="menu-overlay active" onClick={closeMenu}></div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
