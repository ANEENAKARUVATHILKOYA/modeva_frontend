import { Link } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ product }) {
  const price = Number(product.price);
  const discount = Number(product.discount_percentage || 0);
  const finalPrice = price * (1 - discount / 100);

  return (
    <Link
      to={`/products/${product.id}`}
      className="product-card"
    >
      <div className="product-card-image">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            loading="lazy"
          />
        ) : (
          <span>MODEVA</span>
        )}
      </div>

      <h3>{product.name}</h3>

      <div className="product-card-prices">
        <span className="product-final-price">
          ${finalPrice.toFixed(2)}
        </span>

        {discount > 0 && (
          <>
            <span className="product-old-price">
              ${price.toFixed(2)}
            </span>

            <span className="product-discount">
              -{discount}%
            </span>
          </>
        )}
      </div>
    </Link>
  );
}

export default ProductCard;
