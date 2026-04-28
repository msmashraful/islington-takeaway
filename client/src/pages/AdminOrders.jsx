import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { fetchAllOrders, updateOrderStatus } from "../api/adminOrderApi";

export default function AdminOrders() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  const [orderSearch, setOrderSearch] = useState("");
  const [dateSearch, setDateSearch] = useState("");

  const loadOrders = async () => {
    try {
      const data = await fetchAllOrders(token);
      setOrders(data);
    } catch (error) {
      console.error("Failed to load admin orders:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadOrders();
    }
  }, [token]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingOrderId(orderId);

      await updateOrderStatus(orderId, newStatus, token);

      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status: newStatus } : order
        )
      );
    } catch (error) {
      console.error("Status update failed:", error);
      alert(error.response?.data?.message || "Failed to update order status");
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const getStatusStyle = (status) => {
    const styles = {
      pending: { background: "#fef3c7", color: "#92400e" },
      preparing: { background: "#dbeafe", color: "#1e40af" },
      ready: { background: "#dcfce7", color: "#166534" },
      delivered: { background: "#ede9fe", color: "#6d28d9" },
      cancelled: { background: "#fee2e2", color: "#991b1b" },
    };

    return {
      display: "inline-block",
      padding: "8px 14px",
      borderRadius: "999px",
      fontSize: "13px",
      fontWeight: "700",
      textTransform: "capitalize",
      ...(styles[status] || { background: "#eee", color: "#333" }),
    };
  };

  const getPaymentStyle = (paymentStatus) => {
    const paid = paymentStatus === "paid";

    return {
      display: "inline-block",
      padding: "8px 14px",
      borderRadius: "999px",
      fontSize: "13px",
      fontWeight: "700",
      background: paid ? "#d1fae5" : "#fee2e2",
      color: paid ? "#065f46" : "#991b1b",
      textTransform: "capitalize",
    };
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleString();
  };

  const formatDateOnly = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesOrderId =
        !orderSearch || String(order.id).includes(orderSearch.trim());

      const matchesDate =
        !dateSearch || formatDateOnly(order.created_at) === dateSearch;

      return matchesOrderId && matchesDate;
    });
  }, [orders, orderSearch, dateSearch]);

  const totalRevenue = filteredOrders.reduce(
    (sum, order) => sum + Number(order.total_amount || 0),
    0
  );

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#f8f7f2",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
        }}
      >
        <div
          style={{
            background: "#ffffff",
            border: "1px solid #eee6dc",
            borderRadius: "20px",
            padding: "28px 34px",
            boxShadow: "0 10px 24px rgba(0,0,0,0.05)",
            fontSize: "18px",
            fontWeight: "600",
            color: "#374151",
          }}
        >
          Loading orders...
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8f7f2",
        padding: "40px 16px 60px",
      }}
    >
      <div
        style={{
          maxWidth: "1180px",
          margin: "0 auto",
        }}
      >
        {/* Header */}
        <div
          style={{
            marginBottom: "28px",
            textAlign: "center",
          }}
        >
          <h1
            style={{
              margin: "0 0 10px",
              fontSize: "clamp(34px, 6vw, 56px)",
              fontWeight: "800",
              color: "#1f2937",
              letterSpacing: "-0.03em",
            }}
          >
            Manage <span style={{ color: "#ef6a63" }}>Orders</span>
          </h1>

          <p
            style={{
              margin: 0,
              color: "#6b7280",
              fontSize: "16px",
              lineHeight: 1.7,
            }}
          >
            Track customer orders, filter by date, and update order status in real time.
          </p>
        </div>

        {/* Summary cards */}
        <div
          className="admin-order-stats"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: "18px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              background: "#ffffff",
              border: "1px solid #eee6dc",
              borderRadius: "22px",
              padding: "22px",
              boxShadow: "0 12px 30px rgba(0,0,0,0.05)",
            }}
          >
            <div style={{ color: "#6b7280", marginBottom: "8px", fontWeight: "600" }}>
              Total Orders
            </div>
            <div style={{ fontSize: "34px", fontWeight: "800", color: "#1f2937" }}>
              {filteredOrders.length}
            </div>
          </div>

          <div
            style={{
              background: "#ffffff",
              border: "1px solid #eee6dc",
              borderRadius: "22px",
              padding: "22px",
              boxShadow: "0 12px 30px rgba(0,0,0,0.05)",
            }}
          >
            <div style={{ color: "#6b7280", marginBottom: "8px", fontWeight: "600" }}>
              Revenue
            </div>
            <div style={{ fontSize: "34px", fontWeight: "800", color: "#35b67a" }}>
              £ {totalRevenue}
            </div>
          </div>

          <div
            style={{
              background: "#ffffff",
              border: "1px solid #eee6dc",
              borderRadius: "22px",
              padding: "22px",
              boxShadow: "0 12px 30px rgba(0,0,0,0.05)",
            }}
          >
            <div style={{ color: "#6b7280", marginBottom: "8px", fontWeight: "600" }}>
              Pending Orders
            </div>
            <div style={{ fontSize: "34px", fontWeight: "800", color: "#d97706" }}>
              {filteredOrders.filter((o) => o.status === "pending").length}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div
          className="admin-order-filter-box"
          style={{
            display: "flex",
            gap: "16px",
            flexWrap: "wrap",
            marginBottom: "24px",
            padding: "18px",
            border: "1px solid #eee6dc",
            borderRadius: "22px",
            background: "#fff",
            alignItems: "end",
            boxShadow: "0 12px 30px rgba(0,0,0,0.05)",
          }}
        >
          <div style={{ flex: "1 1 260px", minWidth: "220px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "700",
                color: "#374151",
                fontSize: "14px",
              }}
            >
              Search by Order Number
            </label>
            <input
              type="text"
              placeholder="e.g. 12"
              value={orderSearch}
              onChange={(e) => setOrderSearch(e.target.value)}
              style={{
                width: "100%",
                padding: "13px 14px",
                borderRadius: "14px",
                border: "1px solid #ddd6ca",
                background: "#fcfbf8",
                boxSizing: "border-box",
                fontSize: "15px",
                outline: "none",
              }}
            />
          </div>

          <div style={{ flex: "1 1 260px", minWidth: "220px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "700",
                color: "#374151",
                fontSize: "14px",
              }}
            >
              Search by Date
            </label>
            <input
              type="date"
              value={dateSearch}
              onChange={(e) => setDateSearch(e.target.value)}
              style={{
                width: "100%",
                padding: "13px 14px",
                borderRadius: "14px",
                border: "1px solid #ddd6ca",
                background: "#fcfbf8",
                boxSizing: "border-box",
                fontSize: "15px",
                outline: "none",
              }}
            />
          </div>

          <div style={{ flex: "0 0 auto" }}>
            <button
              onClick={() => {
                setOrderSearch("");
                setDateSearch("");
              }}
              style={{
                padding: "13px 18px",
                borderRadius: "14px",
                border: "1px solid #ddd6ca",
                cursor: "pointer",
                height: "50px",
                background: "#ffffff",
                fontWeight: "700",
              }}
            >
              Clear Filters
            </button>
          </div>
        </div>

        <p style={{ marginBottom: "18px", color: "#6b7280", fontSize: "15px" }}>
          Showing <strong style={{ color: "#1f2937" }}>{filteredOrders.length}</strong> order(s)
        </p>

        {/* Empty state */}
        {filteredOrders.length === 0 ? (
          <div
            style={{
              padding: "44px 24px",
              border: "1px solid #eee6dc",
              borderRadius: "22px",
              background: "#ffffff",
              textAlign: "center",
              boxShadow: "0 10px 24px rgba(0,0,0,0.05)",
            }}
          >
            <h2
              style={{
                margin: "0 0 10px",
                fontSize: "28px",
                fontWeight: "800",
                color: "#1f2937",
              }}
            >
              No matching orders found
            </h2>

            <p
              style={{
                margin: 0,
                fontSize: "16px",
                color: "#6b7280",
              }}
            >
              Try changing the order number or date filter.
            </p>
          </div>
        ) : (
          filteredOrders.map((order) => (
            <div
              key={order.id}
              style={{
                border: "1px solid #eee6dc",
                borderRadius: "24px",
                padding: "22px",
                marginBottom: "22px",
                background: "#fff",
                boxShadow: "0 12px 30px rgba(0,0,0,0.05)",
              }}
            >
              <div
                className="admin-order-top"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "20px",
                  flexWrap: "wrap",
                  marginBottom: "18px",
                  borderBottom: "1px solid #f2ede6",
                  paddingBottom: "16px",
                }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      flexWrap: "wrap",
                      marginBottom: "10px",
                    }}
                  >
                    <h3
                      style={{
                        margin: 0,
                        fontSize: "28px",
                        fontWeight: "800",
                        color: "#1f2937",
                      }}
                    >
                      Order #{order.id}
                    </h3>

                    <span
                      style={{
                        background: "#fff7df",
                        color: "#8a6d00",
                        padding: "7px 12px",
                        borderRadius: "999px",
                        fontSize: "13px",
                        fontWeight: "700",
                        textTransform: "capitalize",
                      }}
                    >
                      {order.order_type || "delivery"}
                    </span>
                  </div>

                  <div
                    className="admin-order-meta-grid"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                      gap: "10px 20px",
                    }}
                  >
                    <p style={{ margin: 0, color: "#6b7280", lineHeight: 1.7 }}>
                      <strong style={{ color: "#374151" }}>Customer:</strong> {order.customer_name}
                    </p>

                    <p style={{ margin: 0, color: "#6b7280", lineHeight: 1.7 }}>
                      <strong style={{ color: "#374151" }}>Phone:</strong> {order.phone || "N/A"}
                    </p>

                    <p style={{ margin: 0, color: "#6b7280", lineHeight: 1.7 }}>
                      <strong style={{ color: "#374151" }}>Email:</strong> {order.customer_email}
                    </p>

                    <p style={{ margin: 0, color: "#6b7280", lineHeight: 1.7 }}>
                      <strong style={{ color: "#374151" }}>Date:</strong> {formatDateTime(order.created_at)}
                    </p>

                    {order.order_type === "delivery" && (
                      <p
                        style={{
                          margin: 0,
                          color: "#6b7280",
                          lineHeight: 1.7,
                          gridColumn: "span 2",
                          wordBreak: "break-word",
                        }}
                      >
                        <strong style={{ color: "#374151" }}>Address:</strong> {order.address || "N/A"}
                      </p>
                    )}

                    {order.note && (
                      <p
                        style={{
                          margin: 0,
                          color: "#6b7280",
                          lineHeight: 1.7,
                          gridColumn: "span 2",
                          wordBreak: "break-word",
                        }}
                      >
                        <strong style={{ color: "#374151" }}>Note:</strong> {order.note}
                      </p>
                    )}
                  </div>
                </div>

                <div
                  style={{
                    minWidth: "240px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                    gap: "12px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      flexWrap: "wrap",
                      justifyContent: "flex-end",
                    }}
                  >
                    <span style={getPaymentStyle(order.payment_status)}>
                      {order.payment_status}
                    </span>
                    <span style={getStatusStyle(order.status)}>{order.status}</span>
                  </div>

                  <div
                    style={{
                      background: "#f8fafc",
                      border: "1px solid #edf1f5",
                      borderRadius: "18px",
                      padding: "14px 18px",
                      minWidth: "180px",
                      textAlign: "right",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "13px",
                        color: "#6b7280",
                        marginBottom: "4px",
                      }}
                    >
                      Order Total
                    </div>
                    <div
                      style={{
                        fontSize: "30px",
                        fontWeight: "800",
                        color: "#35b67a",
                        lineHeight: 1.1,
                      }}
                    >
                      £ {order.total_amount}
                    </div>
                  </div>

                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    disabled={updatingOrderId === order.id}
                    style={{
                      padding: "11px 12px",
                      borderRadius: "12px",
                      border: "1px solid #ddd6ca",
                      background: "#fcfbf8",
                      minWidth: "180px",
                      fontWeight: "600",
                      outline: "none",
                    }}
                  >
                    <option value="pending">Pending</option>
                    <option value="preparing">Preparing</option>
                    <option value="ready">Ready</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              <div>
                <h4
                  style={{
                    marginBottom: "14px",
                    fontSize: "22px",
                    fontWeight: "800",
                    color: "#1f2937",
                  }}
                >
                  Items
                </h4>

                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="admin-order-item-card"
                      style={{
                        display: "grid",
                        gridTemplateColumns: "80px 1fr auto",
                        alignItems: "center",
                        gap: "14px",
                        padding: "14px",
                        border: "1px solid #f1ece5",
                        borderRadius: "18px",
                        background: "#fcfcfb",
                      }}
                    >
                      <img
                        src={
                          item.image
                            ? `${import.meta.env.VITE_API_BASE_URL}${item.image}`
                            : "https://via.placeholder.com/80"
                        }
                        alt={item.name}
                        style={{
                          width: "80px",
                          height: "80px",
                          objectFit: "cover",
                          borderRadius: "12px",
                          display: "block",
                          border: "1px solid #eee7de",
                        }}
                      />

                      <div style={{ minWidth: 0 }}>
                        <p
                          style={{
                            margin: "0 0 6px",
                            fontWeight: "800",
                            fontSize: "18px",
                            color: "#1f2937",
                          }}
                        >
                          {item.name}
                        </p>

                        <div
                          style={{
                            display: "flex",
                            gap: "10px",
                            flexWrap: "wrap",
                            marginBottom: "6px",
                          }}
                        >
                          <span
                            style={{
                              background: "#eefbf4",
                              color: "#166534",
                              padding: "6px 10px",
                              borderRadius: "999px",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            Qty: {item.quantity}
                          </span>

                          <span
                            style={{
                              background: "#fff4e8",
                              color: "#ef6a63",
                              padding: "6px 10px",
                              borderRadius: "999px",
                              fontSize: "13px",
                              fontWeight: "700",
                              textTransform: "capitalize",
                            }}
                          >
                            Spicy: {item.spicy_level || "medium"}
                          </span>
                        </div>

                        <p style={{ margin: 0, color: "#6b7280", fontSize: "15px" }}>
                          Unit Price: <strong style={{ color: "#374151" }}>৳ {item.price}</strong>
                        </p>
                      </div>

                      <div
                        style={{
                          fontWeight: "800",
                          fontSize: "20px",
                          color: "#1f2937",
                          whiteSpace: "nowrap",
                        }}
                      >
                        £ {item.price * item.quantity}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <style>
        {`
          @media (max-width: 900px) {
            .admin-order-stats {
              grid-template-columns: 1fr !important;
            }

            .admin-order-meta-grid {
              grid-template-columns: 1fr !important;
            }
          }

          @media (max-width: 768px) {
            .admin-order-item-card {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </div>
  );
}