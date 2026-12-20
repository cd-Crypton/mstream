import { useRef, useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import MovieCard from "./MovieCard";
import { ChevronLeftIcon, ChevronRightIcon } from "./Icons";

const CarouselRow = ({
  title,
  items = [],
  onItemClick,
  headerControls = null,
  viewAllTo = null,
  viewAllLabel = "View All",
  showRank = false,
  getBadgeText = null,
  loading = false,
}) => {
  const trackRef = useRef(null);
  const prevBtnRef = useRef(null);
  const nextBtnRef = useRef(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScrollLeft = track.scrollWidth - track.clientWidth;
    const prevAvailable = track.scrollLeft > 4;
    const nextAvailable = maxScrollLeft - track.scrollLeft > 4;

    if (!prevAvailable && document.activeElement === prevBtnRef.current) {
      nextBtnRef.current?.focus();
    } else if (
      !nextAvailable &&
      document.activeElement === nextBtnRef.current
    ) {
      prevBtnRef.current?.focus();
    }

    setCanScrollPrev(prevAvailable);
    setCanScrollNext(nextAvailable);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Reset scroll position when item list changes (e.g. tab switch)
    track.scrollLeft = 0;
    const rafId = requestAnimationFrame(updateScrollButtons);

    let scrollTimer = null;
    const handleScroll = () => {
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(updateScrollButtons, 80);
    };

    const supportsScrollEnd = "onscrollend" in window;
    if (supportsScrollEnd) {
      track.addEventListener("scrollend", updateScrollButtons);
    } else {
      track.addEventListener("scroll", handleScroll, { passive: true });
    }
    window.addEventListener("resize", updateScrollButtons);

    return () => {
      cancelAnimationFrame(rafId);
      if (scrollTimer) clearTimeout(scrollTimer);
      if (supportsScrollEnd) {
        track.removeEventListener("scrollend", updateScrollButtons);
      } else {
        track.removeEventListener("scroll", handleScroll);
      }
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, [items, updateScrollButtons]);

  const scrollByPage = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const amount = Math.max(track.clientWidth * 0.82, 260);
    track.scrollBy({ left: direction * amount });
  };

  if (!loading && (!items || items.length === 0)) {
    return null;
  }

  return (
    <section
      className="carousel-section"
      aria-roledescription="carousel"
      aria-label={title}
    >
      <div className="carousel-header">
        <div className="carousel-header-left">
          <h2 className="carousel-title">{title}</h2>
          {headerControls && (
            <div className="carousel-header-controls">{headerControls}</div>
          )}
        </div>

        <div className="carousel-header-actions">
          {viewAllTo && (
            <Link to={viewAllTo} className="carousel-view-all">
              {viewAllLabel}
              <ChevronRightIcon size={15} />
            </Link>
          )}

          <div className="carousel-nav-group">
            <button
              ref={prevBtnRef}
              type="button"
              className="carousel-nav-btn"
              onClick={() => scrollByPage(-1)}
              disabled={!canScrollPrev}
              aria-label={`Scroll ${title} left`}
            >
              <ChevronLeftIcon size={18} />
            </button>
            <button
              ref={nextBtnRef}
              type="button"
              className="carousel-nav-btn"
              onClick={() => scrollByPage(1)}
              disabled={!canScrollNext}
              aria-label={`Scroll ${title} right`}
            >
              <ChevronRightIcon size={18} />
            </button>
          </div>
        </div>
      </div>

      <div
        className={`carousel-track-wrapper ${canScrollPrev ? "fade-left" : ""} ${canScrollNext ? "fade-right" : ""}`}
      >
        <div
          ref={trackRef}
          className="carousel-track"
          tabIndex={0}
          role="group"
          aria-label={`${title} items`}
        >
          {loading
            ? Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={`skeleton-${idx}`}
                  className="carousel-slide carousel-skeleton-card"
                  aria-hidden="true"
                />
              ))
            : items.slice(0, 20).map((item, idx) => (
                <div
                  key={`${item.media_type || "item"}-${item.id}`}
                  className="carousel-slide"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} of ${Math.min(items.length, 20)}`}
                >
                  <MovieCard
                    item={item}
                    onClick={() => onItemClick(item)}
                    rank={showRank ? idx + 1 : undefined}
                    badgeText={getBadgeText ? getBadgeText(item) : undefined}
                  />
                </div>
              ))}
        </div>
      </div>
    </section>
  );
};

export default CarouselRow;
