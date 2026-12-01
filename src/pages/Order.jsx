import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import { getOrders } from "../redux/slices/orderSlice";
import "./Order.css";

function Orders() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { orders, loading, error } = useSelector(
    (state) => state.orders
  );

  const { isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    dispatch(getOrders());
  }, [dispatch, isAuthenticated, navigate]);

  const formatPrice = (price) => {
    return `$${Number(price || 0).toFixed(2)}`;
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const getStatusClass = (status) => {
    return String(status || "placed")
      .toLowerCase()
      .replace(/\s+/g, "-");
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <main className="orders-page">

      {/* Breadcrumb */}
      <div className="orders-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>My Orders</span>
      </div>

      {/* Page Heading */}
      <div className="orders-heading">
        <div>
          <h1>My Orders</h1>
          <p>View and manage your previous purchases.</p>
        </div>

        {!loading && !error && (
          <span className="orders-count">
            {orders.length} {orders.length === 1 ? "Order" : "Orders"}
          </span>
        )}
      </div>

      {/* Loading */}
      {loading && (
        <div className="orders-message">
          <div className="loading-spinner"></div>
          <p>Loading your orders...</p>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="orders-message error">
          <h3>Unable to load orders</h3>
          <p>{error}</p>

          <button
            type="button"
            onClick={() => dispatch(getOrders())}
          >
            Try Again
          </button>
        </div>
      )}

      {/* Empty Orders */}
      {!loading && !error && orders.length === 0 && (
        <div className="orders-empty">
          <div className="empty-order-icon">
            <span>🛍️</span>
          </div>

          <h2>No Orders Yet!</h2>

          <p>
            You haven't placed any orders yet.
            Explore our collection and find your style.
          </p>

          <Link to="/products" className="shop-orders-button">
            Continue Shopping
          </Link>
        </div>
      )}

      {/* Orders List */}
      {!loading && !error && orders.length > 0 && (
        <section className="orders-list">

          {orders.map((order) => {
            const isExpanded =
              expandedOrder === order.order_id;

            return (
              <article
                className="order-card"
                key={order.order_id}
              >

                {/* Order Header */}
                <div className="order-card-header">

                  <div className="order-header-info">
                    <div>
                      <span className="order-label">
                        ORDER ID
                      </span>
                      <h3>#{order.order_id}</h3>
                    </div>

                    <div>
                      <span className="order-label">
                        ORDER DATE
                      </span>
                      <p>{formatDate(order.order_date)}</p>
                    </div>
                  </div>

                  <span
                    className={`order-status ${getStatusClass(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>

                </div>

                {/* Order Summary */}
                <div className="order-card-summary">

                  <div className="order-summary-item">
                    <span>Items</span>
                    <strong>
                      {order.items?.reduce(
                        (total, item) =>
                          total + Number(item.quantity || 0),
                        0
                      ) || 0}
                    </strong>
                  </div>

                  <div className="order-summary-item">
                    <span>Total Amount</span>
                    <strong>
                      {formatPrice(order.total_amount)}
                    </strong>
                  </div>

                  <button
                    type="button"
                    className="view-order-button"
                    onClick={() =>
                      setExpandedOrder(
                        isExpanded ? null : order.order_id
                      )
                    }
                  >
                    {isExpanded ? "Hide Details" : "View Details"}
                    <span>{isExpanded ? "−" : "+"}</span>
                  </button>

                </div>

                {/* Expanded Order Details */}
                {isExpanded && (
                  <div className="order-details">

                    <h4>Order Items</h4>

                    {order.items?.map((item) => (
                      <div
                        className="order-product"
                        key={item.id}
                      >
                        <div className="order-product-info">
                          <h5>{item.product_name}</h5>

                          <p>
                            Size: {item.size || "N/A"}
                            <span> | </span>
                            Color: {item.color || "N/A"}
                          </p>

                          <p>
                            Quantity: {item.quantity}
                          </p>
                        </div>

                        <div className="order-product-price">
                          <span>
                            {formatPrice(item.unit_price)} each
                          </span>

                          <strong>
                            {formatPrice(item.subtotal)}
                          </strong>
                        </div>
                      </div>
                    ))}

                    <div className="order-details-total">
                      <span>Order Total</span>
                      <strong>
                        {formatPrice(order.total_amount)}
                      </strong>
                    </div>

                  </div>
                )}

              </article>
            );
          })}

        </section>
      )}

      {/* Continue Shopping */}
      {!loading && !error && orders.length > 0 && (
        <div className="orders-footer">
          <Link to="/products">
            Continue Shopping
          </Link>
        </div>
      )}

    </main>
  );
}

export default Orders;
