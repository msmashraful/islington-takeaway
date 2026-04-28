import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts, deleteProduct } from "../api/productApi";
import { useAuth } from "../context/AuthContext";

export default function AdminMenuItems() {
  const { token } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const loadItems = async () => {
    try {
      const data = await fetchProducts();
      setItems(data);
    } catch (error) {
      console.error("Failed to load menu items:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this menu item?");
    if (!confirmed) return;

    try {
      setDeletingId(id);
      await deleteProduct(id, token);
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to delete menu item");
    } finally {
      setDeletingId(null);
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
          Loading menu items...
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
        {/* top header */}
        <div
          className="menu-manage-top"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "28px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div>
            <h1
              style={{
                margin: "0 0 8px",
                fontSize: "clamp(34px, 6vw, 56px)",
                fontWeight: "800",
                color: "#1f2937",
                letterSpacing: "-0.03em",
              }}
            >
              Manage <span style={{ color: "#ef6a63" }}>Menu Items</span>
            </h1>

            <p
              style={{
                margin: 0,
                color: "#6b7280",
                fontSize: "15px",
                lineHeight: 1.7,
              }}
            >
              Edit, delete, and manage all your food items from one place.
            </p>
          </div>

          <Link to="/admin/products/new" style={{ textDecoration: "none" }}>
            <button
              style={{
                background: "#f4cd19",
                color: "#111",
                border: "none",
                padding: "14px 22px",
                borderRadius: "14px",
                fontWeight: "800",
                fontSize: "15px",
                cursor: "pointer",
                boxShadow: "0 12px 24px rgba(244,205,25,0.22)",
              }}
            >
              + Add New Item
            </button>
          </Link>
        </div>

        {/* empty state */}
        {items.length === 0 ? (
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
              No menu items found
            </h2>

            <p
              style={{
                margin: "0 0 20px",
                fontSize: "16px",
                color: "#6b7280",
              }}
            >
              Start by adding your first food item.
            </p>

            <Link to="/admin/products/new" style={{ textDecoration: "none" }}>
              <button
                style={{
                  background: "#f4cd19",
                  color: "#111",
                  border: "none",
                  padding: "14px 22px",
                  borderRadius: "14px",
                  fontWeight: "800",
                  fontSize: "15px",
                  cursor: "pointer",
                  boxShadow: "0 12px 24px rgba(244,205,25,0.22)",
                }}
              >
                Add Menu Item
              </button>
            </Link>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            {items.map((item) => (
              <div
                key={item.id}
                className="menu-item-card"
                style={{
                  border: "1px solid #eee6dc",
                  borderRadius: "24px",
                  padding: "18px",
                  display: "grid",
                  gridTemplateColumns: "110px 1fr auto",
                  gap: "18px",
                  alignItems: "center",
                  background: "#fff",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.05)",
                }}
              >
                {/* image */}
                <div
                  style={{
                    width: "110px",
                    height: "110px",
                    borderRadius: "18px",
                    overflow: "hidden",
                    border: "1px solid #eee7de",
                    background: "#f8fafc",
                  }}
                >
                  <img
                    src={
                      item.image
                        ? `${import.meta.env.VITE_API_BASE_URL}${item.image}`
                        : "https://via.placeholder.com/120"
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

                {/* details */}
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      flexWrap: "wrap",
                      marginBottom: "8px",
                    }}
                  >
                    <h3
                      style={{
                        margin: 0,
                        fontSize: "26px",
                        fontWeight: "800",
                        color: "#1f2937",
                        lineHeight: 1.2,
                      }}
                    >
                      {item.name}
                    </h3>

                    <span
                      style={{
                        background: "#fff4e8",
                        color: "#ef6a63",
                        padding: "7px 12px",
                        borderRadius: "999px",
                        fontSize: "13px",
                        fontWeight: "700",
                      }}
                    >
                      {item.category}
                    </span>
                  </div>

                  <p
                    style={{
                      margin: "0 0 10px",
                      color: "#6b7280",
                      lineHeight: 1.7,
                      fontSize: "15px",
                    }}
                  >
                    {item.description}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      flexWrap: "wrap",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "28px",
                        fontWeight: "800",
                        color: "#35b67a",
                        lineHeight: 1.1,
                      }}
                    >
                      £ {item.price}
                    </span>

                    <span
                      style={{
                        background: "#eefbf4",
                        color: "#166534",
                        padding: "7px 12px",
                        borderRadius: "999px",
                        fontSize: "13px",
                        fontWeight: "700",
                      }}
                    >
                      Available
                    </span>
                  </div>
                </div>

                {/* actions */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    minWidth: "140px",
                  }}
                >
                  <Link
                    to={`/admin/products/edit/${item.id}`}
                    style={{ textDecoration: "none" }}
                  >
                    <button
                      style={{
                        width: "100%",
                        background: "#ffffff",
                        color: "#1f2937",
                        border: "1px solid #e7ddd2",
                        padding: "12px 18px",
                        borderRadius: "14px",
                        fontWeight: "700",
                        fontSize: "15px",
                        cursor: "pointer",
                      }}
                    >
                      Edit
                    </button>
                  </Link>

                  <button
                    onClick={() => handleDelete(item.id)}
                    disabled={deletingId === item.id}
                    style={{
                      width: "100%",
                      background: deletingId === item.id ? "#d1d5db" : "#ef4444",
                      color: "#fff",
                      border: "none",
                      padding: "12px 18px",
                      borderRadius: "14px",
                      fontWeight: "800",
                      fontSize: "15px",
                      cursor: deletingId === item.id ? "not-allowed" : "pointer",
                      boxShadow: "0 12px 22px rgba(239,68,68,0.16)",
                    }}
                  >
                    {deletingId === item.id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>
        {`
          @media (max-width: 768px) {
            .menu-item-card {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </div>
  );
}