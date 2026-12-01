import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ProductCard from "../ProductCard/ProductCard";
import "./TopSelling.css";

function TopSelling() {
  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  const topSellingIds = [6, 7, 8, 9];

  const topSelling = topSellingIds
    .map((id) =>
      products.find((product) => Number(product.id) === id)
    )
    .filter(Boolean);

  return (
    <section className="top-selling">
      <h2>TOP SELLING</h2>

      {loading && <p className="products-message">Loading products...</p>}

      {error && <p className="products-error">{error}</p>}

      {!loading && !error && (
        <>
          <div className="top-selling-grid">
            {topSelling.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>

          <Link to="/products" className="section-view-btn">
            View All
          </Link>
        </>
      )}
    </section>
  );
}

export default TopSelling;
