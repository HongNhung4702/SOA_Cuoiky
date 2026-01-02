// src/api/auth.js
import { apiPost } from "./client";

// Đăng ký
export async function registerUser(payload) {
  // payload: { username, password, email?, first_name?, last_name?, role? }
  return apiPost("/api/users/register/", payload);
}

// Đăng nhập
export async function loginUser(username, password) {
  const data = await apiPost("/api/users/login/", { username, password });

  // Lưu token + thông tin user vào localStorage
  if (data?.data?.token) {
    localStorage.setItem("token", data.data.token);
  }
  if (data?.data?.user) {
    localStorage.setItem("user", JSON.stringify(data.data.user));
  }

  return data;
}
