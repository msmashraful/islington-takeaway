import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  fetchAdminAnalytics,
  deleteOrdersByDateRange,
} from "../api/adminAnalyticsApi";
import { fetchAllOrders } from "../api/adminOrderApi";
import { useAuth } from "../context/AuthContext";

const API_URL = import.meta.env.VITE_API_BASE_URL;

export default function AdminDashboard() {
  const { token } = useAuth();

  const [analytics, setAnalytics] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
  });

  const [openingHours, setOpeningHours] = useState({
    openingTime: "",
    closingTime: "",
  });

  const [dateRange, setDateRange] = useState({
    startDate: "",
    endDate: "",
  });

  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [savingHours, setSavingHours] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [notificationEnabled, setNotificationEnabled] = useState(false);
  const unreadCountRef = useRef(0);
  const soundIntervalRef = useRef(null);

  const playNewOrderSound = () => {
    const audio = new Audio("/sounds/new-order.mp3");
    audio.volume = 1;
    audio.play().catch((err) => {
      console.log("Audio blocked:", err);
    });
  };
const requestNotificationPermission = async () => {
  if (!("Notification" in window)) {
    alert("This browser does not support browser notifications");
    return;
  }

  const permission = await Notification.requestPermission();

  if (permission === "granted") {
    setNotificationEnabled(true);
    alert("Browser notification enabled");
  } else {
    alert("Notification permission denied");
  }
};

const showOrderNotification = (unreadCount) => {
  if (!("Notification" in window)) return;

  if (Notification.permission !== "granted") {
    console.log("Notification permission:", Notification.permission);
    return;
  }

  const notification = new Notification("🍽️ New Order Received!", {
    body: `You have ${unreadCount} unread order(s). Please check admin orders.`,
    icon: "/favicon.ico",
    tag: "new-order-alert",
    requireInteraction: true,
  });

  notification.onclick = () => {
    window.focus();
    window.location.href = "/admin/orders";
  };
};
  const loadAnalytics = async () => {
    try {
      const data = await fetchAdminAnalytics(token);
      setAnalytics(data);
    } catch (error) {
      console.error("Failed to load analytics:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadOpeningHours = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/settings/opening-hours`);

      setOpeningHours({
        openingTime: res.data.opening_time || "16:45",
        closingTime: res.data.closing_time || "23:10",
      });
    } catch (error) {
      console.error("Failed to load opening hours:", error);
    }
  };

  useEffect(() => {
    if (token) {
      loadAnalytics();
      loadOpeningHours();
    }
  }, [token]);

  useEffect(() => {
    if (!token || !soundEnabled) return;

    const checkUnreadOrders = async () => {
      try {
        const data = await fetchAllOrders(token);

        const unreadCount = data.filter((order) => order.is_read === 0).length;

        if (unreadCount > 0 && unreadCount !== unreadCountRef.current) {
           console.log("Notification Triggered");
          playNewOrderSound();
          showOrderNotification(unreadCount);
        }

        unreadCountRef.current = unreadCount;

        if (unreadCount > 0 && !soundIntervalRef.current) {
          soundIntervalRef.current = setInterval(() => {
            playNewOrderSound();
          }, 5000);
        }

        if (unreadCount === 0 && soundIntervalRef.current) {
          clearInterval(soundIntervalRef.current);
          soundIntervalRef.current = null;
        }
      } catch (error) {
        console.error("Unread order check failed:", error);
      }
    };

    checkUnreadOrders();

    const interval = setInterval(checkUnreadOrders, 10000);

    return () => {
      clearInterval(interval);

      if (soundIntervalRef.current) {
        clearInterval(soundIntervalRef.current);
        soundIntervalRef.current = null;
      }
    };
  }, [token, soundEnabled]);

  const handleOpeningHoursChange = (e) => {
    setOpeningHours((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSaveOpeningHours = async () => {
    if (!openingHours.openingTime || !openingHours.closingTime) {
      alert("Please select opening and closing time");
      return;
    }

    try {
      setSavingHours(true);

      await axios.put(
        `${API_URL}/api/settings/opening-hours`,
        {
          openingTime: openingHours.openingTime,
          closingTime: openingHours.closingTime,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Opening hours updated successfully");
      loadOpeningHours();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to update opening hours");
    } finally {
      setSavingHours(false);
    }
  };

  const isOpenNow = () => {
    if (!openingHours.openingTime || !openingHours.closingTime) return false;

    const nowUK = new Date(
      new Date().toLocaleString("en-US", { timeZone: "Europe/London" })
    );

    const [openHour, openMin] = openingHours.openingTime.split(":").map(Number);
    const [closeHour, closeMin] = openingHours.closingTime.split(":").map(Number);

    const currentMinutes = nowUK.getHours() * 60 + nowUK.getMinutes();
    const openMinutes = openHour * 60 + openMin;
    const closeMinutes = closeHour * 60 + closeMin;

    return currentMinutes >= openMinutes && currentMinutes <= closeMinutes;
  };

  const handleDateChange = (e) => {
    setDateRange((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleDeleteByDateRange = async () => {
    if (!dateRange.startDate || !dateRange.endDate) {
      alert("Please select start date and end date");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete orders from ${dateRange.startDate} to ${dateRange.endDate}?`
    );

    if (!confirmed) return;

    try {
      setDeleting(true);

      const result = await deleteOrdersByDateRange(
        dateRange.startDate,
        dateRange.endDate,
        token
      );

      alert(`${result.deletedOrders} order(s) deleted successfully`);
      loadAnalytics();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to delete orders");
    } finally {
      setDeleting(false);
    }
  };

  const cardStyle = {
    border: "1px solid #eee6dc",
    borderRadius: "24px",
    padding: "24px",
    background: "#fff",
    boxShadow: "0 12px 30px rgba(0,0,0,0.05)",
  };

  const inputStyle = {
    width: "100%",
    padding: "13px 14px",
    borderRadius: "14px",
    border: "1px solid #ddd6ca",
    background: "#fcfbf8",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
  };

  const statCards = [
    {
      title: "Total Orders",
      value: analytics.totalOrders,
      color: "#ef6a63",
      bg: "#fff4f2",
    },
    {
      title: "Total Revenue",
      value: `£ ${analytics.totalRevenue}`,
      color: "#35b67a",
      bg: "#eefbf4",
    },
    {
      title: "Pending Orders",
      value: analytics.pendingOrders,
      color: "#d97706",
      bg: "#fff7df",
    },
  ];

  const quickLinks = [
    {
      to: "/admin/products/new",
      title: "Add Menu Item",
      desc: "Create a new food item.",
      icon: "➕",
      bg: "#fff4f2",
    },
    {
      to: "/admin/menu-items",
      title: "Manage Menu",
      desc: "Edit and delete menu items.",
      icon: "🍽️",
      bg: "#eefbf4",
    },
    {
      to: "/admin/orders",
      title: "Manage Orders",
      desc: "Update takeaway order status.",
      icon: "📦",
      bg: "#fff7df",
    },
    {
      to: "/admin/categories",
      title: "Manage Categories",
      desc: "Add and delete food categories.",
      icon: "🏷️",
      bg: "#eff6ff",
    },
    {
      to: "/admin/users",
      title: "All Customers",
      desc: "View customer profiles and contact details.",
      icon: "👥",
      bg: "#f3e8ff",
    },
  ];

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
          Loading dashboard...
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
      <div style={{ maxWidth: "1180px", margin: "0 auto" }}>
        <div style={{ marginBottom: "30px", textAlign: "center" }}>
          <h1
            style={{
              margin: "0 0 10px",
              fontSize: "clamp(34px, 6vw, 56px)",
              fontWeight: "800",
              color: "#1f2937",
              letterSpacing: "-0.03em",
            }}
          >
            Admin <span style={{ color: "#ef6a63" }}>Dashboard</span>
          </h1>

          <p
            style={{
              margin: 0,
              color: "#6b7280",
              fontSize: "16px",
              lineHeight: 1.7,
            }}
          >
            Monitor business performance, manage menu items, categories, and orders from one place.
          </p>

          <div style={{ marginTop: "20px" }}>
            <button
              onClick={() => {
                setSoundEnabled(true);
                playNewOrderSound();
              }}
              style={{
                background: soundEnabled ? "#22c55e" : "#f4cd19",
                color: soundEnabled ? "#fff" : "#111",
                border: "none",
                padding: "12px 20px",
                borderRadius: "12px",
                fontWeight: "800",
                cursor: "pointer",
                boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
              }}
            >
              {soundEnabled
                ? "🔔 Order Sound Enabled"
                : "🔊 Enable Order Notification Sound"}
            </button>
            <button
                onClick={requestNotificationPermission}
                style={{
                  marginLeft: "10px",
                  marginTop: "10px",
                  background: notificationEnabled ? "#22c55e" : "#111827",
                  color: "#fff",
                  border: "none",
                  padding: "12px 20px",
                  borderRadius: "12px",
                  fontWeight: "800",
                  cursor: "pointer",
                  boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
                }}
              >
                {notificationEnabled
                  ? "✅ Browser Notification Enabled"
                  : "🔔 Enable Browser Notification"}
              </button>
          </div>
        </div>

        <div
          className="admin-stats-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: "20px",
            marginBottom: "28px",
          }}
        >
          {statCards.map((card) => (
            <div key={card.title} style={cardStyle}>
              <div
                style={{
                  width: "54px",
                  height: "54px",
                  borderRadius: "16px",
                  background: card.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: card.color,
                  fontSize: "22px",
                  fontWeight: "800",
                  marginBottom: "16px",
                }}
              >
                ●
              </div>

              <h3
                style={{
                  margin: "0 0 10px",
                  color: "#6b7280",
                  fontSize: "16px",
                  fontWeight: "600",
                }}
              >
                {card.title}
              </h3>

              <p
                style={{
                  fontSize: "34px",
                  fontWeight: "800",
                  margin: 0,
                  color: "#1f2937",
                  lineHeight: 1.1,
                }}
              >
                {card.value}
              </p>
            </div>
          ))}
        </div>

        <div style={{ ...cardStyle, marginBottom: "28px" }}>
          <div
            className="opening-hours-top"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: "20px",
              flexWrap: "wrap",
              marginBottom: "22px",
            }}
          >
            <div>
              <h3
                style={{
                  margin: "0 0 8px",
                  fontSize: "28px",
                  fontWeight: "800",
                  color: "#1f2937",
                }}
              >
                Opening Hours Control
              </h3>

              <p
                style={{
                  margin: 0,
                  color: "#6b7280",
                  fontSize: "15px",
                  lineHeight: 1.7,
                  maxWidth: "620px",
                }}
              >
                Set the UK opening and closing time. Customers cannot place orders outside this time.
              </p>
            </div>

            <div
              style={{
                background: isOpenNow() ? "#eefbf4" : "#fff4f2",
                color: isOpenNow() ? "#166534" : "#dc2626",
                padding: "10px 14px",
                borderRadius: "999px",
                fontWeight: "800",
                fontSize: "14px",
              }}
            >
              {isOpenNow() ? "OPEN NOW" : "CLOSED NOW"}
            </div>
          </div>

          <div
            className="opening-hours-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr auto",
              gap: "14px",
              alignItems: "end",
            }}
          >
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "700",
                  color: "#374151",
                  fontSize: "14px",
                }}
              >
                Opening Time
              </label>

              <input
                type="time"
                name="openingTime"
                value={openingHours.openingTime}
                onChange={handleOpeningHoursChange}
                style={inputStyle}
              />
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "700",
                  color: "#374151",
                  fontSize: "14px",
                }}
              >
                Closing Time
              </label>

              <input
                type="time"
                name="closingTime"
                value={openingHours.closingTime}
                onChange={handleOpeningHoursChange}
                style={inputStyle}
              />
            </div>

            <button
              onClick={handleSaveOpeningHours}
              disabled={savingHours}
              style={{
                minHeight: "50px",
                background: savingHours ? "#d1d5db" : "#f4cd19",
                color: "#111",
                border: "none",
                padding: "0 22px",
                borderRadius: "14px",
                fontWeight: "800",
                fontSize: "15px",
                cursor: savingHours ? "not-allowed" : "pointer",
                boxShadow: savingHours
                  ? "none"
                  : "0 12px 24px rgba(244,205,25,0.22)",
              }}
            >
              {savingHours ? "Saving..." : "Save Hours"}
            </button>
          </div>

          <div
            style={{
              marginTop: "18px",
              padding: "14px 16px",
              borderRadius: "16px",
              background: "#fcfbf8",
              border: "1px solid #eee6dc",
              color: "#6b7280",
              fontSize: "15px",
              lineHeight: 1.7,
            }}
          >
            Current schedule:{" "}
            <strong style={{ color: "#1f2937" }}>
              {openingHours.openingTime || "--:--"} to {openingHours.closingTime || "--:--"}
            </strong>{" "}
            UK time.
          </div>
        </div>

        <div style={{ ...cardStyle, marginBottom: "28px" }}>
          <div
            className="admin-delete-top"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: "20px",
              flexWrap: "wrap",
              marginBottom: "20px",
            }}
          >
            <div>
              <h3
                style={{
                  margin: "0 0 8px",
                  fontSize: "28px",
                  fontWeight: "800",
                  color: "#1f2937",
                }}
              >
                Delete Orders by Date Range
              </h3>

              <p
                style={{
                  margin: 0,
                  color: "#6b7280",
                  fontSize: "15px",
                  lineHeight: 1.7,
                  maxWidth: "620px",
                }}
              >
                Remove old orders permanently by selecting a start and end date.
                Please use this carefully because this action cannot be undone.
              </p>
            </div>

            <div
              style={{
                background: "#fff4f2",
                color: "#ef4444",
                padding: "10px 14px",
                borderRadius: "14px",
                fontWeight: "700",
                fontSize: "14px",
              }}
            >
              Permanent Action
            </div>
          </div>

          <div
            className="admin-delete-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr auto",
              gap: "14px",
              alignItems: "end",
            }}
          >
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "700",
                  color: "#374151",
                  fontSize: "14px",
                }}
              >
                Start Date
              </label>

              <input
                type="date"
                name="startDate"
                value={dateRange.startDate}
                onChange={handleDateChange}
                style={inputStyle}
              />
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "700",
                  color: "#374151",
                  fontSize: "14px",
                }}
              >
                End Date
              </label>

              <input
                type="date"
                name="endDate"
                value={dateRange.endDate}
                onChange={handleDateChange}
                style={inputStyle}
              />
            </div>

            <button
              onClick={handleDeleteByDateRange}
              disabled={deleting}
              style={{
                minHeight: "50px",
                background: deleting ? "#d1d5db" : "#ef4444",
                color: "#fff",
                border: "none",
                padding: "0 22px",
                borderRadius: "14px",
                fontWeight: "800",
                fontSize: "15px",
                cursor: deleting ? "not-allowed" : "pointer",
                boxShadow: "0 12px 24px rgba(239,68,68,0.18)",
              }}
            >
              {deleting ? "Deleting..." : "Delete Orders"}
            </button>
          </div>
        </div>

        <div>
          <div style={{ marginBottom: "18px" }}>
            <h2
              style={{
                margin: "0 0 8px",
                fontSize: "30px",
                fontWeight: "800",
                color: "#1f2937",
              }}
            >
              Quick Actions
            </h2>

            <p
              style={{
                margin: 0,
                color: "#6b7280",
                fontSize: "15px",
                lineHeight: 1.7,
              }}
            >
              Jump directly to the most important admin tasks.
            </p>
          </div>

          <div
            className="admin-links-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
              gap: "20px",
            }}
          >
            {quickLinks.map((item) => (
              <Link
                key={item.title}
                to={item.to}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div
                  style={{
                    ...cardStyle,
                    height: "100%",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-8px)";
                    e.currentTarget.style.boxShadow =
                      "0 18px 36px rgba(0,0,0,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 12px 30px rgba(0,0,0,0.05)";
                  }}
                >
                  <div
                    style={{
                      width: "58px",
                      height: "58px",
                      borderRadius: "18px",
                      background: item.bg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "26px",
                      marginBottom: "16px",
                    }}
                  >
                    {item.icon}
                  </div>

                  <h3
                    style={{
                      margin: "0 0 10px",
                      fontSize: "22px",
                      fontWeight: "800",
                      color: "#1f2937",
                    }}
                  >
                    {item.title}
                  </h3>

                  <p
                    style={{
                      margin: 0,
                      color: "#6b7280",
                      fontSize: "15px",
                      lineHeight: 1.7,
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style>
        {`
          @media (max-width: 900px) {
            .admin-stats-grid,
            .admin-delete-grid,
            .opening-hours-grid {
              grid-template-columns: 1fr !important;
            }

            .admin-links-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            }
          }

          @media (max-width: 640px) {
            .admin-links-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </div>
  );
}