import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import { getCart } from "../redux/slices/cartSlice";
import { createOrder } from "../redux/slices/orderSlice";

import "./Checkout.css";

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { items, cart_total, loading: cartLoading } = useSelector(
    (state) => state.cart
  );

  const {
    loading: orderLoading,
    error: orderError,
    currentOrder,
  } = useSelector((state) => state.orders);

  const { isAuthenticated } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postal_code: "",
    country: "United Arab Emirates",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [validationError, setValidationError] = useState("");
  const [orderSuccess, setOrderSuccess] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    dispatch(getCart());
  }, [dispatch, isAuthenticated, navigate]);

  // Calculate original subtotal
  const originalSubtotal = useMemo(() => {
    return items.reduce(
      (total, item) =>
        total +
        Number(item.original_price) * Number(item.quantity),
      0
    );
  }, [items]);

  // Calculate discount
  const discountAmount = useMemo(() => {
    return items.reduce(
      (total, item) =>
        total +
        (Number(item.original_price) -
          Number(item.discounted_price)) *
          Number(item.quantity),
      0
    );
  }, [items]);

  const finalTotal = Number(cart_total || 0);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setValidationError("");
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (items.length === 0) {
      setValidationError("Your cart is empty.");
      return;
    }

    if (paymentMethod !== "cod") {
      setValidationError("Please select Cash on Delivery.");
      return;
    }

    try {
      const result = await dispatch(createOrder()).unwrap();

      setOrderSuccess(result);

      // Refresh cart after successful order
      dispatch(getCart());
    } catch {
      // Redux orderError displays the backend error
    }
  };

  // Order confirmation
  if (orderSuccess) {
    return (
      <main className="checkout-page">
        <div className="checkout-success">
          <div className="success-icon">✓</div>

          <h1>ORDER PLACED SUCCESSFULLY!</h1>

          <p>
            Thank you for shopping with MODEVA.
            Your order has been placed successfully.
          </p>

          <div className="success-order-details">
            <div>
              <span>Order ID</span>
              <strong>#{orderSuccess.order_id}</strong>
            </div>

            <div>
              <span>Order Total</span>
              <strong>
                ${Number(orderSuccess.total_amount).toFixed(2)}
              </strong>
            </div>

            <div>
              <span>Payment Method</span>
              <strong>Cash on Delivery</strong>
            </div>

            <div>
              <span>Order Status</span>
              <strong>{orderSuccess.status}</strong>
            </div>
          </div>

          <p className="success-note">
            This is a demo checkout. Your shipping details are not
            stored with the order.
          </p>

          <div className="success-buttons">
            <Link to="/products" className="continue-shopping-button">
              Continue Shopping
            </Link>

            <Link to="/orders" className="view-orders-button">
              View My Orders
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (cartLoading && items.length === 0) {
    return (
      <main className="checkout-page">
        <p className="checkout-loading">Loading checkout...</p>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="checkout-page">
        <div className="checkout-empty">
          <h2>Your cart is empty</h2>
          <p>Add products to your cart before checkout.</p>
          <Link to="/products">Continue Shopping</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/cart">Cart</Link>
        <span>/</span>
        <span>Checkout</span>
      </div>

      <h1 className="checkout-title">CHECKOUT</h1>

      <form onSubmit={handlePlaceOrder}>
        <div className="checkout-layout">
          {/* CUSTOMER DETAILS */}
          <div className="checkout-left">
            <section className="checkout-section">
              <h2>01. Contact Information</h2>

              <div className="checkout-form-grid">
                <div className="checkout-field">
                  <label htmlFor="first_name">First Name</label>
                  <input
                    type="text"
                    id="first_name"
                    name="first_name"
                    value={formData.first_name}
                    onChange={handleChange}
                    placeholder="Enter first name"
                    autoComplete="given-name"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="last_name">Last Name</label>
                  <input
                    type="text"
                    id="last_name"
                    name="last_name"
                    value={formData.last_name}
                    onChange={handleChange}
                    placeholder="Enter last name"
                    autoComplete="family-name"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    autoComplete="tel"
                    required
                  />
                </div>
              </div>
            </section>

            {/* SHIPPING ADDRESS */}
            <section className="checkout-section">
              <h2>02. Shipping Address</h2>

              <div className="checkout-form-grid">
                <div className="checkout-field full-width">
                  <label htmlFor="address">Street Address</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="House number and street name"
                    autoComplete="street-address"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="city">City</label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="City"
                    autoComplete="address-level2"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="state">State / Emirate</label>
                  <input
                    type="text"
                    id="state"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="State or Emirate"
                    autoComplete="address-level1"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="postal_code">Postal Code</label>
                  <input
                    type="text"
                    id="postal_code"
                    name="postal_code"
                    value={formData.postal_code}
                    onChange={handleChange}
                    placeholder="Postal code"
                    autoComplete="postal-code"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="country">Country</label>
                  <select
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    autoComplete="country-name"
                    required
                  >
                    <option value="United Arab Emirates">
                      United Arab Emirates
                    </option>
                    <option value="India">India</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </section>

            {/* PAYMENT METHOD */}
            <section className="checkout-section">
              <h2>03. Payment Method</h2>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />

                <div>
                  <strong>Cash on Delivery</strong>
                  <p>
                    Pay when your order is delivered.
                  </p>
                </div>
              </label>

              <p className="payment-demo-note">
                Demo payment option for the academic project.
                No online payment will be processed.
              </p>
            </section>
          </div>

          {/* ORDER SUMMARY */}
          <aside className="checkout-summary">
            <h2>Order Summary</h2>

            <div className="checkout-products">
              {items.map((item) => (
                <div
                  className="checkout-product"
                  key={item.cart_item_id}
                >
                  <div className="checkout-product-image">
                    {item.image_url ? (
                      <img src={item.image_url} alt={item.name} />
                    ) : (
                      <span>MODEVA</span>
                    )}

                    <span className="checkout-product-quantity">
                      {item.quantity}
                    </span>
                  </div>

                  <div className="checkout-product-info">
                    <h3>{item.name}</h3>
                    <p>Size: {item.size}</p>
                    <p>Color: {item.color}</p>
                    <strong>
                      $
                      {(
                        Number(item.discounted_price) *
                        Number(item.quantity)
                      ).toFixed(2)}
                    </strong>
                  </div>
                </div>
              ))}
            </div>

            <div className="checkout-summary-divider" />

            <div className="checkout-summary-row">
              <span>Subtotal</span>
              <strong>${originalSubtotal.toFixed(2)}</strong>
            </div>

            {discountAmount > 0 && (
              <div className="checkout-summary-row checkout-discount">
                <span>Discount</span>
                <strong>-${discountAmount.toFixed(2)}</strong>
              </div>
            )}

            <div className="checkout-summary-row">
              <span>Delivery Fee</span>
              <strong>Free</strong>
            </div>

            <div className="checkout-summary-divider" />

            <div className="checkout-total-row">
              <span>Total</span>
              <strong>${finalTotal.toFixed(2)}</strong>
            </div>

            {validationError && (
              <p className="checkout-error">{validationError}</p>
            )}

            {orderError && (
              <p className="checkout-error">{orderError}</p>
            )}

            <button
              type="submit"
              className="place-order-button"
              disabled={orderLoading || cartLoading}
            >
              {orderLoading ? "Placing Order..." : "Place Order"}
              {!orderLoading && <span>→</span>}
            </button>

            <p className="checkout-secure-note">
              Your order will be securely processed by MODEVA.
            </p>
          </aside>
        </div>
      </form>
    </main>
  );
}

export default Checkout;

