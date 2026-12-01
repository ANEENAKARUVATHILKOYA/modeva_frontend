import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate} from "react-router-dom";

import {
  getCart,
  updateCartQuantity,
  deleteCartItem,
} from "../redux/slices/cartSlice";

import "./Cart.css";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    items,
    total_items,
    cart_total,
    loading,
    error,
    actionLoading,
    actionError,
  } = useSelector((state) => state.cart);

  const [checkoutMessage, setCheckoutMessage] = useState("");

  useEffect(() => {
    dispatch(getCart());
  }, [dispatch]);

  // Original subtotal and total discount
  const originalSubtotal = useMemo(() => {
    return items.reduce(
      (total, item) =>
        total + Number(item.original_price) * Number(item.quantity),
      0
    );
  }, [items]);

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

  const updateQuantity = (item, newQuantity) => {
    if (
      newQuantity < 1 ||
      newQuantity > Number(item.stock) ||
      actionLoading
    ) {
      return;
    }

    dispatch(
      updateCartQuantity({
        id: item.cart_item_id,
        quantity: newQuantity,
      })
    );
  };

  const removeItem = (itemId) => {
    if (actionLoading) return;

    dispatch(deleteCartItem(itemId));
  };

  const handleCheckout = () => {
   navigate("/checkout");
  };

  return (
    <main className="cart-page">
      {/* Breadcrumb */}
      <div className="cart-breadcrumb">
        <span>Home</span>
        <span>/</span>
        <span>Cart</span>
      </div>

      <h1 className="cart-page-title">YOUR CART</h1>

      {loading && items.length === 0 ? (
        <div className="cart-message">
          Loading your cart...
        </div>
      ) : error ? (
        <div className="cart-message cart-error">
          {error}
          <button onClick={() => dispatch(getCart())}>
            Try Again
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="cart-empty">
          <div className="cart-empty-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>
            Looks like you haven't added anything to your cart yet.
          </p>
          <Link to="/products">Continue Shopping</Link>
        </div>
      ) : (
        <div className="cart-layout">
          {/* Cart Items */}
          <section className="cart-items-section">
            <div className="cart-items-header">
              <h2>Shopping Items</h2>
              <span>{total_items} items</span>
            </div>

            <div className="cart-items-list">
              {items.map((item) => {
                const unitPrice = Number(item.discounted_price);
                const oldPrice = Number(item.original_price);

                return (
                  <article
                    className="cart-item"
                    key={item.cart_item_id}
                  >
                    <div className="cart-item-image">
                      {item.image_url ? (
                        <img
                          src={item.image_url}
                          alt={item.name}
                        />
                      ) : (
                        <span>MODEVA</span>
                      )}
                    </div>

                    <div className="cart-item-details">
                      <div className="cart-item-top">
                        <h3>{item.name}</h3>

                        <button
                          className="cart-remove-button"
                          aria-label={`Remove ${item.name}`}
                          disabled={actionLoading}
                          onClick={() =>
                            removeItem(item.cart_item_id)
                          }
                        >
                          <svg
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path
                              d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>
                      </div>

                      <p>
                        Size: <strong>{item.size}</strong>
                      </p>

                      <p>
                        Color: <strong>{item.color}</strong>
                      </p>

                      <div className="cart-item-bottom">
                        <div className="cart-item-price">
                          <span className="cart-current-price">
                            ${unitPrice.toFixed(2)}
                          </span>

                          {Number(item.discount_percentage) > 0 && (
                            <>
                              <span className="cart-old-price">
                                ${oldPrice.toFixed(2)}
                              </span>

                              <span className="cart-discount-label">
                                -{item.discount_percentage}%
                              </span>
                            </>
                          )}
                        </div>

                        <div className="cart-quantity-control">
                          <button
                            aria-label="Decrease quantity"
                            disabled={
                              actionLoading ||
                              Number(item.quantity) <= 1
                            }
                            onClick={() =>
                              updateQuantity(
                                item,
                                Number(item.quantity) - 1
                              )
                            }
                          >
                            −
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            aria-label="Increase quantity"
                            disabled={
                              actionLoading ||
                              Number(item.quantity) >=
                                Number(item.stock)
                            }
                            onClick={() =>
                              updateQuantity(
                                item,
                                Number(item.quantity) + 1
                              )
                            }
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {Number(item.stock) <= 0 && (
                        <p className="cart-stock-warning">
                          Currently out of stock
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {actionLoading && (
              <p className="cart-action-message">
                Updating your cart...
              </p>
            )}

            {actionError && (
              <p className="cart-error">{actionError}</p>
            )}
          </section>

          {/* Order Summary */}
          <aside className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>${originalSubtotal.toFixed(2)}</span>
            </div>

            {discountAmount > 0 && (
              <div className="summary-row discount-row">
                <span>Discount</span>
                <span>
                  -${discountAmount.toFixed(2)}
                </span>
              </div>
            )}

            <div className="summary-row">
              <span>Delivery Fee</span>
              <span className="delivery-pending">
                Calculated at checkout
              </span>
            </div>

            <div className="summary-divider" />

            <div className="summary-total-row">
              <span>Total</span>
              <strong>
                ${Number(cart_total).toFixed(2)}
              </strong>
            </div>

            <button
              className="checkout-button"
              onClick={handleCheckout}
            >
              Go to Checkout <span>→</span>
            </button>

            {checkoutMessage && (
              <p className="checkout-message">
                {checkoutMessage}
              </p>
            )}
          </aside>
        </div>
      )}
    </main>
  );
}

export default Cart;
