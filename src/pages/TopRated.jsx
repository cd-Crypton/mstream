import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import MovieRow from "../components/MovieRow";
import Modal from "../components/Modal";
import { useTMDB } from "../hooks/useTMDB";
import { useSEO } from "../hooks/useSEO";
import { ChevronLeftIcon, ChevronRightIcon } from "../components/Icons";

const TopRated = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [items, setItems] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const mediaType = searchParams.get("type") === "tv" ? "tv" : "movie";
  const page = Math.max(1, parseInt(searchParams.get("page"), 10) || 1);

  useSEO({
    title:
      mediaType === "tv"
        ? "Top Rated Free TV Series Online — Best TV Series Stream | MStream"
        : "Top Rated Free Movies Online — Best Movie Stream | MStream",
    description:
      mediaType === "tv"
        ? "Watch the highest-rated free TV series and acclaimed shows of all time online in HD on MStream."
        : "Watch the highest-rated free movies and acclaimed cinema of all time online in HD on MStream.",
    keywords:
      "top rated movies, top rated TV series, free movies, free TV series, movie stream, TV series stream, MStream",
    canonicalPath: mediaType === "tv" ? "/top-rated?type=tv" : "/top-rated",
  });

  const {
    movieGenres,
    tvGenres,
    fetchTopRatedMovies,
    fetchTopRatedTV,
    fetchCredits,
  } = useTMDB();

  const loadTopRated = useCallback(async () => {
    try {
      setLoading(true);
      const { results, totalPages: pages } =
        mediaType === "tv"
          ? await fetchTopRatedTV({ page })
          : await fetchTopRatedMovies({ page });
      setItems(results);
      setTotalPages(pages);
    } catch (error) {
      console.error("Failed to fetch top rated titles:", error);
    } finally {
      setLoading(false);
    }
  }, [fetchTopRatedMovies, fetchTopRatedTV, mediaType, page]);

  useEffect(() => {
    loadTopRated();
  }, [loadTopRated]);

  const handleTypeChange = (nextType) => {
    if (nextType === mediaType) return;
    setSearchParams({ type: nextType, page: "1" });
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setSearchParams({ type: mediaType, page: String(newPage) });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleItemClick = async (item) => {
    const genreMap = mediaType === "movie" ? movieGenres : tvGenres;
    const genreNames =
      item.genre_ids?.map((id) => genreMap.get(id)).filter(Boolean) || [];
    const cast = await fetchCredits(mediaType, item.id);

    setSelectedItem({
      ...item,
      type: mediaType,
      genres: genreNames,
      cast: cast.join(", ") || "N/A",
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
  };

  const renderPagination = () => {
    const pages = [];
    const maxVisible = 5;
    let startPage = Math.max(1, page - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage + 1 < maxVisible) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          type="button"
          className={`pagination-btn ${i === page ? "active" : ""}`}
          onClick={() => handlePageChange(i)}
        >
          {i}
        </button>,
      );
    }

    return (
      <div className="pagination">
        <button
          type="button"
          className="pagination-btn"
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 1}
        >
          <ChevronLeftIcon size={16} />
          Previous
        </button>

        {startPage > 1 && (
          <>
            <button
              type="button"
              className="pagination-btn"
              onClick={() => handlePageChange(1)}
            >
              1
            </button>
            {startPage > 2 && <span className="pagination-ellipsis">...</span>}
          </>
        )}

        {pages}

        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && (
              <span className="pagination-ellipsis">...</span>
            )}
            <button
              type="button"
              className="pagination-btn"
              onClick={() => handlePageChange(totalPages)}
            >
              {totalPages}
            </button>
          </>
        )}

        <button
          type="button"
          className="pagination-btn"
          onClick={() => handlePageChange(page + 1)}
          disabled={page === totalPages}
        >
          Next
          <ChevronRightIcon size={16} />
        </button>
      </div>
    );
  };

  return (
    <div className="popular-page">
      <div className="page-header">
        <h1>Top Rated</h1>
        <p>Highest-rated cinema and acclaimed television of all time</p>

        <div style={{ marginTop: "18px" }}>
          <div
            className="segmented-pill"
            role="tablist"
            aria-label="Top rated media type"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mediaType === "movie"}
              className={`pill-btn ${mediaType === "movie" ? "active" : ""}`}
              onClick={() => handleTypeChange("movie")}
            >
              Movies
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mediaType === "tv"}
              className={`pill-btn ${mediaType === "tv" ? "active" : ""}`}
              onClick={() => handleTypeChange("tv")}
            >
              TV Shows
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading-screen">
          <div className="loading-spinner"></div>
          <p>
            Loading top rated {mediaType === "movie" ? "movies" : "TV shows"}...
          </p>
        </div>
      ) : (
        <>
          <div className="content-rows">
            <MovieRow
              title={`Top Rated ${mediaType === "movie" ? "Movies" : "TV Shows"} (Page ${page})`}
              items={items}
              onItemClick={handleItemClick}
            />
          </div>
          {totalPages > 1 && renderPagination()}
        </>
      )}

      {isModalOpen && selectedItem && (
        <Modal item={selectedItem} onClose={closeModal} />
      )}
    </div>
  );
};

export default TopRated;
