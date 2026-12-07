import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    cartTotal,
  } = useCart();

  if (cart.length === 0) {
    return (
      <section className="cart-page empty-cart">
        <p className="eyebrow">YOUR BAG</p>
        <h1>A little empty here.</h1>
        <p>Looks like you haven't found your favourites yet.</p>
        <Link to="/" className="hero-button">
          Continue shopping →
        </Link>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <p className="eyebrow">YOUR SELECTION</p>
      <h1>Your shopping bag</h1>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <article className="cart-item" key={item.id}>
              <img src={item.image} alt={item.title} />

              <div className="cart-item-info">
                <p className="product-category">{item.category}</p>
                <h3>{item.title}</h3>
                <p>${item.price.toFixed(2)}</p>

                <div className="quantity-controls">
                  <button onClick={() => decreaseQuantity(item.id)}>
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => increaseQuantity(item.id)}>
                    +
                  </button>
                </div>

                <button
                  className="remove-button"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>

              <strong>
                ${(item.price * item.quantity).toFixed(2)}
              </strong>
            </article>
          ))}
        </div>

        <aside className="cart-summary">
          <h2>Order summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <strong>${cartTotal.toFixed(2)}</strong>
          </div>

          <button className="checkout-button" disabled>
            Checkout coming soon
          </button>

          <Link to="/" className="continue-link">
            ← Continue shopping
          </Link>
        </aside>
      </div>
    </section>
  );
}

export default Cart;