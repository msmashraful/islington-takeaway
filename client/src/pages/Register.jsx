import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { registerUser, googleLoginUser } from "../api/authApi";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const data = await registerUser(formData);
      login(data);
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setGoogleLoading(true);
      const data = await googleLoginUser(credentialResponse.credential);
      login(data);
      navigate("/");
    } catch (error) {
      console.error("Google register/login error:", error);
      alert(error.response?.data?.message || "Google signup failed");
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8f7f2",
        padding: "40px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        className="register-grid"
        style={{
          width: "100%",
          maxWidth: "1100px",
          display: "grid",
          gridTemplateColumns: "0.95fr 1.05fr",
          gap: "24px",
          alignItems: "stretch",
        }}
      >
        {/* LEFT PANEL */}
        <div
          style={{
            background: "linear-gradient(135deg, #ef6a63 0%, #da5b54 100%)",
            borderRadius: "28px",
            padding: "34px 28px",
            color: "#ffffff",
            boxShadow: "0 18px 38px rgba(0,0,0,0.08)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: "190px",
              height: "190px",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.10)",
              top: "-50px",
              right: "-40px",
            }}
          />
          <div
            style={{
              position: "absolute",
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.08)",
              bottom: "18px",
              left: "-24px",
            }}
          />

          <div style={{ position: "relative", zIndex: 2 }}>
            <div
              style={{
                width: "96px",
                height: "96px",
                borderRadius: "24px",
                background: "#ffffff",
                color: "#1f2937",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "40px",
                fontWeight: "800",
                marginBottom: "22px",
                boxShadow: "0 12px 24px rgba(0,0,0,0.12)",
              }}
            >
              👤
            </div>

            <h1
              style={{
                margin: "0 0 10px",
                fontSize: "clamp(32px, 5vw, 48px)",
                fontWeight: "800",
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: "#ffffff",
              }}
            >
              Create
              <br />
              Account
            </h1>

            <p
              style={{
                margin: "0 0 24px",
                color: "rgba(255,255,255,0.92)",
                fontSize: "15px",
                lineHeight: 1.8,
                maxWidth: "420px",
              }}
            >
              Join now to save your cart, manage orders, store delivery details,
              and enjoy a faster and smoother food ordering experience.
            </p>

            <div
              style={{
                display: "grid",
                gap: "14px",
              }}
            >
              <div
                style={{
                  background: "rgba(255,255,255,0.14)",
                  border: "1px solid rgba(255,255,255,0.22)",
                  borderRadius: "16px",
                  padding: "14px 16px",
                }}
              >
                <div
                  style={{
                    fontSize: "13px",
                    opacity: 0.9,
                    marginBottom: "4px",
                  }}
                >
                  Quick Registration
                </div>
                <div style={{ fontWeight: "700" }}>
                  Create your account in just a few simple steps
                </div>
              </div>

              <div
                style={{
                  background: "rgba(255,255,255,0.14)",
                  border: "1px solid rgba(255,255,255,0.22)",
                  borderRadius: "16px",
                  padding: "14px 16px",
                }}
              >
                <div
                  style={{
                    fontSize: "13px",
                    opacity: 0.9,
                    marginBottom: "4px",
                  }}
                >
                  Easy Ordering
                </div>
                <div style={{ fontWeight: "700" }}>
                  Access menu, track orders, and checkout faster anytime
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div
          style={{
            background: "#ffffff",
            border: "1px solid #eee6dc",
            borderRadius: "28px",
            padding: "32px 28px",
            boxShadow: "0 14px 32px rgba(0,0,0,0.05)",
          }}
        >
          <div style={{ marginBottom: "24px" }}>
            <h2
              style={{
                margin: "0 0 8px",
                fontSize: "32px",
                fontWeight: "800",
                color: "#1f2937",
                letterSpacing: "-0.02em",
              }}
            >
              Sign Up
            </h2>

            <p
              style={{
                margin: 0,
                color: "#6b7280",
                fontSize: "15px",
                lineHeight: 1.7,
              }}
            >
              Fill in your details below to create your new account.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "16px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "700",
                  color: "#374151",
                  fontSize: "14px",
                }}
              >
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                style={{
                  display: "block",
                  width: "100%",
                  padding: "14px 14px",
                  borderRadius: "14px",
                  border: "1px solid #ddd6ca",
                  background: "#fcfbf8",
                  color: "#1f2937",
                  fontSize: "15px",
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "700",
                  color: "#374151",
                  fontSize: "14px",
                }}
              >
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                style={{
                  display: "block",
                  width: "100%",
                  padding: "14px 14px",
                  borderRadius: "14px",
                  border: "1px solid #ddd6ca",
                  background: "#fcfbf8",
                  color: "#1f2937",
                  fontSize: "15px",
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />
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
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                style={{
                  display: "block",
                  width: "100%",
                  padding: "14px 14px",
                  borderRadius: "14px",
                  border: "1px solid #ddd6ca",
                  background: "#fcfbf8",
                  color: "#1f2937",
                  fontSize: "15px",
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                background: loading ? "#d1d5db" : "#f4cd19",
                color: "#111",
                padding: "15px 18px",
                borderRadius: "14px",
                border: "none",
                fontWeight: "800",
                fontSize: "16px",
                cursor: loading ? "not-allowed" : "pointer",
                boxShadow: "0 12px 24px rgba(244,205,25,0.22)",
                marginBottom: "18px",
              }}
            >
              {loading ? "Creating Account..." : "Register"}
            </button>
          </form>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "18px",
            }}
          >
            <div style={{ flex: 1, height: "1px", background: "#ece7df" }} />
            <span
              style={{
                color: "#6b7280",
                fontSize: "14px",
                fontWeight: "600",
              }}
            >
              OR
            </span>
            <div style={{ flex: 1, height: "1px", background: "#ece7df" }} />
          </div>

          <div
            style={{
              marginBottom: "20px",
              display: "flex",
              justifyContent: "center",
              opacity: googleLoading ? 0.7 : 1,
            }}
          >
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => alert("Google signup failed")}
            />
          </div>

          <div
            style={{
              textAlign: "center",
              color: "#6b7280",
              fontSize: "15px",
              lineHeight: 1.7,
            }}
          >
            Already have an account?{" "}
            <Link
              to="/login"
              style={{
                color: "#ef6a63",
                fontWeight: "700",
                textDecoration: "none",
              }}
            >
              Login
            </Link>
          </div>
        </div>
      </div>

      <style>
        {`
          @media (max-width: 900px) {
            .register-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </div>
  );
}