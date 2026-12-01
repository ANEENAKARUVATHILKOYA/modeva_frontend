import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";

import { getProductById } from "../redux/slices/productSlice";
import { addToCart } from "../redux/slices/cartSlice";

import ProductCard from "../components/ProductCard/ProductCard";
import "./ProductDetails.css";

const GALLERY_VIEWS = ["Front View", "Back View", "Detail View"];

const COLOR_SWATCHES = {
  black: "#171717",
  white: "#ffffff",
  beige: "#d9c4a5",
  cream: "#f2e6cf",
  brown: "#8b5e3c",
  navy: "#182c50",
  blue: "#4169a1",
  "light blue": "#91b8d8",
  "dark blue": "#243e68",
  red: "#c83b3b",
  green: "#477b55",
  grey: "#999999",
  gray: "#999999",
  pink: "#e9a9bb",
  purple: "#79539a",
  yellow: "#e9c64a",
  olive: "#777b42",
};

const getColorStyle = (color) => {
  const normalizedColor = String(color || "").trim().toLowerCase();

  return {
    backgroundColor:
      COLOR_SWATCHES[normalizedColor] || normalizedColor || "#cccccc",
    border:
      normalizedColor === "white" || normalizedColor === "#ffffff"
        ? "1px solid #cccccc"
        : "1px solid transparent",
  };
};

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const {
    products,
    selectedProduct,
    detailsLoading,
    detailsError,
  } = useSelector((state) => state.products);

  const {
    actionLoading: cartLoading,
    actionError: cartError,
  } = useSelector((state) => state.cart);

  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [cartMessage, setCartMessage] = useState("");

  // Fetch product details
  useEffect(() => {
    dispatch(getProductById(id));
  }, [dispatch, id]);

  // Reset selections when product ID changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSelectedColor("");
    setSelectedSize("");
    setSelectedImageIndex(0);
    setQuantity(1);
    setCartMessage("");
  }, [id]);

  if (detailsLoading) {
    return (
      <div className="product-details-message">
        <div className="loading-spinner"></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  if (detailsError || !selectedProduct) {
    return (
      <div className="product-details-message">
        <h2>{detailsError || "Product not found."}</h2>
        <Link to="/products" className="back-to-shop">
          Back to Shop
        </Link>
      </div>
    );
  }

  const product = selectedProduct;
  const variants = product.variants || [];
  const productImages = product.images || [];

  // Get available colors from in-stock variants.
  // The database will contain two shades for each product.
  const availableColors = [
    ...new Set(
      variants
        .filter((variant) => Number(variant.stock) > 0)
        .map((variant) => variant.color)
        .filter(Boolean)
    ),
  ];

  // Use the first available color as the initial selection.
  const activeColor = selectedColor || availableColors[0] || "";

  // Get sizes available for the selected color.
  const availableSizes = [
    ...new Set(
      variants
        .filter(
          (variant) =>
            variant.color === activeColor &&
            Number(variant.stock) > 0
        )
        .map((variant) => variant.size)
    ),
  ];

  // Find the selected product variant.
  const selectedVariant = variants.find(
    (variant) =>
      variant.color === activeColor &&
      variant.size === selectedSize &&
      Number(variant.stock) > 0
  );

  // Get images belonging to the selected color.
  const colorImages = productImages
    .filter(
      (image) =>
        String(image.color).trim().toLowerCase() ===
        String(activeColor).trim().toLowerCase()
    )
    .sort((a, b) => {
      if (a.is_primary !== b.is_primary) {
        return a.is_primary ? -1 : 1;
      }

      return Number(a.sort_order || 0) - Number(b.sort_order || 0);
    });

  // Create three gallery positions.
  // Until Cloudinary images are added, these display placeholders.
  const galleryItems = GALLERY_VIEWS.map((view, index) => ({
    view,
    image: colorImages[index] || null,
  }));

  const activeGalleryItem = galleryItems[selectedImageIndex] || galleryItems[0];

  // Product pricing
  const price = Number(product.price || 0);
  const discount = Number(product.discount_percentage || 0);
  const finalPrice = price * (1 - discount / 100);

  // Related products
  const relatedProducts = products
    .filter(
      (item) =>
        Number(item.id) !== Number(product.id) &&
        item.category === product.category
    )
    .slice(0, 4);

  // Change color
  const handleColorChange = (color) => {
    setSelectedColor(color);
    setSelectedSize("");
    setSelectedImageIndex(0);
    setQuantity(1);
    setCartMessage("");
  };

  // Change size
  const handleSizeChange = (size) => {
    setSelectedSize(size);
    setQuantity(1);
    setCartMessage("");
  };

  // Change quantity
  const handleQuantityChange = (type) => {
    if (!selectedVariant) return;

    setQuantity((current) => {
      if (type === "increase") {
        return Math.min(Number(selectedVariant.stock), current + 1);
      }

      return Math.max(1, current - 1);
    });

    setCartMessage("");
  };

  // Add product to cart
  const handleAddToCart = async () => {
    setCartMessage("");

    const token = localStorage.getItem("modeva_token");

    if (!token) {
      setCartMessage("Please log in to add products to your cart.");
      return;
    }

    if (!selectedVariant) {
      setCartMessage("Please select a color and size.");
      return;
    }

    try {
      await dispatch(
        addToCart({
          variant_id: selectedVariant.id,
          quantity,
        })
      ).unwrap();

      setCartMessage("Product added to cart successfully!");
    } catch (error) {
      setCartMessage(
        typeof error === "string"
          ? error
          : "Unable to add product to cart."
      );
    }
  };

  return (
    <main className="product-details-page">

      {/* Breadcrumb */}
      <div className="product-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/products">Shop</Link>
        <span>/</span>
        <span>{product.category}</span>
        <span>/</span>
        <span className="breadcrumb-current">{product.name}</span>
      </div>

      {/* Main Product Section */}
      <section className="product-main">

        {/* Product Gallery */}
        <div className="product-gallery">

          {/* Thumbnails */}
          <div className="product-thumbnails">
            {galleryItems.map((item, index) => (
              <button
                key={item.view}
                type="button"
                className={`thumbnail ${
                  selectedImageIndex === index ? "active" : ""
                }`}
                onClick={() => setSelectedImageIndex(index)}
                aria-label={`Show ${item.view}`}
                aria-pressed={selectedImageIndex === index}
              >
                {item.image?.image_url ? (
                  <img
                    src={item.image.image_url}
                    alt={item.image.alt_text || item.view}
                  />
                ) : (
                  <div className={`gallery-placeholder placeholder-${index + 1}`}>
                    <span>{item.view}</span>
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Main Image */}
          <div className="product-main-image">

            {activeGalleryItem?.image?.image_url ? (
              <img
                src={activeGalleryItem.image.image_url}
                alt={
                  activeGalleryItem.image.alt_text ||
                  `${product.name} ${activeGalleryItem.view}`
                }
              />
            ) : (
              <div className={`gallery-placeholder main-placeholder placeholder-${selectedImageIndex + 1}`}>
                <div className="placeholder-content">
                  <span className="placeholder-brand">MODEVA</span>
                  <span className="placeholder-product">{product.name}</span>
                  <span className="placeholder-view">
                    {activeGalleryItem?.view}
                  </span>
                </div>
              </div>
            )}

            <span className="gallery-view-label">
              {activeGalleryItem?.view}
            </span>

          </div>

        </div>

        {/* Product Information */}
        <div className="product-information">

          <span className="product-category-label">
            {product.category}
          </span>

          <h1>{product.name}</h1>

          {/* Rating */}
          <div className="product-rating">
            <span className="rating-stars">★★★★★</span>
            <span className="rating-value">4.5/5</span>
            <span className="rating-count">(120 Reviews)</span>
          </div>

          {/* Price */}
          <div className="product-detail-price">

            <span className="current-price">
              ${finalPrice.toFixed(2)}
            </span>

            {discount > 0 && (
              <>
                <span className="original-price">
                  ${price.toFixed(2)}
                </span>

                <span className="discount-label">
                  -{discount}%
                </span>
              </>
            )}

          </div>

          {/* Description */}
          <p className="product-description">
            {product.description ||
              "Discover effortless style with this carefully selected MODEVA piece. Designed to bring comfort and confidence to your everyday wardrobe."}
          </p>

          <div className="product-divider"></div>

          {/* Color Selection */}
          <div className="product-option">

            <h3>
              Select Color
              {activeColor && (
                <span className="selected-option-label">
                  : {activeColor}
                </span>
              )}
            </h3>

            <div className="color-options">

              {availableColors.map((color) => (
                <button
                  key={color}
                  type="button"
                  className={`color-option ${
                    activeColor === color ? "selected" : ""
                  }`}
                  style={getColorStyle(color)}
                  onClick={() => handleColorChange(color)}
                  title={color}
                  aria-label={`Select ${color}`}
                  aria-pressed={activeColor === color}
                >
                  {activeColor === color && (
                    <span className="color-check">✓</span>
                  )}
                </button>
              ))}

            </div>

            {availableColors.length === 0 && (
              <p className="variant-message">
                No colors currently available.
              </p>
            )}

          </div>

          <div className="product-divider"></div>

          {/* Size Selection */}
          <div className="product-option">

            <h3>Select Size</h3>

            <div className="size-options">

              {availableSizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`size-option ${
                    selectedSize === size ? "selected" : ""
                  }`}
                  onClick={() => handleSizeChange(size)}
                  aria-pressed={selectedSize === size}
                >
                  {size}
                </button>
              ))}

            </div>

            {activeColor && availableSizes.length === 0 && (
              <p className="variant-message">
                No available sizes for this color.
              </p>
            )}

          </div>

          <div className="product-divider"></div>

          {/* Quantity and Add to Cart */}
          <div className="product-purchase-row">

            <div className="quantity-selector">

              <button
                type="button"
                disabled={!selectedVariant || quantity <= 1}
                onClick={() => handleQuantityChange("decrease")}
                aria-label="Decrease quantity"
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                disabled={
                  !selectedVariant ||
                  quantity >= Number(selectedVariant.stock)
                }
                onClick={() => handleQuantityChange("increase")}
                aria-label="Increase quantity"
              >
                +
              </button>

            </div>

            <button
              type="button"
              className="add-to-cart-button"
              disabled={!selectedVariant || cartLoading}
              onClick={handleAddToCart}
            >
              {cartLoading ? "Adding..." : "Add to Cart"}
            </button>

          </div>

          {/* Cart Feedback */}
          {cartMessage && (
            <p
              className={`cart-feedback ${
                cartMessage.includes("successfully") ? "" : "error"
              }`}
              role="status"
            >
              {cartMessage}
            </p>
          )}

          {cartError && !cartMessage && (
            <p className="cart-feedback error" role="alert">
              {cartError}
            </p>
          )}

          {/* Stock Information */}
          {selectedVariant && (
            <p className="stock-message">
              <span className="stock-dot"></span>
              {selectedVariant.stock} items available
            </p>
          )}

          {!selectedVariant && availableColors.length > 0 && (
            <p className="selection-hint">
              Select a color and size to continue.
            </p>
          )}

        </div>

      </section>

      {/* Related Products */}
      <section className="related-products-section">

        <div className="related-section-heading">
          <h2>YOU MIGHT ALSO LIKE</h2>
          <p>Explore more styles from this collection.</p>
        </div>

        {relatedProducts.length > 0 ? (
          <div className="related-products-grid">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
              />
            ))}
          </div>
        ) : (
          <p className="no-related-products">
            No related products available.
          </p>
        )}

      </section>

    </main>
  );
}

export default ProductDetails;
