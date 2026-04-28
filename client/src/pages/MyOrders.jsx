import { useEffect, useState } from "react";
import { getMyOrders } from "../api/orderApi";
import { useAuth } from "../context/AuthContext";

export default function MyOrders() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const data = await getMyOrders(token);
        setOrders(data);
      } catch (error) {
        console.error("Failed to load orders", error);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      loadOrders();
    }
  }, [token]);

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleString();
  };

  const getPaymentBadgeStyle = (paymentStatus) => {
    return {
      display: "inline-block",
      padding: "8px 14px",
      borderRadius: "999px",
      fontSize: "13px",
      fontWeight: "700",
      backgroundColor: paymentStatus === "paid" ? "#d1fae5" : "#fee2e2",
      color: paymentStatus === "paid" ? "#065f46" : "#991b1b",
    };
  };

  const getStatusBadgeStyle = (status) => {
    let backgroundColor = "#e5e7eb";
    let color = "#374151";

    if (status === "paid") {
      backgroundColor = "#dbeafe";
      color = "#1e40af";
    } else if (status === "pending") {
      backgroundColor = "#fef3c7";
      color = "#92400e";
    } else if (status === "delivered") {
      backgroundColor = "#dcfce7";
      color = "#166534";
    } else if (status === "cancelled") {
      backgroundColor = "#fee2e2";
      color = "#991b1b";
    }

    return {
      display: "inline-block",
      padding: "8px 14px",
      borderRadius: "999px",
      fontSize: "13px",
      fontWeight: "700",
      backgroundColor,
      color,
      textTransform: "capitalize",
    };
  };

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
        {/* Top Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "30px",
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
            My <span style={{ color: "#ef6a63" }}>Orders</span>
          </h1>

          <p
            style={{
              margin: 0,
              color: "#6b7280",
              fontSize: "16px",
              lineHeight: 1.7,
            }}
          >
            Track your recent orders, payment status, and ordered items in one place.
          </p>
        </div>

        {/* Empty state */}
        {orders.length === 0 ? (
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
              No orders found
            </h2>

            <p
              style={{
                margin: 0,
                fontSize: "16px",
                color: "#6b7280",
              }}
            >
              You have not placed any orders yet.
            </p>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            {orders.map((order) => (
              <div
                key={order.id}
                style={{
                  border: "1px solid #eee6dc",
                  borderRadius: "24px",
                  padding: "24px",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.05)",
                  background: "#fff",
                }}
              >
                {/* Top section */}
                <div
                  className="order-top"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: "20px",
                    marginBottom: "20px",
                    borderBottom: "1px solid #f2ede6",
                    paddingBottom: "18px",
                    flexWrap: "wrap",
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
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
                          lineHeight: 1.2,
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
                      className="order-meta-grid"
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                        gap: "12px 20px",
                      }}
                    >
                      <p style={{ margin: 0, color: "#6b7280", lineHeight: 1.7 }}>
                        <strong style={{ color: "#374151" }}>Phone:</strong> {order.phone || "N/A"}
                      </p>

                      <p style={{ margin: 0, color: "#6b7280", lineHeight: 1.7 }}>
                        <strong style={{ color: "#374151" }}>Date:</strong> {formatDate(order.created_at)}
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
                      minWidth: "220px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-end",
                      gap: "12px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        flexWrap: "wrap",
                        justifyContent: "flex-end",
                      }}
                    >
                      <span style={getPaymentBadgeStyle(order.payment_status)}>
                        {order.payment_status === "paid" ? "Paid" : "Unpaid"}
                      </span>

                      <span style={getStatusBadgeStyle(order.status)}>
                        {order.status}
                      </span>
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
                  </div>
                </div>

                {/* Items */}
                <div>
                  <h4
                    style={{
                      margin: "0 0 16px",
                      fontSize: "22px",
                      fontWeight: "800",
                      color: "#1f2937",
                    }}
                  >
                    Ordered Items
                  </h4>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "14px",
                    }}
                  >
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="order-item-card"
                        style={{
                          display: "grid",
                          gridTemplateColumns: "90px 1fr auto",
                          alignItems: "center",
                          gap: "16px",
                          border: "1px solid #f1ece5",
                          borderRadius: "18px",
                          padding: "14px",
                          background: "#fcfcfb",
                        }}
                      >
                        <img
                          src={item.image || "https://via.placeholder.com/100"}
                          alt={item.name}
                          style={{
                            width: "90px",
                            height: "90px",
                            objectFit: "cover",
                            borderRadius: "14px",
                            border: "1px solid #eee7de",
                            display: "block",
                          }}
                        />

                        <div style={{ minWidth: 0 }}>
                          <h4
                            style={{
                              margin: "0 0 8px",
                              fontSize: "20px",
                              fontWeight: "800",
                              color: "#1f2937",
                              lineHeight: 1.3,
                            }}
                          >
                            {item.name}
                          </h4>

                          <div
                            style={{
                              display: "flex",
                              flexWrap: "wrap",
                              gap: "10px",
                              marginBottom: "8px",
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

                          <p
                            style={{
                              margin: 0,
                              color: "#6b7280",
                              fontSize: "15px",
                            }}
                          >
                            Unit Price: <strong style={{ color: "#374151" }}>৳ {item.price}</strong>
                          </p>
                        </div>

                        <div
                          style={{
                            fontWeight: "800",
                            fontSize: "22px",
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
            ))}
          </div>
        )}
      </div>

      <style>
        {`
          @media (max-width: 900px) {
            .order-meta-grid {
              grid-template-columns: 1fr !important;
            }
          }

          @media (max-width: 768px) {
            .order-item-card {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </div>
  );
}