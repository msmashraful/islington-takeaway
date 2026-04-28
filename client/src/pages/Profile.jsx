import { useEffect, useState } from "react";
import { getProfile, updateProfile } from "../api/authApi";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { token, updateUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    defaultAddress: "",
    preferredOrderType: "delivery",
  });

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getProfile(token);

        setFormData({
          name: data.user.name || "",
          email: data.user.email || "",
          phone: data.user.phone || "",
          defaultAddress: data.user.default_address || "",
          preferredOrderType: data.user.preferred_order_type || "delivery",
        });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [token]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const data = await updateProfile(
        {
          name: formData.name,
          phone: formData.phone,
          defaultAddress: formData.defaultAddress,
          preferredOrderType: formData.preferredOrderType,
        },
        token
      );

      updateUser(data.user);
      alert("Profile updated successfully");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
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
          Loading profile...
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
        className="profile-grid"
        style={{
          maxWidth: "1180px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "0.9fr 1.1fr",
          gap: "24px",
          alignItems: "start",
        }}
      >
        {/* LEFT PANEL */}
        <div
          style={{
            background: "linear-gradient(135deg, #8fc174 0%, #7db45f 100%)",
            borderRadius: "26px",
            padding: "30px 24px",
            color: "#ffffff",
            boxShadow: "0 16px 36px rgba(0,0,0,0.08)",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: "180px",
              height: "180px",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.10)",
              top: "-40px",
              right: "-40px",
            }}
          />

          <div
            style={{
              position: "absolute",
              width: "110px",
              height: "110px",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.08)",
              bottom: "20px",
              left: "-20px",
            }}
          />

          <div
            style={{
              position: "relative",
              zIndex: 2,
            }}
          >
            <div
              style={{
                width: "92px",
                height: "92px",
                borderRadius: "50%",
                background: "#ffffff",
                color: "#1f2937",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "34px",
                fontWeight: "800",
                marginBottom: "20px",
                boxShadow: "0 12px 24px rgba(0,0,0,0.12)",
              }}
            >
              {formData.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <h1
              style={{
                margin: "0 0 8px",
                fontSize: "clamp(30px, 5vw, 44px)",
                fontWeight: "800",
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                color: "#ffffff",
              }}
            >
              My Profile
            </h1>

            <p
              style={{
                margin: "0 0 22px",
                color: "rgba(255,255,255,0.92)",
                fontSize: "15px",
                lineHeight: 1.8,
                maxWidth: "420px",
              }}
            >
              Update your personal details, delivery address, and preferred order type
              to make your checkout faster and smoother.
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
                  Email Address
                </div>
                <div
                  style={{
                    fontWeight: "700",
                    wordBreak: "break-word",
                  }}
                >
                  {formData.email || "No email found"}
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
                  Preferred Order Type
                </div>
                <div
                  style={{
                    fontWeight: "700",
                    textTransform: "capitalize",
                  }}
                >
                  {formData.preferredOrderType}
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
            borderRadius: "26px",
            padding: "28px",
            boxShadow: "0 12px 30px rgba(0,0,0,0.05)",
          }}
        >
          <div style={{ marginBottom: "24px" }}>
            <h2
              style={{
                margin: "0 0 8px",
                fontSize: "30px",
                fontWeight: "800",
                color: "#1f2937",
                letterSpacing: "-0.02em",
              }}
            >
              Account Details
            </h2>

            <p
              style={{
                margin: 0,
                color: "#6b7280",
                fontSize: "15px",
                lineHeight: 1.7,
              }}
            >
              Keep your profile information up to date for a better ordering experience.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div
              className="profile-form-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "18px",
              }}
            >
              {/* Full Name */}
              <div style={{ gridColumn: "span 2" }}>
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
                  placeholder="Full Name"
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

              {/* Email */}
              <div style={{ gridColumn: "span 2" }}>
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
                  value={formData.email}
                  disabled
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "14px 14px",
                    borderRadius: "14px",
                    border: "1px solid #e5e7eb",
                    background: "#f3f4f6",
                    color: "#6b7280",
                    fontSize: "15px",
                    outline: "none",
                    boxSizing: "border-box",
                    cursor: "not-allowed",
                  }}
                />
              </div>

              {/* Phone */}
              <div style={{ gridColumn: "span 2" }}>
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
                  placeholder="Phone Number"
                  value={formData.phone}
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

              {/* Address */}
              <div style={{ gridColumn: "span 2" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "700",
                    color: "#374151",
                    fontSize: "14px",
                  }}
                >
                  Default Address
                </label>

                <textarea
                  name="defaultAddress"
                  placeholder="Default Address"
                  value={formData.defaultAddress}
                  onChange={handleChange}
                  rows="4"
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
                    resize: "vertical",
                  }}
                />
              </div>

              {/* Preferred Order Type */}
              <div style={{ gridColumn: "span 2" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "700",
                    color: "#374151",
                    fontSize: "14px",
                  }}
                >
                  Preferred Order Type
                </label>

                <select
                  name="preferredOrderType"
                  value={formData.preferredOrderType}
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
                >
                  <option value="delivery">Delivery</option>
                  <option value="pickup">Pickup</option>
                </select>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: "14px",
                flexWrap: "wrap",
                marginTop: "24px",
              }}
            >
              <button
                type="submit"
                disabled={saving}
                style={{
                  background: saving ? "#d1d5db" : "#f4cd19",
                  color: "#111",
                  padding: "14px 26px",
                  borderRadius: "14px",
                  border: "none",
                  fontWeight: "800",
                  fontSize: "15px",
                  cursor: saving ? "not-allowed" : "pointer",
                  boxShadow: "0 12px 24px rgba(244,205,25,0.22)",
                }}
              >
                {saving ? "Saving..." : "Update Profile"}
              </button>

              <button
                type="button"
                onClick={() =>
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  })
                }
                style={{
                  background: "#ffffff",
                  color: "#1f2937",
                  padding: "14px 22px",
                  borderRadius: "14px",
                  border: "1px solid #e7ddd2",
                  fontWeight: "700",
                  fontSize: "15px",
                  cursor: "pointer",
                }}
              >
                Back to Top
              </button>
            </div>
          </form>
        </div>
      </div>

      <style>
        {`
          @media (max-width: 900px) {
            .profile-grid {
              grid-template-columns: 1fr !important;
            }
          }

          @media (max-width: 640px) {
            .profile-form-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </div>
  );
}