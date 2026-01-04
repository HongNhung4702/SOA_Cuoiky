// src/api/user.js
import { apiGet } from "./client";

// Lấy danh sách tất cả users
export const fetchUsers = () => apiGet("/api/users/list/");

// Lấy thông tin user theo ID
export const fetchUserById = (userId) => apiGet(`/api/users/${userId}/`);

