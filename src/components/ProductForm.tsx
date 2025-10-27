import axios from "axios";
import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Product } from "../types";

const ProductForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [product, setProduct] = useState({
    id: 0,
    title: "",
    description: "",
    price: "",
  });

  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:3000/products/${id}`).then((res) => {
        setProduct({
          ...res.data,
          price: String(res.data.price ?? ""),
        });
      });
    }
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const payload: Product = {
      id: product.id,
      title: product.title,
      description: product.description,
      price: Number(product.price) || 0, // ép lại về số khi gửi API
    };

    if (id) {
      axios.put(`http://localhost:3000/products/${id}`, payload).then(() => {
        alert("Cập nhật sản phẩm thành công!");
        navigate("/");
      });
    } else {
      axios.post("http://localhost:3000/products", payload).then(() => {
        alert("Thêm sản phẩm thành công!");
        navigate("/");
      });
    }
  };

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

      <h2 style={{ textAlign: "center" }}>
        {id ? "Cập nhật sản phẩm" : "Thêm sản phẩm mới"}
      </h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 15,
          marginTop: 20,
        }}
      >
        <label>
          <strong>Tiêu đề:</strong>
          <input
            type="text"
            name="title"
            value={product.title}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: 6,
              border: "1px solid #ccc",
            }}
          />
        </label>

        <label>
          <strong>Mô tả:</strong>
          <textarea
            name="description"
            value={product.description}
            onChange={handleChange}
            rows={4}
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: 6,
              border: "1px solid #ccc",
            }}
          />
        </label>

        <label>
          <strong>Giá:</strong>
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: 6,
              border: "1px solid #ccc",
            }}
          />
        </label>

        <button
          type="submit"
          style={{
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: 6,
            padding: "10px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          {id ? "Cập nhật" : "Thêm mới"}
        </button>
      </form>
    </div>
  );
};

export default ProductForm;
