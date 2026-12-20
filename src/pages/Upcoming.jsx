import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import MovieRow from "../components/MovieRow";
import Modal from "../components/Modal";
import { useTMDB } from "../hooks/useTMDB";
import { useSEO } from "../hooks/useSEO";
import { ChevronLeftIcon, ChevronRightIcon } from "../components/Icons";

const Upcoming = () => {
  useSEO({
    title: "Upcoming Movies & New Releases — Free Movie Stream | MStream",
    description:
      "Explore upcoming movies and new theatrical releases coming soon to MStream. Track release dates and stream free movies online.",
    keywords:
      "upcoming movies, new movie releases, free movies, movie stream, free streaming movie websites, MStream upcoming",
    canonicalPath: "/upcoming",
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const [movies, setMovies] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const page = Math.max(1, parseInt(searchParams.get("page"), 10) || 1);

  const { movieGenres, fetchUpcomingMovies, fetchCredits } = useTMDB();

  const loadUpcoming = useCallback(async () => {
    try {
      setLoading(true);
      const { results, totalPages: pages } = await fetchUpcomingMovies({
        page,
      });
      setMovies(results);
      setTotalPages(pages);
    } catch (error) {
      console.error("Failed to fetch upcoming movies:", error);
    } finally {
      setLoading(false);
    }
  }, [fetchUpcomingMovies, page]);

  useEffect(() => {
    loadUpcoming();
  }, [loadUpcoming]);

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setSearchParams({ page: String(newPage) });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleItemClick = async (item) => {
    const genreNames =
      item.genre_ids?.map((id) => movieGenres.get(id)).filter(Boolean) || [];
    const cast = await fetchCredits("movie", item.id);

    setSelectedItem({
      ...item,
      type: "movie",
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
        <h1>Upcoming Movies</h1>
        <p>Movies releasing soon in theaters and streaming</p>
      </div>

      {loading ? (
        <div className="loading-screen">
          <div className="loading-spinner"></div>
          <p>Loading upcoming releases...</p>
        </div>
      ) : (
        <>
          <div className="content-rows">
            <MovieRow
              title={`Upcoming Releases (Page ${page})`}
              items={movies}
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

export default Upcoming;
