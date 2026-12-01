import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ProductCard from "../ProductCard/ProductCard";
import "./NewArrivals.css";

function NewArrivals() {
  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  const newArrivalIds = [1, 2, 3, 4];

  const newArrivals = newArrivalIds
    .map((id) =>
      products.find((product) => Number(product.id) === id)
    )
    .filter(Boolean);

  return (
    <section className="new-arrivals">
      <h2>NEW ARRIVALS</h2>

      {loading && <p className="products-message">Loading products...</p>}

      {error && <p className="products-error">{error}</p>}

      {!loading && !error && (
        <>
          <div className="new-arrivals-grid">
            {newArrivals.map((product) => (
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

export default NewArrivals;
