import { useState, useRef, useEffect } from "react";
import "./ReviewForm.css";

const ReviewForm = ({ onSubmit, loading }) => {
  const [reviewText, setReviewText] = useState("");
  const [error, setError] = useState("");
  const textareaRef = useRef(null);

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [reviewText]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!reviewText.trim()) {
      setError("Please write a review before submitting.");
      return;
    }

    if (reviewText.trim().length < 3) {
      setError("Review must be at least 3 characters long.");
      return;
    }

    try {
      await onSubmit(reviewText);
      setReviewText("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to submit review. Please try again."
      );
    }
  };

  const handleInputChange = (e) => {
    setReviewText(e.target.value);
    // Clear error when user starts typing
    if (error) {
      setError("");
    }
  };

  return (
    <>
      <div className="review-form-container">
        <form onSubmit={handleSubmit} className="review-form">
          <div className="input-wrapper">
            <textarea
              id="review"
              ref={textareaRef}
              value={reviewText}
              onChange={handleInputChange}
              placeholder="Write your review here..."
              disabled={loading}
              className="review-input"
              rows={1}
            />
            <button
              type="submit"
              className="submit-button"
              disabled={loading || !reviewText.trim()}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Submitting...
                </>
              ) : (
                "Submit"
              )}
            </button>
          </div>
        </form>
      </div>

      {error && (
        <div className="error-banner">
          <div className="error-banner-content">
            <span className="error-icon">⚠️</span>
            <span className="error-text">{error}</span>
            <button
              className="error-close"
              onClick={() => setError("")}
              aria-label="Close error"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ReviewForm;
