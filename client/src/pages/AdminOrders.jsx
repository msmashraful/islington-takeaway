import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  fetchAllOrders,
  updateOrderStatus,
  markOrderAsRead,
  deleteOrder,
} from "../api/adminOrderApi";

export default function AdminOrders() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);
 
  const [selectedOrderIds, setSelectedOrderIds] = useState([]);
  const [deleting, setDeleting] = useState(false);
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
  if (!token) return;

  loadOrders();

  const interval = setInterval(() => {
    loadOrders();
  }, 10000);

  return () => clearInterval(interval);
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
const handleMarkRead = async (orderId) => {
  try {
    await markOrderAsRead(orderId, token);

    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? { ...order, is_read: 1 }
          : order
      )
    );
  } catch (error) {
    console.error("Mark as read failed:", error);

    alert(
      error.response?.data?.message ||
        "Failed to mark order as read"
    );
  }
};

const handlePrintInvoice = (order) => {
  const orderDateTime = new Date(order.created_at).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  const subtotal = order.items.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0
  );

  const isDelivery = order.order_type === "delivery";
  const deliveryFee = isDelivery ? 3 : 0;
  const grandTotal = subtotal + deliveryFee;

  const itemsHtml = order.items
    .map(
      (item) => `
        <tr>
          <td>
            <strong>${item.name}</strong><br/>
            <small>Spicy: ${item.spicy_level || "medium"}</small>
          </td>
          <td class="center">${item.quantity}</td>
          <td class="right">£${(Number(item.price) * Number(item.quantity)).toFixed(2)}</td>
        </tr>
      `
    )
    .join("");

  const printWindow = window.open("", "_blank");

  printWindow.document.write(`
    <html>
      <head>
        <title>Receipt - Order #${order.id}</title>
        <style>
          @page {
            size: 80mm auto;
            margin: 4mm;
          }

          body {
            margin: 0;
            padding: 0;
            background: #fff;
            color: #000;
            font-family: "Courier New", monospace;
            font-size: 12px;
          }

          .receipt {
            width: 72mm;
            margin: 0 auto;
            padding: 8px;
          }

          .center { text-align: center; }
          .right { text-align: right; }

          .brand {
            text-align: center;
            border-bottom: 1px dashed #000;
            padding-bottom: 8px;
            margin-bottom: 8px;
          }

          .brand h1 {
            margin: 0;
            font-size: 18px;
            font-weight: 900;
            text-transform: uppercase;
          }

          .brand p {
            margin: 4px 0 0;
            font-size: 11px;
          }

          .section {
            border-bottom: 1px dashed #000;
            padding: 7px 0;
          }

          .row {
            display: flex;
            justify-content: space-between;
            gap: 8px;
            margin: 3px 0;
          }

          .label {
            font-weight: bold;
          }

          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 6px;
          }

          th {
            border-bottom: 1px dashed #000;
            padding: 5px 0;
            font-size: 12px;
            text-align: left;
          }

          td {
            padding: 6px 0;
            vertical-align: top;
            border-bottom: 1px dotted #999;
          }

          small {
            font-size: 10px;
          }

          .totals {
            padding-top: 8px;
          }

          .grand {
            font-size: 15px;
            font-weight: 900;
            border-top: 1px dashed #000;
            margin-top: 6px;
            padding-top: 8px;
          }

          .footer {
            text-align: center;
            margin-top: 12px;
            font-size: 11px;
          }

          @media print {
            body {
              width: 80mm;
            }
          }
        </style>
      </head>

      <body>
        <div class="receipt">
          <div class="brand">
            <h1>Islington Indian Restaurant</h1>
            <p>TASTE THE BEST</p>
            <p>Official Receipt</p>
          </div>

          <div class="section">
            <div class="row"><span class="label">Order:</span><span>#${order.id}</span></div>
            <div class="row"><span class="label">Date:</span><span>${orderDateTime}</span></div>
            <div class="row"><span class="label">Type:</span><span>${order.order_type || "delivery"}</span></div>
            <div class="row"><span class="label">Payment:</span><span>${order.payment_status || "N/A"}</span></div>
            <div class="row"><span class="label">Status:</span><span>${order.status || "N/A"}</span></div>
          </div>

          <div class="section">
            <div><strong>Customer:</strong> ${order.customer_name || "N/A"}</div>
            <div><strong>Phone:</strong> ${order.phone || "N/A"}</div>
            ${isDelivery ? `<div><strong>Address:</strong> ${order.address || "N/A"}</div>` : ""}
            ${order.note ? `<div><strong>Note:</strong> ${order.note}</div>` : ""}
          </div>

          <div class="section">
            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  <th class="center">Qty</th>
                  <th class="right">Total</th>
                </tr>
              </thead>
              <tbody>
                ${itemsHtml}
              </tbody>
            </table>
          </div>

          <div class="totals">
            <div class="row"><span>Subtotal</span><span>£${subtotal.toFixed(2)}</span></div>
            ${
              isDelivery
                ? `<div class="row"><span>Delivery Fee</span><span>£${deliveryFee.toFixed(2)}</span></div>`
                : ""
            }
            <div class="row grand"><span>Grand Total</span><span>£${grandTotal.toFixed(2)}</span></div>
          </div>

          <div class="footer">
            <p>Thank you for your order!</p>
            <p>Please keep this receipt.</p>
          </div>
        </div>

        <script>
          window.onload = function() {
            window.print();
          };
        </script>
      </body>
    </html>
  `);

  printWindow.document.close();
};

const toggleOrderSelection = (orderId) => {
  setSelectedOrderIds((prev) =>
    prev.includes(orderId)
      ? prev.filter((id) => id !== orderId)
      : [...prev, orderId]
  );
};

const handleDeleteSelected = async () => {
  if (selectedOrderIds.length === 0) return;

  const confirmed = window.confirm(
    `Delete ${selectedOrderIds.length} selected order(s)?`
  );

  if (!confirmed) return;

  try {
    setDeleting(true);

    await Promise.all(
      selectedOrderIds.map((id) =>
        deleteOrder(id, token)
      )
    );

    setOrders((prev) =>
      prev.filter(
        (order) => !selectedOrderIds.includes(order.id)
      )
    );

    setSelectedOrderIds([]);

    alert("Orders deleted successfully");
    } catch (error) {
      console.error(
        "Delete failed:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
        "Failed to delete orders"
      );
    } finally {
    setDeleting(false);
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
      const searchText = orderSearch.trim().toLowerCase();

      const matchesOrderSearch =
        !searchText ||
        String(order.id).includes(searchText) ||
        String(order.phone || "").toLowerCase().includes(searchText);

      const matchesDate =
        !dateSearch || formatDateOnly(order.created_at) === dateSearch;

      return matchesOrderSearch && matchesDate;
    });
  }, [orders, orderSearch, dateSearch]);

  const totalRevenue = filteredOrders.reduce(
    (sum, order) => sum + Number(order.total_amount || 0),
    0
  );
  const formattedRevenue = totalRevenue.toFixed(2);
  const unreadOrders = filteredOrders.filter((o) => o.is_read === 0).length;

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", background: "#f8f7f2", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
        <div style={{ background: "#ffffff", border: "1px solid #eee6dc", borderRadius: "20px", padding: "28px 34px", boxShadow: "0 10px 24px rgba(0,0,0,0.05)", fontSize: "18px", fontWeight: "600", color: "#374151" }}>
          Loading orders...
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f8f7f2", padding: "40px 16px 60px" }}>
      <div style={{ maxWidth: "1180px", margin: "0 auto" }}>
        <div style={{ marginBottom: "28px", textAlign: "center" }}>
          <h1 style={{ margin: "0 0 10px", fontSize: "clamp(34px, 6vw, 56px)", fontWeight: "800", color: "#1f2937", letterSpacing: "-0.03em" }}>
            Manage <span style={{ color: "#ef6a63" }}>Orders</span>
          </h1>

          <p style={{ margin: 0, color: "#6b7280", fontSize: "16px", lineHeight: 1.7 }}>
            Track customer orders, filter by date, and update order status in real time.
          </p>
        </div>

        <div className="admin-order-stats" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "18px", marginBottom: "24px" }}>
          <div style={statCard}>
            <div style={statLabel}>Total Orders</div>
            <div style={{ ...statValue, color: "#1f2937" }}>{filteredOrders.length}</div>
          </div>

          <div style={statCard}>
            <div style={statLabel}>Revenue</div>
            <div style={{ ...statValue, color: "#35b67a" }}>£ {formattedRevenue}</div>
          </div>

          <div style={statCard}>
            <div style={statLabel}>Pending Orders</div>
            <div style={{ ...statValue, color: "#d97706" }}>
              {filteredOrders.filter((o) => o.status === "pending").length}
            </div>
          </div>

          <div style={statCard}>
            <div style={statLabel}>Unread Orders</div>
            <div style={{ ...statValue, color: "#ef4444" }}>{unreadOrders}</div>
          </div>
        </div>

        <div className="admin-order-filter-box" style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "24px", padding: "18px", border: "1px solid #eee6dc", borderRadius: "22px", background: "#fff", alignItems: "end", boxShadow: "0 12px 30px rgba(0,0,0,0.05)" }}>
          <div style={{ flex: "1 1 260px", minWidth: "220px" }}>
            <label style={filterLabel}>Search by Order ID / Mobile Number</label>
            <input type="text" placeholder="e.g. 12 or 07123456789" value={orderSearch} onChange={(e) => setOrderSearch(e.target.value)} style={filterInput} />
          </div>

          <div style={{ flex: "1 1 260px", minWidth: "220px" }}>
            <label style={filterLabel}>Search by Date</label>
            <input type="date" value={dateSearch} onChange={(e) => setDateSearch(e.target.value)} style={filterInput} />
          </div>

          <div style={{ flex: "0 0 auto" }}>
            <button onClick={() => { setOrderSearch(""); setDateSearch(""); }} style={clearButton}>
              Clear Filters
            </button>
          </div>
        </div>

          {selectedOrderIds.length > 0 && (
            <div
              style={{
                background: "#111827",
                color: "#fff",
                padding: "16px 20px",
                borderRadius: "18px",
                marginBottom: "20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "16px",
                flexWrap: "wrap",
              }}
            >
              <div style={{ fontWeight: "700" }}>
                {selectedOrderIds.length} Order(s) Selected
              </div>

              <button
                onClick={handleDeleteSelected}
                disabled={deleting}
                style={{
                  padding: "12px 18px",
                  borderRadius: "12px",
                  border: "none",
                  background: "#ef4444",
                  color: "#fff",
                  fontWeight: "800",
                  cursor: "pointer",
                }}
              >
                {deleting ? "Deleting..." : "Delete Selected"}
              </button>
            </div>
          )}

          <p style={{ marginBottom: "18px", color: "#6b7280", fontSize: "15px" }}>
            Showing <strong style={{ color: "#1f2937" }}>{filteredOrders.length}</strong> order(s)
          </p>

        {filteredOrders.length === 0 ? (
          <div style={{ padding: "44px 24px", border: "1px solid #eee6dc", borderRadius: "22px", background: "#ffffff", textAlign: "center", boxShadow: "0 10px 24px rgba(0,0,0,0.05)" }}>
            <h2 style={{ margin: "0 0 10px", fontSize: "28px", fontWeight: "800", color: "#1f2937" }}>
              No matching orders found
            </h2>
            <p style={{ margin: 0, fontSize: "16px", color: "#6b7280" }}>
              Try changing the order number or date filter.
            </p>
          </div>
        ) : (
          filteredOrders.map((order) => (
            <div key={order.id} style={{ border: "1px solid #eee6dc", borderRadius: "24px", padding: "22px", marginBottom: "22px", background: order.is_read === 0 ? "#fffdf4" : "#fff", boxShadow: "0 12px 30px rgba(0,0,0,0.05)" }}>
              <div className="admin-order-top" style={{ display: "flex", justifyContent: "space-between", gap: "20px", flexWrap: "wrap", marginBottom: "18px", borderBottom: "1px solid #f2ede6", paddingBottom: "16px" }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", marginBottom: "10px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <input
                        type="checkbox"
                        checked={selectedOrderIds.includes(order.id)}
                        onChange={() => toggleOrderSelection(order.id)}
                        style={{
                          width: "18px",
                          height: "18px",
                          cursor: "pointer",
                        }}
                      />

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
                    </div>

                    {order.is_read === 0 && (
                      <span style={newBadge}>
                        NEW
                      </span>
                    )}

                    <span style={{ background: "#fff7df", color: "#8a6d00", padding: "7px 12px", borderRadius: "999px", fontSize: "13px", fontWeight: "700", textTransform: "capitalize" }}>
                      {order.order_type || "delivery"}
                    </span>
                  </div>

                  <div className="admin-order-meta-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px 20px" }}>
                    <p style={metaText}><strong style={metaStrong}>Customer:</strong> {order.customer_name}</p>
                    <p style={metaText}><strong style={metaStrong}>Phone:</strong> {order.phone || "N/A"}</p>
                    <p style={metaText}><strong style={metaStrong}>Email:</strong> {order.customer_email}</p>
                    <p style={metaText}><strong style={metaStrong}>Date:</strong> {formatDateTime(order.created_at)}</p>

                    {order.order_type === "delivery" && (
                      <p style={{ ...metaText, gridColumn: "span 2", wordBreak: "break-word" }}>
                        <strong style={metaStrong}>Address:</strong> {order.address || "N/A"}
                      </p>
                    )}

                    {order.note && (
                      <p style={{ ...metaText, gridColumn: "span 2", wordBreak: "break-word" }}>
                        <strong style={metaStrong}>Note:</strong> {order.note}
                      </p>
                    )}
                  </div>
                </div>

                <div style={{ minWidth: "240px", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "12px" }}>
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "flex-end" }}>
                    <span style={getPaymentStyle(order.payment_status)}>{order.payment_status}</span>
                    <span style={getStatusStyle(order.status)}>{order.status}</span>
                  </div>

                  <div style={{ background: "#f8fafc", border: "1px solid #edf1f5", borderRadius: "18px", padding: "14px 18px", minWidth: "180px", textAlign: "right" }}>
                    <div style={{ fontSize: "13px", color: "#6b7280", marginBottom: "4px" }}>Order Total</div>
                    <div style={{ fontSize: "30px", fontWeight: "800", color: "#35b67a", lineHeight: 1.1 }}>
                      £ {order.total_amount}
                    </div>
                  </div>

                  <select value={order.status} onChange={(e) => handleStatusChange(order.id, e.target.value)} disabled={updatingOrderId === order.id} style={selectStyle}>
                    <option value="pending">Pending</option>
                    <option value="preparing">Preparing</option>
                    <option value="ready">Ready</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>

                  {order.is_read === 0 && (
                    <button onClick={() => handleMarkRead(order.id)} style={markReadButton}>
                      Mark as Read
                    </button>
                  )}
                  <button
                    onClick={() => handlePrintInvoice(order)}
                    style={{
                      padding: "11px 14px",
                      borderRadius: "12px",
                      border: "none",
                      background: "#f4cd19",
                      color: "#111",
                      fontWeight: "800",
                      cursor: "pointer",
                      minWidth: "180px",
                      marginTop: "10px",
                    }}
                  >
                    Print Invoice
                  </button>
                </div>
              </div>

              <div>
                <h4 style={{ marginBottom: "14px", fontSize: "22px", fontWeight: "800", color: "#1f2937" }}>
                  Items
                </h4>

                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {order.items.map((item) => (
                    <div key={item.id} className="admin-order-item-card" style={{ display: "grid", gridTemplateColumns: "80px 1fr auto", alignItems: "center", gap: "14px", padding: "14px", border: "1px solid #f1ece5", borderRadius: "18px", background: "#fcfcfb" }}>
                      <img src={item.image ? `${import.meta.env.VITE_API_BASE_URL}${item.image}` : "https://via.placeholder.com/80"} alt={item.name} style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "12px", display: "block", border: "1px solid #eee7de" }} />

                      <div style={{ minWidth: 0 }}>
                        <p style={{ margin: "0 0 6px", fontWeight: "800", fontSize: "18px", color: "#1f2937" }}>
                          {item.name}
                        </p>

                        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "6px" }}>
                          <span style={itemQtyBadge}>Qty: {item.quantity}</span>
                          <span style={itemSpicyBadge}>Spicy: {item.spicy_level || "medium"}</span>
                        </div>

                        <p style={{ margin: 0, color: "#6b7280", fontSize: "15px" }}>
                          Unit Price: <strong style={{ color: "#374151" }}>£ {item.price}</strong>
                        </p>
                      </div>

                      <div style={{ fontWeight: "800", fontSize: "20px", color: "#1f2937", whiteSpace: "nowrap" }}>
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

const statCard = {
  background: "#ffffff",
  border: "1px solid #eee6dc",
  borderRadius: "22px",
  padding: "22px",
  boxShadow: "0 12px 30px rgba(0,0,0,0.05)",
};

const statLabel = {
  color: "#6b7280",
  marginBottom: "8px",
  fontWeight: "600",
};

const statValue = {
  fontSize: "34px",
  fontWeight: "800",
};

const filterLabel = {
  display: "block",
  marginBottom: "8px",
  fontWeight: "700",
  color: "#374151",
  fontSize: "14px",
};

const filterInput = {
  width: "100%",
  padding: "13px 14px",
  borderRadius: "14px",
  border: "1px solid #ddd6ca",
  background: "#fcfbf8",
  boxSizing: "border-box",
  fontSize: "15px",
  outline: "none",
};

const clearButton = {
  padding: "13px 18px",
  borderRadius: "14px",
  border: "1px solid #ddd6ca",
  cursor: "pointer",
  height: "50px",
  background: "#ffffff",
  fontWeight: "700",
};

const newBadge = {
  background: "#ef4444",
  color: "#fff",
  padding: "7px 12px",
  borderRadius: "999px",
  fontSize: "12px",
  fontWeight: "800",
  letterSpacing: "0.03em",
};

const metaText = {
  margin: 0,
  color: "#6b7280",
  lineHeight: 1.7,
};

const metaStrong = {
  color: "#374151",
};

const selectStyle = {
  padding: "11px 12px",
  borderRadius: "12px",
  border: "1px solid #ddd6ca",
  background: "#fcfbf8",
  minWidth: "180px",
  fontWeight: "600",
  outline: "none",
};

const markReadButton = {
  padding: "11px 14px",
  borderRadius: "12px",
  border: "none",
  background: "#111827",
  color: "#fff",
  fontWeight: "700",
  cursor: "pointer",
  minWidth: "180px",
};

const itemQtyBadge = {
  background: "#eefbf4",
  color: "#166534",
  padding: "6px 10px",
  borderRadius: "999px",
  fontSize: "13px",
  fontWeight: "700",
};

const itemSpicyBadge = {
  background: "#fff4e8",
  color: "#ef6a63",
  padding: "6px 10px",
  borderRadius: "999px",
  fontSize: "13px",
  fontWeight: "700",
  textTransform: "capitalize",
};