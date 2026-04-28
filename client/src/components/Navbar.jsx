import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/Logo.png";

export default function Navbar() {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const navLink = (active) => ({
    fontSize: "16px",
    fontWeight: active ? "800" : "600",
    color: active ? "#ef6a63" : "#4b5563",
    textDecoration: "none",
    transition: "0.25s",
  });

  const buttonBase = {
    padding: "10px 18px",
    borderRadius: "14px",
    fontWeight: "700",
    fontSize: "14px",
    cursor: "pointer",
    transition: "0.25s",
  };

  const dropdownLink = {
    padding: "10px 12px",
    textDecoration: "none",
    color: "#374151",
    fontWeight: "600",
    borderRadius: "10px",
  };

  return (
    <header
      style={{
        background: "#efefec",
        position: "sticky",
        top: 0,
        zIndex: 50,
        borderBottom: "1px solid #ddd",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "12px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* LOGO */}
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
            color: "inherit",
          }}
        >
          <img src={logo} alt="logo" style={{ width: "55px" }} />
          <div>
            <h2 style={{ margin: 0, fontSize: "22px" }}>
              Islington  Indian Restaurant
            </h2>
            <small style={{ color: "#777", fontWeight: "700" }}>
              TASTE THE BEST
            </small>
          </div>
        </Link>

        {/* DESKTOP NAV */}
        <div
          className="desktop-menu"
          style={{
            display: "flex",
            gap: "22px",
            alignItems: "center",
          }}
        >
          <Link to="/" style={navLink(isActive("/"))}>
            Home
          </Link>

          <Link to="/products" style={navLink(isActive("/products"))}>
            Menu
          </Link>

          <Link to="/cart" style={navLink(isActive("/cart"))}>
            Cart ({cartCount})
          </Link>

          <Link to="/contact" style={navLink(isActive("/contact"))}>
            Contact Us
          </Link>

          {user ? (
            <div style={{ position: "relative" }}>
              <div
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  cursor: "pointer",
                  padding: "7px 12px",
                  borderRadius: "16px",
                  background: "#fff",
                  border: "1px solid #ddd",
                  boxShadow: "0 6px 18px rgba(0,0,0,0.05)",
                }}
              >
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    background: "#f4cd19",
                    color: "#111",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "900",
                  }}
                >
                  {user.name?.charAt(0).toUpperCase() || "U"}
                </div>

                <div style={{ lineHeight: 1.2 }}>
                  <div
                    style={{
                      fontSize: "14px",
                      fontWeight: "800",
                      color: "#1f2937",
                    }}
                  >
                    {user.name || "User"}
                  </div>
                  <small style={{ color: "#6b7280", fontWeight: "600" }}>
                    {user.role === "admin" ? "Admin" : "Customer"}
                  </small>
                </div>

                <span style={{ color: "#6b7280", fontSize: "13px" }}>▼</span>
              </div>

              {userMenuOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "58px",
                    right: 0,
                    width: "210px",
                    background: "#fff",
                    borderRadius: "16px",
                    boxShadow: "0 16px 35px rgba(0,0,0,0.14)",
                    padding: "10px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                    zIndex: 100,
                    border: "1px solid #eee",
                  }}
                >
                  <Link
                    to="/profile"
                    style={dropdownLink}
                    onClick={() => setUserMenuOpen(false)}
                  >
                    Profile
                  </Link>

                  <Link
                    to="/my-orders"
                    style={dropdownLink}
                    onClick={() => setUserMenuOpen(false)}
                  >
                    My Orders
                  </Link>

                  {user.role === "admin" && (
                    <Link
                      to="/admin"
                      style={dropdownLink}
                      onClick={() => setUserMenuOpen(false)}
                    >
                      Admin Panel
                    </Link>
                  )}

                  <div
                    style={{
                      height: "1px",
                      background: "#eee",
                      margin: "6px 0",
                    }}
                  />

                  <button
                    onClick={() => {
                      setUserMenuOpen(false);
                      logout();
                    }}
                    style={{
                      ...buttonBase,
                      background: "#f4cd19",
                      border: "none",
                      width: "100%",
                    }}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login">
                <button
                  style={{
                    ...buttonBase,
                    background: "#fff",
                    border: "1px solid #ddd",
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.background = "#f4cd19")}
                  onMouseOut={(e) => (e.currentTarget.style.background = "#fff")}
                >
                  Login
                </button>
              </Link>

              <Link to="/register">
                <button
                  style={{
                    ...buttonBase,
                    background: "#f4cd19",
                    border: "none",
                    fontWeight: "800",
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.background = "#ffd633")}
                  onMouseOut={(e) => (e.currentTarget.style.background = "#f4cd19")}
                >
                  Create Account
                </button>
              </Link>
            </>
          )}
        </div>

        {/* HAMBURGER */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="hamburger"
          style={{
            display: "none",
            fontSize: "24px",
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div
          style={{
            background: "#fff",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <Link to="/" style={navLink(isActive("/"))}>Home</Link>
          <Link to="/products" style={navLink(isActive("/products"))}>Menu</Link>
          <Link to="/cart" style={navLink(isActive("/cart"))}>Cart ({cartCount})</Link>
          <Link to="/contact" style={navLink(isActive("/contact"))}>Contact Us</Link>

          {user ? (
            <>
              <Link to="/profile" style={navLink(isActive("/profile"))}>Profile</Link>
              <Link to="/my-orders" style={navLink(isActive("/my-orders"))}>My Orders</Link>

              {user.role === "admin" && (
                <Link to="/admin" style={navLink(isActive("/admin"))}>
                  Admin Panel
                </Link>
              )}

              <button
                onClick={logout}
                style={{
                  ...buttonBase,
                  background: "#f4cd19",
                  border: "none",
                  width: "100%",
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">
                <button style={{ ...buttonBase, width: "100%" }}>
                  Login
                </button>
              </Link>

              <Link to="/register">
                <button
                  style={{
                    ...buttonBase,
                    width: "100%",
                    background: "#f4cd19",
                    border: "none",
                  }}
                >
                  Create Account
                </button>
              </Link>
            </>
          )}
        </div>
      )}

      <style>
        {`
          @media (max-width: 900px) {
            .desktop-menu {
              display: none !important;
            }

            .hamburger {
              display: block !important;
            }
          }
        `}
      </style>
    </header>
  );
}