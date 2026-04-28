import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchSingleProduct, updateProduct } from "../api/productApi";
import { fetchCategories } from "../api/categoryApi";
import { useAuth } from "../context/AuthContext";

export default function AdminEditProduct() {
  const { id } = useParams();
  const { token } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [currentImage, setCurrentImage] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [itemData, categoryData] = await Promise.all([
          fetchSingleProduct(id),
          fetchCategories(),
        ]);

        setFormData({
          name: itemData.name || "",
          description: itemData.description || "",
          price: itemData.price || "",
          category: itemData.category || "",
        });

        setCurrentImage(itemData.image || "");
        setCategories(categoryData);
      } catch (error) {
        console.error("Failed to load item/category:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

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
      setSaving(true);

      const data = new FormData();
      data.append("name", formData.name);
      data.append("description", formData.description);
      data.append("price", formData.price);
      data.append("category", formData.category);

      if (imageFile) {
        data.append("image", imageFile);
      }

      await updateProduct(id, data, token);

      alert("Menu item updated successfully");
      navigate("/admin/menu-items");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to update menu item");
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
          Loading menu item...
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
        className="edit-product-grid"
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
            background: "linear-gradient(135deg, #ef6a63 0%, #de5b55 100%)",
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
              ✏️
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
              Edit Menu Item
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
              Update food details, category, price, description, and product
              image to keep your menu fresh and accurate.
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
                  Product Name
                </div>
                <div style={{ fontWeight: "700" }}>
                  {formData.name || "No name"}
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
                  Current Category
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
              Update Product Information
            </h2>

            <p
              style={{
                margin: 0,
                color: "#6b7280",
                fontSize: "15px",
                lineHeight: 1.7,
              }}
            >
              Modify the information below and save your changes.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div
              className="edit-product-form-grid"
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

              {/* Images */}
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

                <div
                  className="image-preview-grid"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: "16px",
                    marginBottom: "14px",
                  }}
                >
                  {currentImage && (
                    <div>
                      <div
                        style={{
                          marginBottom: "8px",
                          fontSize: "13px",
                          fontWeight: "700",
                          color: "#6b7280",
                        }}
                      >
                        Current Image
                      </div>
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
                          src={`${import.meta.env.VITE_API_BASE_URL}${currentImage}`}
                          alt="Current"
                          style={{
                            width: "100%",
                            height: "220px",
                            objectFit: "cover",
                            display: "block",
                          }}
                        />
                      </div>
                    </div>
                  )}

                  {previewUrl && (
                    <div>
                      <div
                        style={{
                          marginBottom: "8px",
                          fontSize: "13px",
                          fontWeight: "700",
                          color: "#6b7280",
                        }}
                      >
                        New Preview
                      </div>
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
                    </div>
                  )}
                </div>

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
                  }}
                />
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
                {saving ? "Updating..." : "Update Menu Item"}
              </button>

              <button
                type="button"
                onClick={() => navigate("/admin/menu-items")}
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
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>

      <style>
        {`
          @media (max-width: 900px) {
            .edit-product-grid {
              grid-template-columns: 1fr !important;
            }
          }

          @media (max-width: 640px) {
            .edit-product-form-grid {
              grid-template-columns: 1fr !important;
            }

            .image-preview-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </div>
  );
}