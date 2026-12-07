import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="not-found">
      <p className="eyebrow">OOPS! WRONG TURN</p>
      <h1>404</h1>
      <h2>This page wandered off.</h2>
      <p>The page you're looking for doesn't exist.</p>

      <Link to="/" className="hero-button">
        Back to home →
      </Link>
    </section>
  );
}

export default NotFound;