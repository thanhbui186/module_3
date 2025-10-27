import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Product } from "../types";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    axios.get(`http://localhost:3000/products/${id}`).then((res) => {
      setProduct(res.data);
    });
  }, [id]);

  if (!product) return <p>Đang tải...</p>;

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 20 }}>
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: 20,
          backgroundColor: "#ddd",
          border: "none",
          padding: "6px 12px",
          borderRadius: 6,
          cursor: "pointer",
        }}
      >
        ← Trở lại
      </button>

      <div
        style={{
          backgroundColor: "#fafafa",
          padding: 20,
          borderRadius: 12,
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ marginBottom: 10 }}>{product.title}</h2>
        <p>
          <strong>Mô tả:</strong> {product.description}
        </p>
        <p>
          <strong>Giá:</strong> {product.price.toLocaleString()} ₫
        </p>
      </div>
    </div>
  );
};

export default ProductDetail;
