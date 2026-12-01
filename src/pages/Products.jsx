import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

import { getProducts } from "../redux/slices/productSlice";
import ProductCard from "../components/ProductCard/ProductCard";

import "./Products.css";

const PRODUCTS_PER_PAGE = 9;

const COLOR_MAP = {
  black: "#000000",
  white: "#ffffff",
  red: "#ff0000",
  blue: "#0000ff",
  "navy blue": "#172554",
  green: "#008000",
  yellow: "#ffff00",
  orange: "#ff8800",
  pink: "#ffc0cb",
  purple: "#800080",
  grey: "#808080",
  gray: "#808080",
  brown: "#8b4513",
  beige: "#f5f5dc",
};

function getColorValue(color) {
  return COLOR_MAP[color?.toLowerCase()] || color;
}

function Products() {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();

  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  const searchQuery = searchParams.get("search") || "";

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedStyles, setSelectedStyles] = useState([]);
  const [minPrice, setMinPrice] = useState(null);
  const [maxPrice, setMaxPrice] = useState(null);
  const [sortBy, setSortBy] = useState("popular");
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    if (products.length === 0) {
      dispatch(getProducts());
    }
  }, [dispatch, products.length]);

  // Get price range from actual products
  const priceBounds = useMemo(() => {
    if (!products.length) {
      return { min: 0, max: 1000 };
    }

    const prices = products.map((product) =>
      Number(product.price) || 0
    );

    return {
      min: Math.floor(Math.min(...prices)),
      max: Math.ceil(Math.max(...prices)),
    };
  }, [products]);

  const activeMinPrice = minPrice ?? priceBounds.min;
  const activeMaxPrice = maxPrice ?? priceBounds.max;

  // Dynamic categories
  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(
        products
          .map((product) => product.category)
          .filter(Boolean)
      ),
    ];
  }, [products]);

  // Dynamic colors from product variants
  const availableColors = useMemo(() => {
    const colors = products.flatMap((product) =>
      (product.variants || []).map((variant) => variant.color)
    );

    return [...new Set(colors.filter(Boolean))];
  }, [products]);

  // Dynamic sizes from product variants
  const availableSizes = useMemo(() => {
    const sizes = products.flatMap((product) =>
      (product.variants || []).map((variant) => variant.size)
    );

    return [...new Set(sizes.filter(Boolean))];
  }, [products]);

  // Dress style is optional because the current product schema
  // may not contain a dress_style field.
  const availableStyles = useMemo(() => {
    return [
      ...new Set(
        products
          .map((product) => product.dress_style || product.style)
          .filter(Boolean)
      ),
    ];
  }, [products]);

  // Apply filters and sorting
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory !== "All") {
      result = result.filter(
        (product) => product.category === selectedCategory
      );
    }

    if (searchQuery.trim()) {
      const search = searchQuery.toLowerCase();

      result = result.filter(
        (product) =>
          product.name?.toLowerCase().includes(search) ||
          product.category?.toLowerCase().includes(search) ||
          product.description?.toLowerCase().includes(search)
      );
    }

    result = result.filter((product) => {
      const price = Number(product.price) || 0;

      return price >= activeMinPrice && price <= activeMaxPrice;
    });

    if (selectedColors.length > 0) {
      result = result.filter((product) =>
        (product.variants || []).some((variant) =>
          selectedColors.includes(variant.color)
        )
      );
    }

    if (selectedSizes.length > 0) {
      result = result.filter((product) =>
        (product.variants || []).some((variant) =>
          selectedSizes.includes(variant.size)
        )
      );
    }

    if (selectedStyles.length > 0) {
      result = result.filter((product) => {
        const style = product.dress_style || product.style;
        return selectedStyles.includes(style);
      });
    }

    if (sortBy === "price-low") {
      result.sort(
        (a, b) => Number(a.price) - Number(b.price)
      );
    } else if (sortBy === "price-high") {
      result.sort(
        (a, b) => Number(b.price) - Number(a.price)
      );
    } else if (sortBy === "newest") {
      result.sort((a, b) => {
        const dateA = a.created_at
          ? new Date(a.created_at).getTime()
          : Number(a.id);

        const dateB = b.created_at
          ? new Date(b.created_at).getTime()
          : Number(b.id);

        return dateB - dateA;
      });
    }

    return result;
  }, [
    products,
    selectedCategory,
    selectedColors,
    selectedSizes,
    selectedStyles,
    activeMinPrice,
    activeMaxPrice,
    sortBy,
    searchQuery,
  ]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [
    selectedCategory,
    selectedColors,
    selectedSizes,
    selectedStyles,
    minPrice,
    maxPrice,
    sortBy,
    searchQuery,
  ]);

  const totalPages = Math.ceil(
    filteredProducts.length / PRODUCTS_PER_PAGE
  );

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const toggleSelection = (value, selected, setter) => {
    setter(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value]
    );
  };

  const clearFilters = () => {
    setSelectedCategory("All");
    setSelectedColors([]);
    setSelectedSizes([]);
    setSelectedStyles([]);
    setMinPrice(null);
    setMaxPrice(null);
    setSortBy("popular");
    setCurrentPage(1);
  };

  const FilterContent = () => (
    <>
      <div className="filter-heading">
        <h3>Filters</h3>
        <button onClick={clearFilters}>Reset</button>
      </div>

      <div className="filter-section">
        <h4>Categories</h4>

        {categories.map((category) => (
          <button
            key={category}
            className={`category-filter ${
              selectedCategory === category ? "active" : ""
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
            <span>›</span>
          </button>
        ))}
      </div>

      <div className="filter-section">
        <h4>Price</h4>

        <div className="price-range-values">
          <span>${activeMinPrice}</span>
          <span>${activeMaxPrice}</span>
        </div>

        <div className="price-range-inputs">
          <input
            type="range"
            min={priceBounds.min}
            max={priceBounds.max}
            step="1"
            value={activeMinPrice}
            onChange={(e) =>
              setMinPrice(
                Math.min(Number(e.target.value), activeMaxPrice)
              )
            }
          />

          <input
            type="range"
            min={priceBounds.min}
            max={priceBounds.max}
            step="1"
            value={activeMaxPrice}
            onChange={(e) =>
              setMaxPrice(
                Math.max(Number(e.target.value), activeMinPrice)
              )
            }
          />
        </div>
      </div>

      <div className="filter-section">
        <h4>Colors</h4>

        <div className="color-filter-list">
          {availableColors.map((color) => (
            <button
              key={color}
              title={color}
              aria-label={color}
              className={`color-filter ${
                selectedColors.includes(color) ? "selected" : ""
              }`}
              style={{
                backgroundColor: getColorValue(color),
              }}
              onClick={() =>
                toggleSelection(
                  color,
                  selectedColors,
                  setSelectedColors
                )
              }
            />
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4>Size</h4>

        <div className="size-filter-list">
          {availableSizes.map((size) => (
            <button
              key={size}
              className={
                selectedSizes.includes(size) ? "selected" : ""
              }
              onClick={() =>
                toggleSelection(
                  size,
                  selectedSizes,
                  setSelectedSizes
                )
              }
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {availableStyles.length > 0 && (
        <div className="filter-section">
          <h4>Dress Style</h4>

          {availableStyles.map((style) => (
            <button
              key={style}
              className={`category-filter ${
                selectedStyles.includes(style) ? "active" : ""
              }`}
              onClick={() =>
                toggleSelection(
                  style,
                  selectedStyles,
                  setSelectedStyles
                )
              }
            >
              {style}
              <span>›</span>
            </button>
          ))}
        </div>
      )}

      <button className="apply-filter-button" onClick={() => setMobileFiltersOpen(false)}>
        Apply Filter
      </button>
    </>
  );

  return (
    <main className="products-page">
      <div className="products-breadcrumb">
        <span>Home</span>
        <span>/</span>
        <span>Casual</span>
      </div>

      <div className="products-layout">
        {/* Desktop Sidebar */}
        <aside className="products-sidebar">
          <FilterContent />
        </aside>

        <section className="products-content">
          <div className="products-topbar">
            <h1>
              {selectedCategory === "All"
                ? "Casual"
                : selectedCategory}
            </h1>

            <div className="products-toolbar">
              <p>
                Showing {filteredProducts.length === 0 ? 0 : (currentPage - 1) * PRODUCTS_PER_PAGE + 1}
                {"–"}
                {Math.min(
                  currentPage * PRODUCTS_PER_PAGE,
                  filteredProducts.length
                )}{" "}
                of {filteredProducts.length} Products
              </p>

              <button
                className="mobile-filter-button"
                onClick={() => setMobileFiltersOpen(true)}
              >
                ☷ Filters
              </button>

              <label className="sort-control">
                Sort by:
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="popular">Most Popular</option>
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </label>
            </div>
          </div>

          {loading && (
            <p className="products-message">Loading products...</p>
          )}

          {error && (
            <p className="products-error">{error}</p>
          )}

          {!loading && !error && (
            <>
              {paginatedProducts.length > 0 ? (
                <div className="products-grid">
                  {paginatedProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                    />
                  ))}
                </div>
              ) : (
                <div className="products-empty">
                  <h3>No products found</h3>
                  <p>Try changing your filters.</p>
                  <button onClick={clearFilters}>
                    Clear Filters
                  </button>
                </div>
              )}

              {totalPages > 1 && (
                <div className="products-pagination">
                  <button
                    disabled={currentPage === 1}
                    onClick={() =>
                      setCurrentPage((page) => page - 1)
                    }
                  >
                    ← Previous
                  </button>

                  <div className="pagination-pages">
                    {Array.from(
                      { length: totalPages },
                      (_, index) => index + 1
                    ).map((page) => (
                      <button
                        key={page}
                        className={
                          currentPage === page ? "active" : ""
                        }
                        onClick={() => setCurrentPage(page)}
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  <button
                    disabled={currentPage === totalPages}
                    onClick={() =>
                      setCurrentPage((page) => page + 1)
                    }
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="mobile-filter-overlay"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            className="mobile-filter-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mobile-filter-header">
              <h2>Filters</h2>
              <button
                onClick={() => setMobileFiltersOpen(false)}
              >
                ✕
              </button>
            </div>

            <FilterContent />
          </div>
        </div>
      )}
    </main>
  );
}

export default Products;
