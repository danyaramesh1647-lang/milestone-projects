import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        maison<span>.</span>
      </Link>

      <div className="nav-links">
        <NavLink to="/">Shop</NavLink>

        <NavLink to="/cart" className="cart-link">
          Bag <span className="cart-count">{cartCount}</span>
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;