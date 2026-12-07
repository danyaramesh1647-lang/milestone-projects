import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  const { addToCart } = useCart();

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);

        const [productResponse, categoryResponse] =
          await Promise.all([
            fetch("https://fakestoreapi.com/products"),
            fetch("https://fakestoreapi.com/products/categories"),
          ]);

        if (!productResponse.ok || !categoryResponse.ok) {
          throw new Error("Unable to load products.");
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

    fetchProducts();
  }, []);

  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">THE ART OF EVERYDAY LIVING</p>
          <h1>Find pieces<br />that feel like you.</h1>
          <p>
            Thoughtfully selected finds for your everyday
            moments. Discover something beautiful.
          </p>
          <a href="#collection" className="hero-button">
            Explore collection →
          </a>
        </div>
      </section>

      <section className="collection" id="collection">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CURATED FOR YOU</p>
            <h2>Our collection</h2>
          </div>

          <span>{filteredProducts.length} pieces</span>
        </div>

        <div className="filters">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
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
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Sort by</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        {loading && (
          <div className="status-message">Finding beautiful things...</div>
        )}

        {error && (
          <div className="status-message error">
            {error}
            <button onClick={() => window.location.reload()}>
              Try again
            </button>
          </div>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <div className="status-message">
            No products found. Try another search.
          </div>
        )}

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <Link
                to={`/product/${product.id}`}
                className="product-image"
              >
                <img src={product.image} alt={product.title} />
              </Link>

              <div className="product-info">
                <p className="product-category">{product.category}</p>

                <Link to={`/product/${product.id}`}>
                  <h3>{product.title}</h3>
                </Link>

                <div className="product-bottom">
                  <p className="product-price">
                    ${product.price.toFixed(2)}
                  </p>

                  <span className="rating">
                    ★ {product.rating.rate}
                  </span>
                </div>

                <button
                  className="add-button"
                  onClick={() => addToCart(product)}
                >
                  Add to bag +
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        <h2>maison<span>.</span></h2>
        <p>A little something for every day.</p>
        <p>© 2026 maison. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;