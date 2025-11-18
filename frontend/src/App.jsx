import { useState, useEffect } from "react";
import Header from "./components/Header";
import ReviewSummary from "./components/ReviewSummary";
import ReviewList from "./components/ReviewList";
import { getReviewSummary, getReviews, submitReview } from "./services/api";
import "./App.css";
import Footer from "./components/Footer";

function App() {
  const [summary, setSummary] = useState({});
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const reviewsPerPage = 20;

  const fetchSummary = async () => {
    try {
      setError(null);
      const data = await getReviewSummary();
      setSummary(data);
    } catch (error) {
      console.error("Error fetching summary:", error);
      const errorMessage = error.response
        ? `Failed to fetch summary: ${error.response.status} ${error.response.statusText}`
        : error.code === "ECONNREFUSED" ||
          error.message.includes("Network Error")
        ? "Cannot connect to backend server. Please ensure the server is running."
        : "Failed to fetch review summary. Please try again later.";
      setError(errorMessage);
    }
  };

  const fetchReviews = async (page = 1) => {
    try {
      setLoading(true);
      setError(null);
      const data = await getReviews(page, reviewsPerPage);
      const reviewsData = data.reviews || data;

      // Sort reviews by date (most recent first)
      const sortedReviews = Array.isArray(reviewsData)
        ? [...reviewsData].sort((a, b) => {
            const dateA = a.date ? new Date(a.date).getTime() : 0;
            const dateB = b.date ? new Date(b.date).getTime() : 0;
            return dateB - dateA; // Descending order (newest first)
          })
        : reviewsData;

      setReviews(sortedReviews);
      // If API returns pagination info, use it; otherwise calculate
      if (data.totalPages) {
        setTotalPages(data.totalPages);
      } else if (data.total) {
        setTotalPages(Math.ceil(data.total / reviewsPerPage));
      }
      setCurrentPage(page);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      const errorMessage = error.response
        ? `Failed to fetch reviews: ${error.response.status} ${error.response.statusText}`
        : error.code === "ECONNREFUSED" ||
          error.message.includes("Network Error")
        ? "Cannot connect to backend server. Please ensure the server is running."
        : "Failed to fetch reviews. Please try again later.";
      setError(errorMessage);
      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
    fetchReviews(1);
  }, []);

  const handleReviewSubmit = async (reviewText) => {
    try {
      setLoading(true);
      await submitReview(reviewText);
      // Refresh data after submission
      await Promise.all([fetchSummary(), fetchReviews(currentPage)]);
    } catch (error) {
      console.error("Error submitting review:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page) => {
    fetchReviews(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Header onSubmit={handleReviewSubmit} loading={loading} />

      {error && (
        <div className="api-error-banner">
          <div className="api-error-content">
            <span className="error-icon">⚠️</span>
            <span className="error-text">{error}</span>
            <button
              className="error-close"
              onClick={() => setError(null)}
              aria-label="Close error"
            >
              ×
            </button>
          </div>
        </div>
      )}

      <div className="app">
        <div className="app-content">
          <ReviewSummary summary={summary} />

          <ReviewList
            reviews={reviews}
            loading={loading}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      </div>
      <Footer/>
    </>
  );
}

export default App;
