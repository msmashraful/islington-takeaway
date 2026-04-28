import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";


export default function Cart() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    cartTotal,
  } = useCart();
const DELIVERY_CHARGE = 3;
const finalTotal = cartTotal + DELIVERY_CHARGE;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8f7f2",
        padding: "40px 16px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* Header */}
        <div
          style={{
            marginBottom: "30px",
            textAlign: "center",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "clamp(32px, 5vw, 52px)",
              fontWeight: "800",
              color: "#1f2937",
              letterSpacing: "-0.03em",
            }}
          >
            My <span style={{ color: "#ef6a63" }}>Cart</span>
          </h1>

          <p
            style={{
              marginTop: "10px",
              color: "#6b7280",
              fontSize: "16px",
            }}
          >
            Review your selected items before checkout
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
            }}
          >
            <h2
              style={{
                margin: "0 0 10px",
                color: "#1f2937",
                fontSize: "28px",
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
              Add some delicious food to get started.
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
            className="cart-grid-fix"
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr",
              gap: "24px",
            }}
          >
            {/* Cart Items */}
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              {cartItems.map((item) => (
                <div
                  key={`${item.id}-${item.spicyLevel}`}
                  className="cart-card-mobile"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "140px 1fr auto",
                    gap: "20px",
                    alignItems: "center",
                    background: "#ffffff",
                    borderRadius: "22px",
                    padding: "18px",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
                    border: "1px solid #f0ebe5",
                  }}
                >
                  {/* Image */}
                  <div
                    style={{
                      width: "140px",
                      height: "120px",
                      borderRadius: "16px",
                      overflow: "hidden",
                      background: "#f3f4f6",
                    }}
                  >
                    <img
                      src={
                        item.image
                          ? `${import.meta.env.VITE_API_BASE_URL}${item.image}`
                          : "https://via.placeholder.com/140"
                      }
                      alt={item.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  </div>

                  {/* Details */}
                  <div>
                    <h3
                      style={{
                        margin: "0 0 8px",
                        fontSize: "24px",
                        fontWeight: "800",
                        color: "#1f2937",
                      }}
                    >
                      {item.name}
                    </h3>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "10px",
                        marginBottom: "10px",
                      }}
                    >
                      <span
                        style={{
                          background: "#fff4e8",
                          color: "#ef6a63",
                          padding: "6px 12px",
                          borderRadius: "999px",
                          fontSize: "14px",
                          fontWeight: "600",
                        }}
                      >
                        Spicy: {item.spicyLevel}
                      </span>

                      <span
                        style={{
                          background: "#eefbf4",
                          color: "#35b67a",
                          padding: "6px 12px",
                          borderRadius: "999px",
                          fontSize: "14px",
                          fontWeight: "600",
                        }}
                      >
                        Price: £ {item.price}
                      </span>
                    </div>

                    <p
                      style={{
                        margin: 0,
                        color: "#6b7280",
                        fontSize: "16px",
                        fontWeight: "500",
                      }}
                    >
                      Subtotal:{" "}
                      <span
                        style={{
                          color: "#1f2937",
                          fontWeight: "800",
                        }}
                      >
                        £ {item.price * item.quantity}
                      </span>
                    </p>
                  </div>

                  {/* Actions */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "14px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        background: "#f9fafb",
                        border: "1px solid #e5e7eb",
                        borderRadius: "14px",
                        overflow: "hidden",
                      }}
                    >
                      <button
                        onClick={() => decreaseQuantity(item.id, item.spicyLevel)}
                        style={{
                          width: "42px",
                          height: "42px",
                          border: "none",
                          background: "transparent",
                          fontSize: "22px",
                          cursor: "pointer",
                          color: "#374151",
                        }}
                      >
                        -
                      </button>

                      <span
                        style={{
                          minWidth: "42px",
                          textAlign: "center",
                          fontWeight: "700",
                          color: "#1f2937",
                        }}
                      >
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(item.id, item.spicyLevel)}
                        style={{
                          width: "42px",
                          height: "42px",
                          border: "none",
                          background: "transparent",
                          fontSize: "22px",
                          cursor: "pointer",
                          color: "#374151",
                        }}
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id, item.spicyLevel)}
                      style={{
                        background: "#fff1f2",
                        color: "#dc2626",
                        border: "none",
                        padding: "10px 18px",
                        borderRadius: "12px",
                        fontWeight: "700",
                        cursor: "pointer",
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div>
              <div
                style={{
                  background: "#ffffff",
                  borderRadius: "22px",
                  padding: "24px",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
                  border: "1px solid #f0ebe5",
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
                    justifyContent: "space-between",
                    marginBottom: "14px",
                    color: "#6b7280",
                    fontSize: "16px",
                  }}
                >
                  <span>Items</span>
                  <span>{cartItems.length}</span>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "14px",
                    color: "#6b7280",
                    fontSize: "16px",
                  }}
                >
                <span>Delivery</span>
                <span>£ {DELIVERY_CHARGE}</span>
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
                      fontWeight: "600",
                      color: "#374151",
                    }}
                  >
                    Total
                  </span>

                  <span
                    style={{
                      fontSize: "30px",
                      fontWeight: "800",
                      color: "#35b67a",
                    }}
                  >
                    £ {finalTotal}
                  </span>
                </div>

                <Link to="/checkout" style={{ textDecoration: "none" }}>
                  <button
                    style={{
                      width: "100%",
                      background: "#f4cd19",
                      color: "#111",
                      padding: "15px 20px",
                      borderRadius: "14px",
                      border: "none",
                      fontWeight: "800",
                      fontSize: "16px",
                      cursor: "pointer",
                      boxShadow: "0 12px 24px rgba(244,205,25,0.25)",
                    }}
                  >
                    Go to Checkout
                  </button>
                </Link>

                <Link
                  to="/products"
                  style={{
                    textDecoration: "none",
                    display: "block",
                    marginTop: "14px",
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
                    Continue Shopping
                  </button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>
        {`
          @media (max-width: 900px) {
            .cart-grid-fix {
              grid-template-columns: 1fr !important;
            }
          }

          @media (max-width: 768px) {
            .cart-card-mobile {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </div>
  );
}