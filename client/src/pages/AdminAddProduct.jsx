import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { createProduct } from "../api/productApi";
import { fetchCategories } from "../api/categoryApi";

export default function AdminAddProduct() {
  const { token } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [categories, setCategories] = useState([]);
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        setCategories(data);
      } catch (error) {
        console.error("Failed to load categories:", error);
      }
    };

    loadCategories();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file || null);

    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    } else {
      setPreviewUrl("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const data = new FormData();
      data.append("name", formData.name);
      data.append("description", formData.description);
      data.append("price", formData.price);
      data.append("category", formData.category);

      if (imageFile) {
        data.append("image", imageFile);
      }

      await createProduct(data, token);

      alert("Menu item created successfully");

      setFormData({
        name: "",
        description: "",
        price: "",
        category: "",
      });
      setImageFile(null);
      setPreviewUrl("");

      e.target.reset();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to create menu item");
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
        className="add-product-grid"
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
            background: "linear-gradient(135deg, #8fc174 0%, #7ab55c 100%)",
            borderRadius: "26px",
            padding: "30px 24px",
            color: "#ffffff",
            boxShadow: "0 16px 36px rgba(0,0,0,0.08)",
            position: "relative",
            overflow: "hidden",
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

          <div style={{ position: "relative", zIndex: 2 }}>
            <div
              style={{
                width: "92px",
                height: "92px",
                borderRadius: "24px",
                background: "#ffffff",
                color: "#1f2937",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "38px",
                fontWeight: "800",
                marginBottom: "20px",
                boxShadow: "0 12px 24px rgba(0,0,0,0.12)",
              }}
            >
              🍽️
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
              Add Menu Item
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
              Create a new food item with details, price, category, and image.
              Keep your menu fresh and attractive for customers.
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
                  Available Categories
                </div>
                <div style={{ fontWeight: "700" }}>{categories.length}</div>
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
                  Selected Category
                </div>
                <div style={{ fontWeight: "700" }}>
                  {formData.category || "Not selected"}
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
              Product Information
            </h2>

            <p
              style={{
                margin: 0,
                color: "#6b7280",
                fontSize: "15px",
                lineHeight: 1.7,
              }}
            >
              Fill in the details below to create a new menu item.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div
              className="add-product-form-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "18px",
              }}
            >
              {/* Food Name */}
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
                  Food Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter food name"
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

              {/* Description */}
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
                  Description
                </label>

                <textarea
                  name="description"
                  placeholder="Write a short description"
                  value={formData.description}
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

              {/* Price */}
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
                  Price
                </label>

                <input
                  type="number"
                  name="price"
                  placeholder="Enter price"
                  value={formData.price}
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

              {/* Category */}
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
                  Category
                </label>

                <select
                  name="category"
                  value={formData.category}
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
                  <option value="">Select Category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.name}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Image Upload */}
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
                  Product Image
                </label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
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
                    marginBottom: "14px",
                  }}
                />

                {previewUrl && (
                  <div
                    style={{
                      width: "100%",
                      maxWidth: "260px",
                      borderRadius: "18px",
                      overflow: "hidden",
                      border: "1px solid #eee6dc",
                      boxShadow: "0 10px 24px rgba(0,0,0,0.05)",
                    }}
                  >
                    <img
                      src={previewUrl}
                      alt="Preview"
                      style={{
                        width: "100%",
                        height: "220px",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  </div>
                )}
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
                disabled={loading}
                style={{
                  background: loading ? "#d1d5db" : "#f4cd19",
                  color: "#111",
                  padding: "14px 26px",
                  borderRadius: "14px",
                  border: "none",
                  fontWeight: "800",
                  fontSize: "15px",
                  cursor: loading ? "not-allowed" : "pointer",
                  boxShadow: "0 12px 24px rgba(244,205,25,0.22)",
                }}
              >
                {loading ? "Creating..." : "Add Menu Item"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setFormData({
                    name: "",
                    description: "",
                    price: "",
                    category: "",
                  });
                  setImageFile(null);
                  setPreviewUrl("");
                }}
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
                Reset Form
              </button>
            </div>
          </form>
        </div>
      </div>

      <style>
        {`
          @media (max-width: 900px) {
            .add-product-grid {
              grid-template-columns: 1fr !important;
            }
          }

          @media (max-width: 640px) {
            .add-product-form-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </div>
  );
}