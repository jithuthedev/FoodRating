import { useMemo } from "react";
import "./ReviewSummary.css";

const ReviewSummary = ({ summary }) => {
  const { totalReviews, starDistribution, averageRating } = useMemo(() => {
    if (!summary || Object.keys(summary).length === 0) {
      return { totalReviews: 0, starDistribution: {}, averageRating: 0 };
    }

    const distribution = {};
    let total = 0;
    let weightedSum = 0;

    Object.keys(summary).forEach((key) => {
      const star = parseInt(key.replace("star", "")) || parseInt(key);
      if (star >= 1 && star <= 5) {
        const count = summary[key];
        distribution[star] = count;
        total += count;
        weightedSum += star * count;
      }
    });

    const average = total > 0 ? (weightedSum / total).toFixed(1) : 0;

    return {
      totalReviews: total,
      starDistribution: distribution,
      averageRating: average,
    };
  }, [summary]);

  const getBarWidth = (star) => {
    if (totalReviews === 0) return 0;
    const count = starDistribution[star] || 0;
    return (count / totalReviews) * 100;
  };

  if (totalReviews === 0) {
    return (
      <div className="review-summary-container">
        <div className="review-summary-card">
          <h2>Review Summary</h2>
          <div className="no-reviews">
            No reviews yet. Be the first to review!
          </div>
        </div>
      </div>
    );
  }

  const getRatingColor = (rating) => {
    if (rating >= 4.5) return "#22c55e";
    if (rating >= 4) return "#84cc16";
    if (rating >= 3.5) return "#eab308";
    if (rating >= 3) return "#f59e0b";
    return "#ef4444";
  };

  const getBarColor = (star) => {
    const colors = {
      5: "linear-gradient(90deg, #22c55e 0%, #16a34a 100%)",
      4: "linear-gradient(90deg, #84cc16 0%, #65a30d 100%)",
      3: "linear-gradient(90deg, #eab308 0%, #ca8a04 100%)",
      2: "linear-gradient(90deg, #f59e0b 0%, #d97706 100%)",
      1: "linear-gradient(90deg, #ef4444 0%, #dc2626 100%)",
    };
    return colors[star] || colors[3];
  };

  return (
    <div className="review-summary-container">
      <div className="review-summary-card">
        <div className="summary-header-modern">
          <div className="header-title">
            <span className="title-icon">⭐</span>
            <h2>Rating Overview</h2>
          </div>
        </div>

        <div className="average-rating-modern">
          <div className="rating-main">
            <div
              className="rating-circle"
              style={{
                background: `linear-gradient(135deg, ${getRatingColor(
                  averageRating
                )} 0%, ${getRatingColor(averageRating)}dd 100%)`,
              }}
            >
              <div className="rating-value-modern">{averageRating}</div>
            </div>
            <div className="rating-info">
              <div className="rating-stars-modern">
                {[1, 2, 3, 4, 5].map((star) => {
                  const rating = parseFloat(averageRating);
                  const floorRating = Math.floor(rating);
                  const decimalPart = rating % 1;
                  let starClass = "";
                  let fillPercentage = 0;
                  
                  if (star <= floorRating) {
                    starClass = "filled";
                  } else if (star === floorRating + 1 && decimalPart > 0) {
                    starClass = "partially-filled";
                    fillPercentage = decimalPart * 100;
                  } else {
                    starClass = "";
                  }
                  
                  return (
                    <span
                      key={star}
                      className={`star-modern ${starClass}`}
                      style={fillPercentage > 0 ? {
                        '--fill-percentage': `${fillPercentage}%`
                      } : {}}
                    >
                      ★
                    </span>
                  );
                })}
              </div>
              <div className="rating-count-modern">
                {totalReviews} {totalReviews === 1 ? "Review" : "Reviews"}
              </div>
            </div>
          </div>
        </div>

        <div className="breakdown-section">
          <div className="breakdown-title">Rating Distribution</div>
          <div className="star-breakdown-modern">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = starDistribution[star] || 0;
              const percentage =
                totalReviews > 0
                  ? ((count / totalReviews) * 100).toFixed(0)
                  : 0;

              return (
                <div key={star} className="star-row-modern">
                  <div className="star-label-modern">
                    <span className="star-number-modern">{star}</span>
                    <span className="star-icon-modern">★</span>
                  </div>
                  <div className="bar-container-modern">
                    <div
                      className="bar-fill-modern"
                      style={{
                        width: `${getBarWidth(star)}%`,
                        background: getBarColor(star),
                      }}
                    >
                      {getBarWidth(star) > 15 && (
                        <span className="bar-percentage">{percentage}%</span>
                      )}
                    </div>
                  </div>
                  <div className="star-count-modern">{count}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewSummary;
