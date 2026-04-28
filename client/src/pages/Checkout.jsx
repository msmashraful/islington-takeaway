import { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../context/AuthContext";
import { createOrder } from "../api/orderApi";
import { createCheckoutSession } from "../api/paymentApi";
import { getProfile } from "../api/authApi";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_BASE_URL;

const isRestaurantOpenUK = (openingTime, closingTime) => {
  if (!openingTime || !closingTime) return false;

  const nowUK = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Europe/London" })
  );

  const [openHour, openMin] = openingTime.split(":").map(Number);
  const [closeHour, closeMin] = closingTime.split(":").map(Number);

  const currentMinutes = nowUK.getHours() * 60 + nowUK.getMinutes();
  const openMinutes = openHour * 60 + openMin;
  const closeMinutes = closeHour * 60 + closeMin;

  return currentMinutes >= openMinutes && currentMinutes <= closeMinutes;
};

export default function Checkout() {
  const { cartItems, cartTotal } = useCart();
  const { token } = useAuth();

  const [formData, setFormData] = useState({
    phone: "",
    address: "",
    note: "",
    orderType: "delivery",
  });

  const [openingHours, setOpeningHours] = useState({
    openingTime: "16:45",
    closingTime: "23:10",
  });

  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const DELIVERY_CHARGE = 3;
  const deliveryFee = formData.orderType === "delivery" ? DELIVERY_CHARGE : 0;
  const finalTotal = cartTotal + deliveryFee;

  useEffect(() => {
    const loadOpeningHours = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/settings/opening-hours`);

        const openingTime = res.data.opening_time || "16:45";
        const closingTime = res.data.closing_time || "23:10";

        setOpeningHours({ openingTime, closingTime });
        setIsOpen(isRestaurantOpenUK(openingTime, closingTime));
      } catch (error) {
        console.error("Failed to load opening hours:", error);

        setOpeningHours({
          openingTime: "16:45",
          closingTime: "23:10",
        });

        setIsOpen(isRestaurantOpenUK("16:45", "23:10"));
      }
    };

    loadOpeningHours();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsOpen(
        isRestaurantOpenUK(openingHours.openingTime, openingHours.closingTime)
      );
    }, 60000);

    return () => clearInterval(timer);
  }, [openingHours]);

  useEffect(() => {
    const loadProfileDefaults = async () => {
      try {
        const data = await getProfile(token);

        setFormData((prev) => ({
          ...prev,
          phone: data.user.phone || "",
          address: data.user.default_address || "",
          orderType: data.user.preferred_order_type || "delivery",
        }));
      } catch (error) {
        console.error("Failed to load profile defaults:", error);
      }
    };

    if (token) {
      loadProfileDefaults();
    }
  }, [token]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handlePayment = async () => {
    if (!isOpen) {
      alert(
        `Ordering is closed. We accept orders from ${openingHours.openingTime} to ${openingHours.closingTime} UK time.`
      );
      return;
    }

    try {
      setLoading(true);

      const orderResponse = await createOrder(
        {
          items: cartItems,
          totalAmount: finalTotal,
          phone: formData.phone,
          address: formData.address,
          note: formData.note,
          orderType: formData.orderType,
        },
        token
      );

      const createdOrder = orderResponse.order;

      const paymentResponse = await createCheckoutSession(
        cartItems,
        createdOrder.id,
        token,
        deliveryFee
      );

      if (paymentResponse.url) {
        window.location.href = paymentResponse.url;
      }
    } catch (error) {
      console.error("Payment flow error:", error);
      alert(error.response?.data?.message || "Payment failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8f7f2",
        padding: "40px 16px 60px",
      }}
    >
      <div
        className="checkout-grid"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1.2fr 0.8fr",
          gap: "24px",
          alignItems: "start",
        }}
      >
        <div>
          <div style={{ marginBottom: "24px" }}>
            <h1
              style={{
                margin: "0 0 10px",
                fontSize: "clamp(34px, 6vw, 56px)",
                fontWeight: "800",
                color: "#1f2937",
                letterSpacing: "-0.03em",
              }}
            >
              Secure <span style={{ color: "#ef6a63" }}>Checkout</span>
            </h1>

            <p
              style={{
                margin: 0,
                color: "#6b7280",
                fontSize: "16px",
                lineHeight: 1.7,
              }}
            >
              Complete your order details and continue to payment safely.
            </p>
          </div>

          {cartItems.length === 0 ? (
            <div
              style={{
                background: "#ffffff",
                borderRadius: "22px",
                padding: "50px 20px",
                textAlign: "center",
                boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
                border: "1px solid #eee6dc",
              }}
            >
              <h2
                style={{
                  margin: "0 0 10px",
                  color: "#1f2937",
                  fontSize: "28px",
                  fontWeight: "800",
                }}
              >
                Your cart is empty
              </h2>

              <p
                style={{
                  margin: "0 0 24px",
                  color: "#6b7280",
                  fontSize: "16px",
                }}
              >
                Add some items before proceeding to checkout.
              </p>

              <Link to="/products" style={{ textDecoration: "none" }}>
                <button
                  style={{
                    background: "#f4cd19",
                    color: "#111",
                    padding: "14px 28px",
                    borderRadius: "12px",
                    border: "none",
                    fontWeight: "700",
                    cursor: "pointer",
                    boxShadow: "0 10px 20px rgba(244,205,25,0.25)",
                  }}
                >
                  Browse Menu
                </button>
              </Link>
            </div>
          ) : (
            <div
              style={{
                background: "#ffffff",
                borderRadius: "24px",
                border: "1px solid #eee6dc",
                padding: "24px",
                boxShadow: "0 12px 30px rgba(0,0,0,0.05)",
              }}
            >
              <h2
                style={{
                  margin: "0 0 20px",
                  fontSize: "28px",
                  fontWeight: "800",
                  color: "#1f2937",
                }}
              >
                Delivery Details
              </h2>

              {!isOpen && (
                <div
                  style={{
                    marginBottom: "18px",
                    padding: "14px 16px",
                    borderRadius: "14px",
                    background: "#fff1f2",
                    border: "1px solid #fecdd3",
                    color: "#dc2626",
                    fontWeight: "700",
                    lineHeight: 1.6,
                  }}
                >
                  Ordering is closed now. We accept orders from{" "}
                  {openingHours.openingTime} to {openingHours.closingTime} UK time.
                </div>
              )}

              <div style={{ marginBottom: "18px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "700",
                    color: "#374151",
                    fontSize: "14px",
                  }}
                >
                  Order Type
                </label>

                <select
                  name="orderType"
                  value={formData.orderType}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "14px 14px",
                    borderRadius: "14px",
                    border: "1px solid #ddd6ca",
                    outline: "none",
                    background: "#fcfbf8",
                    fontSize: "15px",
                    color: "#1f2937",
                  }}
                >
                  <option value="delivery">Delivery</option>
                  <option value="pickup">Pickup</option>
                </select>
              </div>

              <div style={{ marginBottom: "18px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "700",
                    color: "#374151",
                    fontSize: "14px",
                  }}
                >
                  Phone Number
                </label>

                <input
                  type="text"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "14px 14px",
                    borderRadius: "14px",
                    border: "1px solid #ddd6ca",
                    outline: "none",
                    background: "#fcfbf8",
                    fontSize: "15px",
                    color: "#1f2937",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              {formData.orderType === "delivery" && (
                <div style={{ marginBottom: "18px" }}>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      fontWeight: "700",
                      color: "#374151",
                      fontSize: "14px",
                    }}
                  >
                    Delivery Address
                  </label>

                  <textarea
                    name="address"
                    placeholder="Enter your full delivery address"
                    value={formData.address}
                    onChange={handleChange}
                    rows="4"
                    style={{
                      width: "100%",
                      padding: "14px 14px",
                      borderRadius: "14px",
                      border: "1px solid #ddd6ca",
                      outline: "none",
                      background: "#fcfbf8",
                      fontSize: "15px",
                      color: "#1f2937",
                      boxSizing: "border-box",
                      resize: "vertical",
                    }}
                  />
                </div>
              )}

              <div style={{ marginBottom: "10px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "700",
                    color: "#374151",
                    fontSize: "14px",
                  }}
                >
                  Special Note
                </label>

                <textarea
                  name="note"
                  placeholder="e.g. no onion, extra sauce"
                  value={formData.note}
                  onChange={handleChange}
                  rows="4"
                  style={{
                    width: "100%",
                    padding: "14px 14px",
                    borderRadius: "14px",
                    border: "1px solid #ddd6ca",
                    outline: "none",
                    background: "#fcfbf8",
                    fontSize: "15px",
                    color: "#1f2937",
                    boxSizing: "border-box",
                    resize: "vertical",
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div>
            <div
              style={{
                background: "#ffffff",
                borderRadius: "24px",
                border: "1px solid #eee6dc",
                padding: "24px",
                boxShadow: "0 12px 30px rgba(0,0,0,0.05)",
                position: "sticky",
                top: "20px",
              }}
            >
              <h2
                style={{
                  margin: "0 0 20px",
                  fontSize: "28px",
                  fontWeight: "800",
                  color: "#1f2937",
                }}
              >
                Order Summary
              </h2>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  marginBottom: "18px",
                }}
              >
                {cartItems.map((item) => (
                  <div
                    key={`${item.id}-${item.spicyLevel}`}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "14px",
                      paddingBottom: "14px",
                      borderBottom: "1px solid #f0ebe5",
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontWeight: "700",
                          color: "#1f2937",
                          marginBottom: "4px",
                          lineHeight: 1.4,
                        }}
                      >
                        {item.name}
                      </div>

                      <div style={{ fontSize: "14px", color: "#6b7280" }}>
                        {item.spicyLevel} × {item.quantity}
                      </div>
                    </div>

                    <div
                      style={{
                        fontWeight: "700",
                        color: "#35b67a",
                        whiteSpace: "nowrap",
                      }}
                    >
                      £ {item.price * item.quantity}
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "12px",
                  color: "#6b7280",
                  fontSize: "15px",
                }}
              >
                <span>Items</span>
                <span>{cartItems.length}</span>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "12px",
                  color: "#6b7280",
                  fontSize: "15px",
                }}
              >
                <span>Delivery</span>
                <span>
                  {formData.orderType === "pickup"
                    ? "No Charge"
                    : `£ ${DELIVERY_CHARGE}`}
                </span>
              </div>

              <div
                style={{
                  height: "1px",
                  background: "#ece7df",
                  margin: "18px 0",
                }}
              />

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "24px",
                }}
              >
                <span
                  style={{
                    fontSize: "18px",
                    fontWeight: "700",
                    color: "#374151",
                  }}
                >
                  Total
                </span>

                <span
                  style={{
                    fontSize: "32px",
                    fontWeight: "800",
                    color: "#35b67a",
                  }}
                >
                  £ {finalTotal}
                </span>
              </div>

              {!isOpen && (
                <p
                  style={{
                    color: "#dc2626",
                    fontWeight: "700",
                    marginBottom: "12px",
                    lineHeight: 1.5,
                  }}
                >
                  Ordering closed. Open: {openingHours.openingTime} –{" "}
                  {openingHours.closingTime} UK time.
                </p>
              )}

              <button
                onClick={handlePayment}
                disabled={loading || !isOpen}
                style={{
                  width: "100%",
                  background: loading || !isOpen ? "#d1d5db" : "#f4cd19",
                  color: "#111",
                  padding: "15px 20px",
                  borderRadius: "14px",
                  border: "none",
                  fontWeight: "800",
                  fontSize: "16px",
                  cursor: loading || !isOpen ? "not-allowed" : "pointer",
                  boxShadow:
                    loading || !isOpen
                      ? "none"
                      : "0 12px 24px rgba(244,205,25,0.25)",
                  marginBottom: "14px",
                }}
              >
                {!isOpen ? "Ordering Closed" : loading ? "Processing..." : "Pay Now"}
              </button>

              <Link
                to="/cart"
                style={{
                  textDecoration: "none",
                  display: "block",
                }}
              >
                <button
                  style={{
                    width: "100%",
                    background: "#ffffff",
                    color: "#1f2937",
                    padding: "14px 20px",
                    borderRadius: "14px",
                    border: "1px solid #e7ddd2",
                    fontWeight: "700",
                    fontSize: "16px",
                    cursor: "pointer",
                  }}
                >
                  Back to Cart
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>

      <style>
        {`
          @media (max-width: 900px) {
            .checkout-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </div>
  );
}