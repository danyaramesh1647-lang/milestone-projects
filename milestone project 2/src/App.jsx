import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [categories, setCategories] = useState([]);
  const [sort, setSort] = useState("default");
  const [cart, setCart] = useState([]);

  // Fetch products and categories from the API
  useEffect(() => {
    async function fetchStoreData() {
      try {
        setLoading(true);
        setError("");

        const [productResponse, categoryResponse] = await Promise.all([
          fetch("https://fakestoreapi.com/products"),
          fetch("https://fakestoreapi.com/products/categories"),
        ]);

        if (!productResponse.ok || !categoryResponse.ok) {
          throw new Error("Unable to load store data.");
        }

        const productData = await productResponse.json();
        const categoryData = await categoryResponse.json();

        setProducts(productData);
        setCategories(categoryData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchStoreData();
  }, []);

  // Add a product to the cart
  function addToCart(product) {
    setCart((previousCart) => {
      const existingItem = previousCart.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });
  }

  // Calculate total cart items
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Search, filter and sort products
  const filteredProducts = products
    .filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((product) =>
      category === "all" ? true : product.category === category
    )
    .sort((a, b) => {
      if (sort === "low-high") {
        return a.price - b.price;
      }

      if (sort === "high-low") {
        return b.price - a.price;
      }

      return 0;
    });

  return (
    <div className="store">

      {/* Navigation */}
      <header className="navbar">
        <a href="/" className="brand">
          maison<span>.</span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#collection">Collection</a>
          <a href="#about">Our Story</a>
        </nav>

        <div className="cart-indicator">
          Bag <span>{cartCount}</span>
        </div>
      </header>

      {/* Hero section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">
            THE EVERYDAY EDIT — 2026
          </p>

          <h1>
            Find your
            <br />
            kind of <em>beautiful.</em>
          </h1>

          <p className="hero-description">
            Thoughtfully selected pieces for the little moments
            that make life feel special.
          </p>

          <a href="#collection" className="hero-button">
            Explore the collection <span>↗</span>
          </a>
        </div>

        <div className="hero-decoration">
          <span>LESS, BUT BETTER.</span>
          <div className="hero-circle">M.</div>
        </div>
      </section>

      {/* Product collection */}
      <main className="collection" id="collection">

        <div className="section-heading">
          <div>
            <p className="eyebrow">CURATED FOR YOU</p>
            <h2>
              The collection<span>.</span>
            </h2>
          </div>

          <p className="product-count">
            {filteredProducts.length} pieces
          </p>
        </div>

        {/* Search and filters */}
        <div className="filters">
          <input
            type="text"
            placeholder="Search the collection..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search products"
          />

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filter by category"
          >
            <option value="all">All categories</option>

            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            aria-label="Sort products"
          >
            <option value="default">Featured</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="status-message">
            Curating your collection...
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="status-message error-message">
            {error}

            <button onClick={() => window.location.reload()}>
              Try again
            </button>
          </div>
        )}

        {/* Empty search state */}
        {!loading && !error && filteredProducts.length === 0 && (
          <div className="status-message">
            No pieces found. Try another search.
          </div>
        )}

        {/* Product cards */}
        {!loading && !error && (
          <div className="product-grid">

            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>

                <div className="product-image">
                  <img
                    src={product.image}
                    alt={product.title}
                  />

                  <span className="product-category">
                    {product.category}
                  </span>
                </div>

                <div className="product-info">

                  <div className="product-title-row">
                    <h3>{product.title}</h3>

                    <span className="rating">
                      ★ {product.rating.rate}
                    </span>
                  </div>

                  <div className="product-bottom">
                    <p>
                      ${product.price.toFixed(2)}
                    </p>

                    <button
                      className="add-button"
                      onClick={() => addToCart(product)}
                    >
                      Add to bag +
                    </button>
                  </div>

                </div>
              </article>
            ))}

          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="footer" id="about">
        <a href="#home" className="brand">
          maison<span>.</span>
        </a>

        <p>Make room for things you love.</p>

        <span>
          © 2026 MAISON — THE EVERYDAY EDIT
        </span>
      </footer>

    </div>
  );
}

export default App;