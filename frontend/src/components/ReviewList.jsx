import { useState, useEffect } from "react";
import "./ReviewList.css";

const ReviewList = ({
  reviews,
  loading,
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const [expandedReviews, setExpandedReviews] = useState(new Set());

  // Reset expanded reviews when page changes
  useEffect(() => {
    setExpandedReviews(new Set());
  }, [currentPage]);

  const WORD_LIMIT = 40;

  const getWordCount = (text) => {
    if (!text) return 0;
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
  };

  const truncateText = (text, wordLimit) => {
    if (!text) return "";
    const words = text.trim().split(/\s+/);
    if (words.length <= wordLimit) return text;
    return words.slice(0, wordLimit).join(" ") + "...";
  };

  const toggleReview = (reviewId) => {
    setExpandedReviews((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(reviewId)) {
        newSet.delete(reviewId);
      } else {
        newSet.add(reviewId);
      }
      return newSet;
    });
  };

  const renderStars = (rating) => {
    return [1, 2, 3, 4, 5].map((star) => (
      <span key={star} className={`star ${star <= rating ? "filled" : ""}`}>
        ★
      </span>
    ));
  };

  const getRatingColor = (rating) => {
    if (rating >= 4.5) return "#22c55e";
    if (rating >= 4) return "#84cc16";
    if (rating >= 3.5) return "#eab308";
    if (rating >= 3) return "#f59e0b";
    return "#ef4444";
  };

  const getRatingGradient = (rating) => {
    if (rating >= 4.5)
      return "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)";
    if (rating >= 4) return "linear-gradient(135deg, #84cc16 0%, #65a30d 100%)";
    if (rating >= 3.5)
      return "linear-gradient(135deg, #eab308 0%, #ca8a04 100%)";
    if (rating >= 3) return "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)";
    return "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)";
  };

  if (loading && reviews.length === 0) {
    return (
      <div className="review-list-container">
        <h2 className="reviews-section-title">All Reviews</h2>
        <div className="loading-state">Loading reviews...</div>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="review-list-container">
        <h2 className="reviews-section-title">All Reviews</h2>
        <div className="no-reviews">No reviews to display yet.</div>
      </div>
    );
  }

  return (
    <div className="review-list-container">
      <h2 className="reviews-section-title">All Reviews</h2>
      <div className="reviews-grid">
        {reviews.map((review, index) => {
          const reviewId = review.id || index;
          const reviewText = review.review || "";
          const wordCount = getWordCount(reviewText);
          const isLongReview = wordCount > WORD_LIMIT;
          const isExpanded = expandedReviews.has(reviewId);
          const displayText = isLongReview && !isExpanded 
            ? truncateText(reviewText, WORD_LIMIT) 
            : reviewText;

          return (
            <div key={reviewId} className="review-item">
              <div className="review-header">
                <div className="review-rating">
                  <div
                    className="rating-badge"
                    style={{ background: getRatingGradient(review.rating) }}
                  >
                    {review.rating}★
                  </div>
                  <div className="rating-stars">{renderStars(review.rating)}</div>
                </div>
                {review.date && (
                  <div className="review-date">
                    {new Date(review.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </div>
                )}
              </div>
              <div className="review-text">{displayText}</div>
              {isLongReview && (
                <button
                  className="read-more-button"
                  onClick={() => toggleReview(reviewId)}
                >
                  {isExpanded ? "Read less" : "Read more"}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-button"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1 || loading}
          >
            ← Previous
          </button>

          <div className="pagination-info">
            Page {currentPage} of {totalPages}
          </div>

          <button
            className="pagination-button"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages || loading}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

export default ReviewList;
