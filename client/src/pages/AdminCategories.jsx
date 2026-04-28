import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  fetchCategories,
  createCategory,
  deleteCategory,
} from "../api/categoryApi";

export default function AdminCategories() {
  const { token } = useAuth();
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [search, setSearch] = useState("");

  const loadCategories = async () => {
    try {
      const data = await fetchCategories();
      setCategories(data);
    } catch (error) {
      console.error("Failed to load categories:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();

    if (!name.trim()) return;

    try {
      setAdding(true);
      await createCategory(name, token);
      setName("");
      loadCategories();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to create category");
    } finally {
      setAdding(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this category?");
    if (!confirmed) return;

    try {
      setDeletingId(id);
      await deleteCategory(id, token);
      setCategories((prev) => prev.filter((cat) => cat.id !== id));
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to delete category");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredCategories = useMemo(() => {
    return categories.filter((category) =>
      category.name?.toLowerCase().includes(search.toLowerCase())
    );
  }, [categories, search]);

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
          Loading categories...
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
        className="admin-category-grid"
        style={{
          maxWidth: "1180px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "0.95fr 1.05fr",
          gap: "24px",
          alignItems: "start",
        }}
      >
        {/* LEFT PANEL */}
        <div
          style={{
            background: "linear-gradient(135deg, #35b67a 0%, #269764 100%)",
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
              🏷️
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
              Manage Categories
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
              Add and organize food categories so your menu stays clean,
              structured, and easy for customers to browse.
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
                  Total Categories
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
                  Matching Results
                </div>
                <div style={{ fontWeight: "700" }}>{filteredCategories.length}</div>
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
              Category Control
            </h2>

            <p
              style={{
                margin: 0,
                color: "#6b7280",
                fontSize: "15px",
                lineHeight: 1.7,
              }}
            >
              Create new categories, search existing ones, and remove unused items.
            </p>
          </div>

          {/* Add form */}
          <form onSubmit={handleAdd} style={{ marginBottom: "18px" }}>
            <div
              className="admin-category-form"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr auto",
                gap: "12px",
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
                  Category Name
                </label>

                <input
                  type="text"
                  placeholder="Category name (e.g. Burger)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "14px 14px",
                    borderRadius: "14px",
                    border: "1px solid #ddd6ca",
                    background: "#fcfbf8",
                    boxSizing: "border-box",
                    fontSize: "15px",
                    outline: "none",
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={adding}
                style={{
                  minHeight: "50px",
                  background: adding ? "#d1d5db" : "#f4cd19",
                  color: "#111",
                  border: "none",
                  padding: "0 22px",
                  borderRadius: "14px",
                  fontWeight: "800",
                  fontSize: "15px",
                  cursor: adding ? "not-allowed" : "pointer",
                  boxShadow: "0 12px 24px rgba(244,205,25,0.22)",
                }}
              >
                {adding ? "Adding..." : "Add Category"}
              </button>
            </div>
          </form>

          {/* Search */}
          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "700",
                color: "#374151",
                fontSize: "14px",
              }}
            >
              Search Category
            </label>

            <input
              type="text"
              placeholder="Search by category name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: "100%",
                padding: "14px 14px",
                borderRadius: "14px",
                border: "1px solid #ddd6ca",
                background: "#fcfbf8",
                boxSizing: "border-box",
                fontSize: "15px",
                outline: "none",
              }}
            />
          </div>

          {/* list */}
          {filteredCategories.length === 0 ? (
            <div
              style={{
                padding: "36px 20px",
                border: "1px solid #eee6dc",
                borderRadius: "20px",
                background: "#fcfcfb",
                textAlign: "center",
              }}
            >
              <h3
                style={{
                  margin: "0 0 8px",
                  fontSize: "24px",
                  fontWeight: "800",
                  color: "#1f2937",
                }}
              >
                No categories found
              </h3>
              <p
                style={{
                  margin: 0,
                  color: "#6b7280",
                  fontSize: "15px",
                }}
              >
                Add a new category or change your search keyword.
              </p>
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              {filteredCategories.map((category) => (
                <div
                  key={category.id}
                  className="admin-category-item"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "14px",
                    padding: "16px 18px",
                    border: "1px solid #eee6dc",
                    borderRadius: "18px",
                    background: "#fcfcfb",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      minWidth: 0,
                    }}
                  >
                    <div
                      style={{
                        width: "48px",
                        height: "48px",
                        borderRadius: "14px",
                        background: "#eefbf4",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "22px",
                      }}
                    >
                      🍔
                    </div>

                    <div style={{ minWidth: 0 }}>
                      <strong
                        style={{
                          display: "block",
                          fontSize: "18px",
                          color: "#1f2937",
                        }}
                      >
                        {category.name}
                      </strong>
                      <span
                        style={{
                          color: "#6b7280",
                          fontSize: "13px",
                        }}
                      >
                        Category ID: {category.id}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDelete(category.id)}
                    disabled={deletingId === category.id}
                    style={{
                      background: deletingId === category.id ? "#d1d5db" : "#ef4444",
                      color: "#fff",
                      border: "none",
                      padding: "12px 18px",
                      borderRadius: "14px",
                      fontWeight: "800",
                      fontSize: "14px",
                      cursor: deletingId === category.id ? "not-allowed" : "pointer",
                      boxShadow: "0 12px 22px rgba(239,68,68,0.16)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {deletingId === category.id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style>
        {`
          @media (max-width: 900px) {
            .admin-category-grid {
              grid-template-columns: 1fr !important;
            }
          }

          @media (max-width: 640px) {
            .admin-category-form {
              grid-template-columns: 1fr !important;
            }

            .admin-category-item {
              flex-direction: column;
              align-items: flex-start !important;
            }
          }
        `}
      </style>
    </div>
  );
}