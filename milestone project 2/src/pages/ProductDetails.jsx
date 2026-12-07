import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found.");
        }

        const data = await response.json();

        if (!data || !data.id) {
          throw new Error("Product not found.");
        }

        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) {
    return <div className="status-message">Loading product...</div>;
  }

  if (error) {
    return (
      <div className="status-message error">
        {error}
        <Link to="/">Back to shop</Link>
      </div>
    );
  }

  return (
    <section className="details-page">
      <Link to="/" className="back-link">← Back to collection</Link>

      <div className="details-container">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">
          <p className="eyebrow">{product.category}</p>

          <h1>{product.title}</h1>

          <div className="details-rating">
            ★ {product.rating.rate} / 5
            <span>({product.rating.count} reviews)</span>
          </div>

          <h2>${product.price.toFixed(2)}</h2>

          <p className="details-description">
            {product.description}
          </p>

          <button
            className="add-button details-add"
            onClick={() => addToCart(product)}
          >
            Add to bag +
          </button>

          <p className="delivery-note">
            Thoughtfully selected. Made for everyday living.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;