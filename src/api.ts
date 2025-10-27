import axios from "axios";
import type { Product } from "./types";

export const API_URL = "http://localhost:3000/products";

export const getProducts = () => axios.get<Product[]>(API_URL);
export const getProductById = (id: number) => axios.get<Product>(`${API_URL}/${id}`);
export const createProduct = (data: Omit<Product, "id">) => axios.post(API_URL, data);
export const updateProduct = (id: number, data: Product) => axios.put(`${API_URL}/${id}`, data);
export const deleteProduct = (id: number) => axios.delete(`${API_URL}/${id}`);
