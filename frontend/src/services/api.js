import axios from "axios";

// Configure your API base URL here
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const submitReview = async (reviewText) => {
  const response = await api.post("/getrate/", {
    review: reviewText,
  });
  return response.data;
};

export const getReviewSummary = async () => {
  const response = await api.get("/reviews/summary");
  return response.data;
};

export const getReviews = async (page = 1, limit = 20) => {
  const response = await api.get("/getreviews/", {
    params: {
      page,
      limit,
    },
  });
  return response.data;
};

export default api;
