// src/api/order.js
import { apiGet, apiPost } from "./client";

// Tạo đơn hàng
export const createOrder = (payload) =>
  apiPost("/api/orders/create/", payload);

// Lấy danh sách đơn theo employee
export const fetchOrdersByEmployee = (employeeId, filters = {}) => {
  const params = {
    employee_id: employeeId,
    page: filters.page ?? 1,
    page_size: filters.page_size ?? 20,
  };

  if (filters.status) params.status = filters.status;
  if (filters.date_from) params.date_from = filters.date_from;
  if (filters.date_to) params.date_to = filters.date_to;

  return apiGet("/api/orders/", { params });
};


// Thống kê doanh thu (FN-16)
export const fetchRevenueStats = (filters = {}) =>
  apiGet("/api/orders/stats/revenue/", {
    params: {
      date_from: filters.date_from || undefined,
      date_to: filters.date_to || undefined,
    },
  });

// THỐNG KÊ SẢN PHẨM BÁN CHẠY (FN-17)
export function fetchTopProductsStats(params = {}) {
  return apiGet("/api/orders/stats/top-products/", {
    params,
  });
}