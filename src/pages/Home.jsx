import { useState, useEffect, useCallback } from "react";
import BannerSlider from "../components/BannerSlider";
import CarouselRow from "../components/CarouselRow";
import Modal from "../components/Modal";
import { useTMDB } from "../hooks/useTMDB";
import { useSEO } from "../hooks/useSEO";
import "./Home.css";

const formatShortDate = (dateStr) => {
  if (!dateStr) return null;
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
};

const Home = () => {
  useSEO({
    title:
      "MStream — Free Streaming Movie & TV Series Website | Watch Online Free",
    description:
      "MStream is a fast free streaming movie website for watching free movies, free TV series, and anime online in HD. Instant movie stream and TV series stream with no signup required.",
    canonicalPath: "/",
  });

  const [nowPlayingMovies, setNowPlayingMovies] = useState([]);

  // Trending Hub state (category x timeWindow)
  const [trendingCategory, setTrendingCategory] = useState("movie");
  const [timeWindow, setTimeWindow] = useState("week");
  const [trendingItems, setTrendingItems] = useState([]);
  const [trendingLoading, setTrendingLoading] = useState(true);

  // Discovery rows state
  const [upcomingMovies, setUpcomingMovies] = useState([]);

  const [topRatedType, setTopRatedType] = useState("movie");
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [topRatedTV, setTopRatedTV] = useState([]);

  const [tvScheduleTab, setTvScheduleTab] = useState("airing_today");
  const [airingTodayTV, setAiringTodayTV] = useState([]);
  const [onTheAirTV, setOnTheAirTV] = useState([]);

  // Modal state
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const {
    movieGenres,
    tvGenres,
    fetchTrending,
    fetchTrendingAnime,
    fetchNowPlaying,
    fetchUpcomingMovies,
    fetchTopRatedMovies,
    fetchTopRatedTV,
    fetchAiringTodayTV,
    fetchOnTheAirTV,
    fetchCredits,
  } = useTMDB();

  const loadTrending = useCallback(
    async (category, windowPeriod) => {
      try {
        setTrendingLoading(true);
        let data = [];
        if (category === "anime") {
          data = await fetchTrendingAnime(windowPeriod);
        } else {
          const raw = await fetchTrending(category, windowPeriod);
          data = raw.map((item) => ({ ...item, media_type: category }));
        }
        setTrendingItems(data);
      } catch (error) {
        console.error("Failed to fetch trending data:", error);
      } finally {
        setTrendingLoading(false);
      }
    },
    [fetchTrending, fetchTrendingAnime],
  );

  useEffect(() => {
    let active = true;

    const initializeData = async () => {
      try {
        setLoading(true);
        const [
          nowPlaying,
          initialTrending,
          upcoming,
          topMovies,
          topTV,
          airingToday,
          onTheAir,
        ] = await Promise.all([
          fetchNowPlaying(),
          fetchTrending("movie", "week"),
          fetchUpcomingMovies({ page: 1 }),
          fetchTopRatedMovies({ page: 1 }),
          fetchTopRatedTV({ page: 1 }),
          fetchAiringTodayTV({ page: 1 }),
          fetchOnTheAirTV({ page: 1 }),
        ]);

        if (!active) return;

        setNowPlayingMovies(nowPlaying);
        setTrendingItems(
          initialTrending.map((item) => ({ ...item, media_type: "movie" })),
        );
        setTrendingLoading(false);
        setUpcomingMovies(upcoming.results);
        setTopRatedMovies(topMovies.results);
        setTopRatedTV(topTV.results);
        setAiringTodayTV(airingToday.results);
        setOnTheAirTV(onTheAir.results);
      } catch (error) {
        console.error("Failed to initialize home data:", error);
      } finally {
        if (active) setLoading(false);
      }
    };

    initializeData();

    return () => {
      active = false;
    };
  }, [
    fetchNowPlaying,
    fetchTrending,
    fetchUpcomingMovies,
    fetchTopRatedMovies,
    fetchTopRatedTV,
    fetchAiringTodayTV,
    fetchOnTheAirTV,
  ]);

  const handleTrendingCategoryChange = (nextCategory) => {
    if (nextCategory === trendingCategory) return;
    setTrendingCategory(nextCategory);
    loadTrending(nextCategory, timeWindow);
  };

  const handleTimeWindowChange = (nextWindow) => {
    if (nextWindow === timeWindow) return;
    setTimeWindow(nextWindow);
    loadTrending(trendingCategory, nextWindow);
  };

  const handleItemClick = async (item) => {
    const type =
      item.media_type === "movie" ||
      (!item.media_type && item.release_date)
        ? "movie"
        : "tv";
    const genreMap = type === "movie" ? movieGenres : tvGenres;
    const genreNames =
      item.genre_ids?.map((id) => genreMap.get(id)).filter(Boolean) || [];

    const cast = await fetchCredits(type, item.id);

    setSelectedItem({
      ...item,
      type,
      genres: genreNames,
      cast: cast.join(", ") || "N/A",
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p>Loading curated cinema...</p>
      </div>
    );
  }

  const trendingViewAllMap = {
    movie: "/movies",
    tv: "/tv-shows",
    anime: "/tv-shows?with_genres=16",
  };

  const topRatedItems = topRatedType === "movie" ? topRatedMovies : topRatedTV;
  const tvScheduleItems =
    tvScheduleTab === "airing_today" ? airingTodayTV : onTheAirTV;

  return (
    <div className="home-page">
      {/* Hero Banner with Now Playing Movies */}
      {nowPlayingMovies.length > 0 && (
        <BannerSlider
          movies={nowPlayingMovies.slice(0, 10)}
          onItemClick={handleItemClick}
        />
      )}

      <div className="content-rows home-sections">
        {/* 1. Unified Trending Hub (Movies / TV Shows / Anime x Today / This Week) */}
        <CarouselRow
          title="Trending Now"
          items={trendingItems}
          onItemClick={handleItemClick}
          showRank
          loading={trendingLoading}
          viewAllTo={trendingViewAllMap[trendingCategory]}
          viewAllLabel="Explore"
          headerControls={
            <div className="home-controls-cluster">
              <div
                className="segmented-pill"
                role="tablist"
                aria-label="Trending category"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={trendingCategory === "movie"}
                  className={`pill-btn ${trendingCategory === "movie" ? "active" : ""}`}
                  onClick={() => handleTrendingCategoryChange("movie")}
                >
                  Movies
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={trendingCategory === "tv"}
                  className={`pill-btn ${trendingCategory === "tv" ? "active" : ""}`}
                  onClick={() => handleTrendingCategoryChange("tv")}
                >
                  TV Shows
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={trendingCategory === "anime"}
                  className={`pill-btn ${trendingCategory === "anime" ? "active" : ""}`}
                  onClick={() => handleTrendingCategoryChange("anime")}
                >
                  Anime
                </button>
              </div>

              <div
                className="segmented-pill segmented-pill-subtle"
                role="tablist"
                aria-label="Trending time window"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={timeWindow === "day"}
                  className={`pill-btn ${timeWindow === "day" ? "active" : ""}`}
                  onClick={() => handleTimeWindowChange("day")}
                >
                  Today
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={timeWindow === "week"}
                  className={`pill-btn ${timeWindow === "week" ? "active" : ""}`}
                  onClick={() => handleTimeWindowChange("week")}
                >
                  This Week
                </button>
              </div>
            </div>
          }
        />

        {/* 2. Upcoming Movies */}
        <CarouselRow
          title="Upcoming Movies"
          items={upcomingMovies}
          onItemClick={handleItemClick}
          viewAllTo="/upcoming"
          viewAllLabel="View All"
          getBadgeText={(item) => formatShortDate(item.release_date)}
        />

        {/* 3. Top Rated (Movies | TV Shows) */}
        <CarouselRow
          title="Top Rated"
          items={topRatedItems}
          onItemClick={handleItemClick}
          viewAllTo={
            topRatedType === "tv" ? "/top-rated?type=tv" : "/top-rated"
          }
          viewAllLabel="View All"
          headerControls={
            <div
              className="segmented-pill"
              role="tablist"
              aria-label="Top rated media type"
            >
              <button
                type="button"
                role="tab"
                aria-selected={topRatedType === "movie"}
                className={`pill-btn ${topRatedType === "movie" ? "active" : ""}`}
                onClick={() => setTopRatedType("movie")}
              >
                Movies
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={topRatedType === "tv"}
                className={`pill-btn ${topRatedType === "tv" ? "active" : ""}`}
                onClick={() => setTopRatedType("tv")}
              >
                TV Shows
              </button>
            </div>
          }
        />

        {/* 4. TV Series Schedule (Airing Today | On The Air) */}
        <CarouselRow
          title="TV Series"
          items={tvScheduleItems}
          onItemClick={handleItemClick}
          viewAllTo="/tv-shows"
          viewAllLabel="All TV"
          headerControls={
            <div
              className="segmented-pill"
              role="tablist"
              aria-label="TV series broadcast schedule"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tvScheduleTab === "airing_today"}
                className={`pill-btn ${tvScheduleTab === "airing_today" ? "active" : ""}`}
                onClick={() => setTvScheduleTab("airing_today")}
              >
                Airing Today
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tvScheduleTab === "on_the_air"}
                className={`pill-btn ${tvScheduleTab === "on_the_air" ? "active" : ""}`}
                onClick={() => setTvScheduleTab("on_the_air")}
              >
                On The Air
              </button>
            </div>
          }
        />
      </div>

      {isModalOpen && selectedItem && (
        <Modal item={selectedItem} onClose={closeModal} />
      )}
    </div>
  );
};

export default Home;
