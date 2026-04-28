import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts } from "../api/productApi";
import { fetchCategories } from "../api/categoryApi";
import { useCart } from "../hooks/useCart";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [spicyLevels, setSpicyLevels] = useState({});
  const [hoveredId, setHoveredId] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const loadData = async () => {
      try {
        const [productData, categoryData] = await Promise.all([
          fetchProducts(),
          fetchCategories(),
        ]);

        setProducts(productData);
        setCategories(categoryData);

        const initialSpicyLevels = {};
        productData.forEach((product) => {
          initialSpicyLevels[product.id] = "medium";
        });
        setSpicyLevels(initialSpicyLevels);
      } catch (error) {
        console.error("Failed to load products/categories:", error);
      }
    };

    loadData();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      const q = searchTerm.toLowerCase();
      const matchesSearch =
        product.name?.toLowerCase().includes(q) ||
        product.description?.toLowerCase().includes(q) ||
        product.category?.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchTerm]);

  const handleSpicyChange = (productId, value) => {
    setSpicyLevels((prev) => ({
      ...prev,
      [productId]: value,
    }));
  };

  const handleAddToCart = (product) => {
    const selectedSpicy = spicyLevels[product.id] || "medium";
    addToCart(product, selectedSpicy);
    alert(`Added to cart (${selectedSpicy})`);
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
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
        }}
      >
        {/* top header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          <h1
            style={{
              margin: "0 0 10px",
              fontSize: "clamp(34px, 6vw, 56px)",
              fontWeight: "800",
              color: "#1f2937",
              letterSpacing: "-0.03em",
            }}
          >
            Our <span style={{ color: "#ef6a63" }}>Menu</span>
          </h1>

          <p
            style={{
              margin: 0,
              color: "#6b7280",
              fontSize: "16px",
              lineHeight: 1.7,
            }}
          >
            Discover delicious dishes, choose your spicy level, and add your favorites to cart.
          </p>
        </div>

        {/* search + summary box */}
        <div
          className="menu-top-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.2fr auto",
            gap: "18px",
            alignItems: "center",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              background: "#ffffff",
              borderRadius: "18px",
              border: "1px solid #eee6dc",
              padding: "14px 16px",
              boxShadow: "0 10px 24px rgba(0,0,0,0.04)",
            }}
          >
            <input
              type="text"
              placeholder="Search menu items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: "100%",
                border: "none",
                outline: "none",
                fontSize: "16px",
                background: "transparent",
                color: "#1f2937",
              }}
            />
          </div>

          <div
            style={{
              background: "#ffffff",
              borderRadius: "18px",
              border: "1px solid #eee6dc",
              padding: "14px 18px",
              boxShadow: "0 10px 24px rgba(0,0,0,0.04)",
              color: "#6b7280",
              fontSize: "15px",
              whiteSpace: "nowrap",
            }}
          >
            Showing <strong style={{ color: "#1f2937" }}>{filteredProducts.length}</strong> item(s)
          </div>
        </div>

        {/* category chips */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            justifyContent: "center",
            marginBottom: "32px",
          }}
        >
          <button
            onClick={() => setSelectedCategory("All")}
            style={{
              padding: "11px 18px",
              borderRadius: "999px",
              border: "1px solid #ddd6ca",
              cursor: "pointer",
              background: selectedCategory === "All" ? "#1f2937" : "#fff",
              color: selectedCategory === "All" ? "#fff" : "#1f2937",
              fontWeight: "700",
              boxShadow:
                selectedCategory === "All"
                  ? "0 10px 18px rgba(31,41,55,0.15)"
                  : "none",
            }}
          >
            All
          </button>

          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.name)}
              style={{
                padding: "11px 18px",
                borderRadius: "999px",
                border: "1px solid #ddd6ca",
                cursor: "pointer",
                background: selectedCategory === category.name ? "#f4cd19" : "#fff",
                color: "#1f2937",
                fontWeight: "700",
                boxShadow:
                  selectedCategory === category.name
                    ? "0 10px 20px rgba(244,205,25,0.25)"
                    : "none",
              }}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* products grid */}
        <div
          className="menu-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="menu-card"
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                border: "1px solid #ece5da",
                borderRadius: "22px",
                padding: "16px",
                background: "#fff",
                boxShadow: "0 10px 28px rgba(0,0,0,0.06)",
                transition: "all 0.3s ease",
                transform:
                  hoveredId === product.id ? "translateY(-8px)" : "translateY(0)",
              }}
            >
              <Link
                to={`/products/${product.id}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    borderRadius: "16px",
                    marginBottom: "14px",
                  }}
                >
                  <img
                    src={
                      product.image
                        ? `${import.meta.env.VITE_API_BASE_URL}${product.image}`
                        : "https://via.placeholder.com/300"
                    }
                    alt={product.name}
                    width="100%"
                    style={{
                      height: "230px",
                      objectFit: "cover",
                      display: "block",
                      width: "100%",
                    }}
                  />

                  <div
                    style={{
                      position: "absolute",
                      top: "12px",
                      left: "12px",
                      background: "rgba(255,255,255,0.92)",
                      color: "#ef6a63",
                      padding: "7px 12px",
                      borderRadius: "999px",
                      fontSize: "13px",
                      fontWeight: "700",
                    }}
                  >
                    {product.category}
                  </div>
                </div>

                <h3
                  style={{
                    margin: "0 0 8px 0",
                    fontSize: "24px",
                    fontWeight: "800",
                    color: "#1f2937",
                    lineHeight: 1.2,
                  }}
                >
                  {product.name}
                </h3>
              </Link>

              <p
                style={{
                  margin: "0 0 12px 0",
                  color: "#6b7280",
                  lineHeight: 1.7,
                  fontSize: "15px",
                  minHeight: "52px",
                }}
              >
                {product.description}
              </p>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  marginBottom: "14px",
                  flexWrap: "wrap",
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontWeight: "800",
                    fontSize: "26px",
                    color: "#35b67a",
                  }}
                >
                  £ {product.price}
                </p>

                <div
                  style={{
                    background: "#fff7df",
                    color: "#8a6d00",
                    padding: "7px 12px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: "700",
                  }}
                >
                  Fresh & Hot
                </div>
              </div>

              <div style={{ marginBottom: "14px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "700",
                    color: "#374151",
                    fontSize: "14px",
                  }}
                >
                  Spicy Level
                </label>

                <select
                  value={spicyLevels[product.id] || "medium"}
                  onChange={(e) => handleSpicyChange(product.id, e.target.value)}
                  style={{
                    padding: "11px 12px",
                    width: "100%",
                    borderRadius: "12px",
                    border: "1px solid #ddd6ca",
                    outline: "none",
                    background: "#fcfbf8",
                    fontSize: "15px",
                    color: "#1f2937",
                  }}
                >
                  <option value="mild">Mild</option>
                  <option value="medium">Medium</option>
                  <option value="hot">Hot</option>
                </select>
              </div>

              <button
                type="button"
                onClick={() => handleAddToCart(product)}
                style={{
                  width: "100%",
                  background: hoveredId === product.id ? "#35b67a" : "#f4cd19",
                  color: hoveredId === product.id ? "#fff" : "#111",
                  border: "none",
                  borderRadius: "14px",
                  padding: "14px 16px",
                  fontWeight: "800",
                  fontSize: "15px",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  boxShadow:
                    hoveredId === product.id
                      ? "0 12px 22px rgba(53,182,122,0.22)"
                      : "0 12px 22px rgba(244,205,25,0.22)",
                }}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        {/* empty state */}
        {filteredProducts.length === 0 && (
          <div
            style={{
              marginTop: "20px",
              background: "#ffffff",
              border: "1px solid #ece5da",
              borderRadius: "20px",
              padding: "40px 20px",
              textAlign: "center",
              boxShadow: "0 10px 24px rgba(0,0,0,0.04)",
            }}
          >
            <h3
              style={{
                margin: "0 0 8px",
                fontSize: "26px",
                color: "#1f2937",
              }}
            >
              No items found
            </h3>
            <p
              style={{
                margin: 0,
                color: "#6b7280",
                fontSize: "15px",
              }}
            >
              Try another category or search keyword.
            </p>
          </div>
        )}
      </div>

      <style>
        {`
          @media (max-width: 768px) {
            .menu-top-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </div>
  );
}