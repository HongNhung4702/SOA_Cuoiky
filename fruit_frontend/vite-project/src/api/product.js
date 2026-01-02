// src/api/product.js
import { apiGet, apiPost, apiPut, apiDelete } from "./client";

// Lấy danh sách sản phẩm
export const fetchProducts = () => apiGet("/api/products/");

// Lấy chi tiết 1 sản phẩm
export const fetchProductById = (id) =>
  apiGet(`/api/products/${id}/`);

// Tạo sản phẩm mới (Admin)
export const createProduct = (data) =>
  apiPost("/api/products/create/", data);

// Cập nhật sản phẩm (Admin)
export const updateProduct = (id, data) =>
  apiPut(`/api/products/${id}/update/`, data);

// Xóa sản phẩm (Admin)
export const deleteProduct = (id) =>
  apiDelete(`/api/products/${id}/delete/`);

// Lấy tồn kho theo product_id
export const getInventoryByProduct = (productId) =>
  apiGet(`/api/inventory/${productId}/`);

// Đặt tồn kho cho 1 sản phẩm (tạo mới hoặc cập nhật)
export const setInventoryByProduct = (productId, quantity) =>
  apiPost("/api/inventory/", {
    product_id: productId,
    quantity,
  });