import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchSingleProduct } from "../api/productApi";
import { useCart } from "../hooks/useCart";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [spicyLevel, setSpicyLevel] = useState("medium");
  const { addToCart } = useCart();

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await fetchSingleProduct(id);
        setProduct(data);
      } catch (error) {
        console.error("Failed to load product:", error);
      }
    };

    loadProduct();
  }, [id]);

  if (!product) {
    return <div style={{ padding: "20px" }}>Loading...</div>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <div
        style={{
          display: "flex",
          gap: "30px",
          alignItems: "flex-start",
          flexWrap: "wrap"
        }}
      >
        <img
          src={
            product.image
              ? `${import.meta.env.VITE_API_BASE_URL}${product.image}`
              : "https://via.placeholder.com/350"
          }
          alt={product.name}
          style={{ width: "350px", borderRadius: "10px" }}
        />

        <div style={{ flex: 1, minWidth: "280px" }}>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <p><strong>Category:</strong> {product.category}</p>
          <h2>৳ {product.price}</h2>

          <div style={{ marginBottom: "16px" }}>
            <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>
              Spicy Level
            </label>
            <select
              value={spicyLevel}
              onChange={(e) => setSpicyLevel(e.target.value)}
              style={{ padding: "10px 12px", minWidth: "180px" }}
            >
              <option value="mild">Mild</option>
              <option value="medium">Medium</option>
              <option value="hot">Hot</option>
            </select>
          </div>

          <button onClick={() => addToCart(product, spicyLevel)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}