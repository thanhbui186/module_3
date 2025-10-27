import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteProduct, getProducts } from "../api";
import type { Product } from "../types";

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);

  const loadData = async () => {
    const res = await getProducts();
    setProducts(res.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id: number) => {
    if (confirm("Xác nhận xóa sản phẩm này?")) {
      await deleteProduct(id);
      loadData();
    }
  };

  return (
    <div>
      <Link to="/create">➕ Thêm mới</Link>
      <table border={1} cellPadding={8} style={{ marginTop: 10, borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>STT</th>
            <th>Tên sản phẩm</th>
            <th>Mô tả</th>
            <th>Giá</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p, i) => (
            <tr key={p.id}>
              <td>{i + 1}</td>
              <td><Link to={`/products/${p.id}`}>{p.title}</Link></td>
              <td>{p.description}</td>
              <td>{p.price}</td>
              <td>
                <Link to={`/edit/${p.id}`}>Sửa</Link> |{" "}
                <button onClick={() => handleDelete(p.id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
