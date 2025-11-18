import ReviewForm from "./ReviewForm";
import "./Header.css";

const Header = ({ onSubmit, loading }) => {
  return (
    <header className="app-header">
      <h1>Food Reviews & Rating</h1>
      <p>Share your dining experience, we will rate it for you</p>
      <ReviewForm onSubmit={onSubmit} loading={loading} />
    </header>
  );
};

export default Header;

