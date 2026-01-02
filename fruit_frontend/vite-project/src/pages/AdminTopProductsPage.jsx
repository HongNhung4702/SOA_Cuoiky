// src/pages/AdminTopProductsPage.jsx
import React, { useState, useEffect } from "react";
import { fetchTopProductsStats } from "../api/order";
import { fetchProducts } from "../api/product";

const topProductStyles = `
/* ===== VARIABLES & BASE ===== */
:root {
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  --success-gradient: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  --warning-gradient: linear-gradient(135deg, #f6d365 0%, #fda085 100%);
  --dark-bg: #0f172a;
  --card-bg: rgba(255, 255, 255, 0.95);
  --hover-bg: rgba(255, 255, 255, 0.1);
}

.top-products-page {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  min-height: 100vh;
  padding: 30px;
  color: #1e293b;
  position: relative;
  overflow-x: hidden;
}

.top-products-page::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: 
    radial-gradient(circle at 20% 80%, rgba(102, 126, 234, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(34, 197, 94, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 40% 40%, rgba(249, 115, 22, 0.05) 0%, transparent 50%);
  z-index: -1;
}

/* ===== LOADING ANIMATION ===== */
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(15, 23, 42, 0.95);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  backdrop-filter: blur(10px);
}

.loading-content {
  text-align: center;
  animation: float 3s ease-in-out infinite;
}

.loading-spinner {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: conic-gradient(from 0deg, #667eea, #764ba2, #f093fb, #667eea);
  position: relative;
  animation: spin 1s linear infinite;
  margin: 0 auto 20px;
}

.loading-spinner::before {
  content: '';
  position: absolute;
  inset: 8px;
  background: var(--dark-bg);
  border-radius: 50%;
}

.loading-text {
  margin-top: 15px;
  font-weight: 600;
  color: #e2e8f0;
  font-size: 18px;
  background: linear-gradient(90deg, #667eea, #22c55e);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

@keyframes spin {
  100% { transform: rotate(360deg); }
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

/* ===== HEADER ===== */
.top-products-header {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 24px;
  padding: 30px;
  margin-bottom: 30px;
  box-shadow: 
    0 20px 40px rgba(0, 0, 0, 0.1),
    0 0 0 1px rgba(255, 255, 255, 0.3);
  position: relative;
  overflow: hidden;
}

.top-products-header::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 300px;
  height: 300px;
  background: var(--primary-gradient);
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.1;
}

.header-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 10px;
}

.top-products-title {
  font-size: 32px;
  font-weight: 800;
  background: linear-gradient(135deg, #667eea 0%, #22c55e 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 8px;
  position: relative;
  display: inline-block;
}

.top-products-title::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 0;
  width: 60px;
  height: 4px;
  background: var(--primary-gradient);
  border-radius: 2px;
}

.top-products-subtitle {
  font-size: 16px;
  color: #64748b;
  line-height: 1.6;
  max-width: 600px;
}

/* ===== FILTERS ===== */
.top-products-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 30px;
  background: rgba(241, 245, 249, 0.5);
  padding: 25px;
  border-radius: 20px;
  backdrop-filter: blur(10px);
}

.filter-dates {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  flex: 1;
}

.filter-group {
  flex: 1;
  min-width: 200px;
}

.filter-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #475569;
}

.filter-label .icon {
  font-size: 16px;
}

.filter-input {
  width: 100%;
  padding: 14px 18px;
  border-radius: 14px;
  border: 2px solid transparent;
  background: rgba(255, 255, 255, 0.9);
  font-size: 14px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.filter-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
  transform: translateY(-2px);
}

.filter-quick-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

.btn-filter, .btn-apply {
  background: var(--success-gradient);
  color: white;
  box-shadow: 0 10px 20px rgba(34, 197, 94, 0.2);
  min-width: 90px;      /* đây là lý do nút khá to */
  justify-content: center;
  padding: 8px 16px;    /* padding cũng góp phần làm to */
  border-radius: 14px;
  font-weight: 600;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
  overflow: hidden;
}

.btn-filter {
  background: rgba(255, 255, 255, 0.9);
  color: #475569;
  border: 2px solid #e2e8f0;
}

.btn-filter:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  border-color: #667eea;
}

.btn-filter.active {
  background: var(--primary-gradient);
  color: white;
  border: none;
  box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
}

.btn-filter.active::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  animation: shine 2s infinite;
}

.btn-apply {
  background: var(--success-gradient);
  color: white;
  box-shadow: 0 10px 20px rgba(34, 197, 94, 0.2);
  min-width: 90px;
  justify-content: center;
}

.btn-apply:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 15px 30px rgba(34, 197, 94, 0.3);
}

.btn-apply:active {
  transform: translateY(-1px);
}

@keyframes shine {
  100% { left: 100%; }
}

/* ===== SUMMARY CARDS ===== */
.top-products-summary {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 25px;
  margin-bottom: 40px;
}

.summary-card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 25px;
  box-shadow: 
    0 10px 30px rgba(0, 0, 0, 0.08),
    0 0 0 1px rgba(255, 255, 255, 0.3);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.summary-card:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow: 
    0 20px 40px rgba(0, 0, 0, 0.15),
    0 0 0 1px rgba(255, 255, 255, 0.5);
}

.summary-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 5px;
  background: var(--primary-gradient);
}

.summary-card:nth-child(2)::before {
  background: var(--secondary-gradient);
}

.summary-card:nth-child(3)::before {
  background: var(--success-gradient);
}

.summary-card:nth-child(4)::before {
  background: var(--warning-gradient);
}

.summary-card-icon {
  font-size: 32px;
  margin-bottom: 15px;
  display: inline-block;
  padding: 12px;
  border-radius: 14px;
  background: rgba(102, 126, 234, 0.1);
}

.summary-card-title {
  font-size: 14px;
  font-weight: 600;
  color: #64748b;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.summary-card-value {
  font-size: 28px;
  font-weight: 800;
  margin: 10px 0;
  color: #0f172a;
  background: linear-gradient(135deg, #0f172a 0%, #334155 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.summary-card-subtitle {
  font-size: 12px;
  color: #94a3b8;
  display: flex;
  align-items: center;
  gap: 5px;
}

/* ===== LEADERBOARD ===== */
.leaderboard-container {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 24px;
  padding: 30px;
  margin-bottom: 40px;
  box-shadow: 
    0 20px 40px rgba(0, 0, 0, 0.1),
    0 0 0 1px rgba(255, 255, 255, 0.3);
  position: relative;
  overflow: hidden;
}

.leaderboard-container::before {
  content: '🏆';
  position: absolute;
  top: -50px;
  right: -50px;
  font-size: 200px;
  opacity: 0.05;
  transform: rotate(15deg);
}

.leaderboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.leaderboard-title {
  font-size: 24px;
  font-weight: 700;
  color: #0f172a;
  display: flex;
  align-items: center;
  gap: 10px;
}

.leaderboard-title-icon {
  font-size: 28px;
}

.leaderboard-subtitle {
  font-size: 14px;
  color: #64748b;
  margin-top: 5px;
}

.leaderboard-grid {
  display: grid;
  gap: 20px;
}

.top-three-products {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.top-product-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 25px;
  display: flex;
  align-items: center;
  gap: 20px;
  transition: all 0.3s ease;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.05);
  position: relative;
  overflow: hidden;
}

.top-product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.top-product-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 8px;
  height: 100%;
  background: var(--primary-gradient);
}

.top-product-card.rank-1 {
  border: 2px solid #facc15;
  background: linear-gradient(135deg, rgba(250, 204, 21, 0.05) 0%, rgba(255, 255, 255, 0.95) 100%);
}

.top-product-card.rank-2 {
  border: 2px solid #94a3b8;
  background: linear-gradient(135deg, rgba(148, 163, 184, 0.05) 0%, rgba(255, 255, 255, 0.95) 100%);
}

.top-product-card.rank-3 {
  border: 2px solid #f97316;
  background: linear-gradient(135deg, rgba(249, 115, 22, 0.05) 0%, rgba(255, 255, 255, 0.95) 100%);
}

.top-product-rank {
  font-size: 32px;
  font-weight: 800;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--primary-gradient);
  color: white;
  border-radius: 50%;
  flex-shrink: 0;
}

.top-product-card.rank-1 .top-product-rank {
  background: linear-gradient(135deg, #facc15 0%, #f97316 100%);
}

.top-product-card.rank-2 .top-product-rank {
  background: linear-gradient(135deg, #94a3b8 0%, #64748b 100%);
}

.top-product-card.rank-3 .top-product-rank {
  background: linear-gradient(135deg, #f97316 0%, #ef4444 100%);
}

.top-product-info {
  flex: 1;
}

.top-product-name {
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 5px;
}

.top-product-category {
  font-size: 13px;
  color: #64748b;
  padding: 4px 12px;
  background: rgba(100, 116, 139, 0.1);
  border-radius: 20px;
  display: inline-block;
}

.top-product-stats {
  display: flex;
  gap: 25px;
  margin-top: 15px;
}

.top-product-stat {
  text-align: center;
}

.top-product-stat-label {
  font-size: 12px;
  color: #64748b;
  margin-bottom: 4px;
}

.top-product-stat-value {
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
}

.top-product-stat-value.revenue {
  color: #22c55e;
}

.top-product-bar {
  height: 8px;
  background: rgba(226, 232, 240, 0.5);
  border-radius: 10px;
  overflow: hidden;
  margin-top: 15px;
}

.top-product-bar-fill {
  height: 100%;
  border-radius: 10px;
  transition: width 1s cubic-bezier(0.4, 0, 0.2, 1);
}

.top-product-card.rank-1 .top-product-bar-fill {
  background: linear-gradient(90deg, #facc15, #f97316);
}

.top-product-card.rank-2 .top-product-card-bar-fill {
  background: linear-gradient(90deg, #94a3b8, #64748b);
}

.top-product-card.rank-3 .top-product-bar-fill {
  background: linear-gradient(90deg, #f97316, #ef4444);
}

/* ===== TABLE ===== */
.products-table-container {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 24px;
  padding: 30px;
  box-shadow: 
    0 20px 40px rgba(0, 0, 0, 0.1),
    0 0 0 1px rgba(255, 255, 255, 0.3);
  position: relative;
  overflow: hidden;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.table-title {
  font-size: 24px;
  font-weight: 700;
  color: #0f172a;
  display: flex;
  align-items: center;
  gap: 10px;
}

.table-subtitle {
  font-size: 14px;
  color: #64748b;
  margin-top: 5px;
}

.table-wrapper {
  overflow-x: auto;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.5);
}

.products-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 14px;
}

.products-table th {
  background: rgba(241, 245, 249, 0.8);
  padding: 18px 20px;
  text-align: left;
  font-weight: 700;
  color: #475569;
  border-bottom: 2px solid #e2e8f0;
  position: sticky;
  top: 0;
  backdrop-filter: blur(10px);
}

.products-table td {
  padding: 20px;
  border-bottom: 1px solid rgba(226, 232, 240, 0.5);
  transition: background-color 0.3s ease;
}

.products-table tr:hover td {
  background: rgba(241, 245, 249, 0.5);
}

.products-table tr:last-child td {
  border-bottom: none;
}

.table-cell-rank {
  width: 80px;
}

.rank-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 12px;
  font-weight: 800;
  font-size: 14px;
  color: white;
  transition: all 0.3s ease;
}

.rank-badge:hover {
  transform: scale(1.1) rotate(5deg);
}

.rank-1 { 
  background: linear-gradient(135deg, #facc15 0%, #f97316 100%);
  box-shadow: 0 5px 15px rgba(250, 204, 21, 0.3);
}

.rank-2 { 
  background: linear-gradient(135deg, #94a3b8 0%, #64748b 100%);
  box-shadow: 0 5px 15px rgba(148, 163, 184, 0.3);
}

.rank-3 { 
  background: linear-gradient(135deg, #f97316 0%, #ef4444 100%);
  box-shadow: 0 5px 15px rgba(249, 115, 22, 0.3);
}

.rank-other { 
  background: linear-gradient(135deg, #cbd5e1 0%, #94a3b8 100%);
}

.table-cell-product strong {
  font-weight: 600;
  color: #0f172a;
}

.table-cell-category {
  color: #64748b;
  font-size: 13px;
}

.table-cell-quantity {
  font-weight: 700;
  color: #0f172a;
}

.table-cell-revenue {
  font-weight: 700;
  color: #22c55e;
}

.quantity-bar {
  width: 150px;
  height: 10px;
  background: rgba(226, 232, 240, 0.5);
  border-radius: 10px;
  overflow: hidden;
  position: relative;
}

.quantity-bar-fill {
  height: 100%;
  border-radius: 10px;
  background: var(--primary-gradient);
  transition: width 1s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.quantity-bar-fill::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  animation: shine 2s infinite;
}

/* ===== ERROR & EMPTY STATES ===== */
.error-state {
  background: linear-gradient(135deg, rgba(254, 226, 226, 0.9) 0%, rgba(255, 255, 255, 0.9) 100%);
  border: 2px solid #fecaca;
  border-radius: 20px;
  padding: 40px;
  text-align: center;
  backdrop-filter: blur(10px);
  margin: 30px 0;
}

.error-state-icon {
  font-size: 48px;
  margin-bottom: 20px;
}

.error-state-title {
  font-size: 24px;
  font-weight: 700;
  color: #dc2626;
  margin-bottom: 10px;
}

.error-state-description {
  color: #991b1b;
  font-size: 16px;
  line-height: 1.6;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 20px;
  backdrop-filter: blur(10px);
}

.empty-state-icon {
  font-size: 64px;
  margin-bottom: 20px;
  opacity: 0.5;
}

.empty-state-title {
  font-size: 24px;
  font-weight: 700;
  color: #64748b;
  margin-bottom: 10px;
}

.empty-state-description {
  color: #94a3b8;
  font-size: 16px;
  max-width: 400px;
  margin: 0 auto;
}

/* ===== RESPONSIVE DESIGN ===== */
@media (max-width: 1024px) {
  .top-products-page {
    padding: 20px;
  }
  
  .top-three-products {
    grid-template-columns: 1fr;
  }
  
  .top-products-summary {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .header-top {
    flex-direction: column;
    gap: 20px;
  }
  
  .filter-dates {
    flex-direction: column;
  }
  
  .top-products-summary {
    grid-template-columns: 1fr;
  }
  
  .top-product-stats {
    flex-direction: column;
    gap: 10px;
  }
  
  .products-table {
    font-size: 13px;
  }
}

@media (max-width: 480px) {
  .top-products-page {
    padding: 15px;
  }
  
  .top-products-header,
  .leaderboard-container,
  .products-table-container {
    padding: 20px;
  }
  
  .top-products-title {
    font-size: 24px;
  }
  
  .summary-card-value {
    font-size: 24px;
  }
}



`;

function formatCurrency(v) {
  const num = Number(v || 0);
  return num.toLocaleString("vi-VN") + " đ";
}

function formatCompactCurrency(v) {
  const num = Number(v || 0);
  if (num >= 1000000000) {
    return (num / 1000000000).toFixed(1) + ' tỷ';
  } else if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + ' triệu';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k';
  }
  return num.toString();
}

function formatCompactNumber(v) {
  const num = Number(v || 0);
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k';
  }
  return num.toString();
}

function AdminTopProductsPage() {
  const today = new Date();
  const toStr = today.toISOString().slice(0, 10);

  const last7 = new Date();
  last7.setDate(today.getDate() - 6);
  const last7Str = last7.toISOString().slice(0, 10);

  const last30 = new Date();
  last30.setDate(today.getDate() - 29);
  const last30Str = last30.toISOString().slice(0, 10);

  // Filter state
  const [dateFrom, setDateFrom] = useState(last7Str);
  const [dateTo, setDateTo] = useState(toStr);
  const [quickRange, setQuickRange] = useState("7d");
  const [limit, setLimit] = useState(10);

  // Data state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [items, setItems] = useState([]);
  const [productMap, setProductMap] = useState({});

  // Load products for mapping
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const res = await fetchProducts();
        const payload = res.data?.data ?? res.data;
        const products = Array.isArray(payload)
          ? payload
          : payload.items ?? [];
        const map = {};
        products.forEach((p) => {
          map[p.id] = {
            name: p.name,
            category: p.category || p.category_name || "",
          };
        });
        setProductMap(map);
      } catch (err) {
        console.error("Failed to load products for top stats", err);
      }
    };
    loadProducts();
  }, []);

  const loadStats = async (filters) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetchTopProductsStats(filters);
      const payload = res.data?.data ?? res.data;
      setItems(payload || []);
    } catch (err) {
      setError(err.message || "Không tải được thống kê sản phẩm bán chạy");
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    loadStats({
      date_from: dateFrom,
      date_to: dateTo,
      limit,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleApplyFilter = () => {
    loadStats({
      date_from: dateFrom || undefined,
      date_to: dateTo || undefined,
      limit: limit || undefined,
    });
  };

  const handleQuickRange = (type) => {
    const t = new Date();
    let from;
    if (type === "today") {
      const s = t.toISOString().slice(0, 10);
      setDateFrom(s);
      setDateTo(s);
    } else if (type === "7d") {
      const d = new Date();
      d.setDate(t.getDate() - 6);
      setDateFrom(d.toISOString().slice(0, 10));
      setDateTo(t.toISOString().slice(0, 10));
    } else if (type === "30d") {
      const d = new Date();
      d.setDate(t.getDate() - 29);
      setDateFrom(d.toISOString().slice(0, 10));
      setDateTo(t.toISOString().slice(0, 10));
    }
    setQuickRange(type);
  };

  const rangeLabel = (() => {
    if (!dateFrom && !dateTo) return "Toàn bộ dữ liệu";
    if (dateFrom && dateTo && dateFrom === dateTo) {
      const date = new Date(dateFrom);
      return date.toLocaleDateString("vi-VN", {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
    if (dateFrom && dateTo) {
      const start = new Date(dateFrom);
      const end = new Date(dateTo);
      return `${start.toLocaleDateString("vi-VN")} → ${end.toLocaleDateString("vi-VN")}`;
    }
    if (dateFrom && !dateTo) return `Từ ${dateFrom}`;
    if (!dateFrom && dateTo) return `Đến ${dateTo}`;
    return "";
  })();

  // Calculate metrics
  const totalRevenue = items.reduce((sum, it) => sum + Number(it.total_revenue || 0), 0);
  const totalQuantity = items.reduce((sum, it) => sum + Number(it.total_quantity || 0), 0);
  const averageRevenuePerProduct = items.length > 0 ? totalRevenue / items.length : 0;
  const maxQuantity = items.length > 0 
    ? Math.max(...items.map(item => item.total_quantity || 0))
    : 0;

  // Get top 3 products
  const topThreeProducts = items.slice(0, 3);

  return (
    <div className="page-container top-products-page">
      <style>{topProductStyles}</style>

      {loading && (
        <div className="loading-overlay">
          <div className="loading-spinner"></div>
          <div className="loading-text">Đang tải thống kê sản phẩm...</div>
        </div>
      )}

      <div className="top-products-header">
        <div className="header-top">
          <div>
            <h2 className="top-products-title">🏆 Top Sản Phẩm Bán Chạy</h2>
            <p className="top-products-subtitle">
              Phân tích và so sánh hiệu suất của các sản phẩm bán chạy nhất theo doanh thu và số lượng.
            </p>
          </div>
        </div>

        <div className="top-products-filters">
          <div className="filter-dates">
            <div className="filter-group">
              <label className="filter-label">
                <span className="icon">📅</span> Từ ngày
              </label>
              <input
                type="date"
                className="filter-input"
                value={dateFrom || ""}
                onChange={(e) => {
                  setDateFrom(e.target.value);
                  setQuickRange(null);
                }}
              />
            </div>
            <div className="filter-group">
              <label className="filter-label">
                <span className="icon">📅</span> Đến ngày
              </label>
              <input
                type="date"
                className="filter-input"
                value={dateTo || ""}
                onChange={(e) => {
                  setDateTo(e.target.value);
                  setQuickRange(null);
                }}
              />
            </div>
            <div className="filter-group filter-limit">
              <label className="filter-label">
                <span className="icon">📊</span> Số lượng hiển thị
              </label>
              <input
                type="number"
                min="1"
                max="50"
                className="filter-input filter-limit-input"
                value={limit}
                onChange={(e) => setLimit(Number(e.target.value) || 10)}
              />
            </div>
          </div>

          <div className="filter-quick-buttons">
            <button
              type="button"
              className={`btn-filter ${quickRange === "today" ? "active" : ""}`}
              onClick={() => handleQuickRange("today")}
            >
              📍 Hôm nay
            </button>
            <button
              type="button"
              className={`btn-filter ${quickRange === "7d" ? "active" : ""}`}
              onClick={() => handleQuickRange("7d")}
            >
              📈 7 ngày
            </button>
            <button
              type="button"
              className={`btn-filter ${quickRange === "30d" ? "active" : ""}`}
              onClick={() => handleQuickRange("30d")}
            >
              📊 30 ngày
            </button>
          </div>

          <button
            type="button"
            className="btn-apply"
            onClick={handleApplyFilter}
            disabled={loading}
          >
            🔄 Áp dụng
          </button>
        </div>
      </div>

      {error ? (
        <div className="error-state">
          <div className="error-state-icon">⚠️</div>
          <h3 className="error-state-title">Lỗi khi tải dữ liệu</h3>
          <p className="error-state-description">{error}</p>
        </div>
      ) : (
        <>
          {/* SUMMARY CARDS */}
          <div className="top-products-summary">
            <div className="summary-card">
              <div className="summary-card-icon">🏆</div>
              <div className="summary-card-title">Tổng sản phẩm trong bảng xếp hạng</div>
              <div className="summary-card-value">{items.length}</div>
              <div className="summary-card-subtitle">Hiển thị top {limit} sản phẩm</div>
            </div>

            <div className="summary-card">
              <div className="summary-card-icon">💰</div>
              <div className="summary-card-title">Tổng doanh thu từ top sản phẩm</div>
              <div className="summary-card-value">{formatCompactCurrency(totalRevenue)}</div>
              <div className="summary-card-subtitle">{rangeLabel}</div>
            </div>

            <div className="summary-card">
              <div className="summary-card-icon">📦</div>
              <div className="summary-card-title">Tổng số lượng đã bán</div>
              <div className="summary-card-value">{formatCompactNumber(totalQuantity)}</div>
              <div className="summary-card-subtitle">Chỉ tính đơn đã thanh toán</div>
            </div>

            <div className="summary-card">
              <div className="summary-card-icon">📊</div>
              <div className="summary-card-title">Doanh thu trung bình/sản phẩm</div>
              <div className="summary-card-value">{formatCompactCurrency(averageRevenuePerProduct)}</div>
              <div className="summary-card-subtitle">Tính trên {items.length} sản phẩm</div>
            </div>
          </div>

          {/* LEADERBOARD - TOP 3 PRODUCTS */}
          <div className="leaderboard-container">
            <div className="leaderboard-header">
              <div>
                <h3 className="leaderboard-title">
                  <span className="leaderboard-title-icon">🏅</span>
                  Top 3 Sản Phẩm Dẫn Đầu
                </h3>
                <p className="leaderboard-subtitle">
                  Những sản phẩm bán chạy nhất với số lượng và doanh thu cao nhất
                </p>
              </div>
            </div>

            {topThreeProducts.length === 0 ? (
              <div className="empty-state" style={{ padding: '40px 20px' }}>
                <div className="empty-state-icon">📊</div>
                <h3 className="empty-state-title">Chưa có dữ liệu</h3>
                <p className="empty-state-description">
                  Không có dữ liệu sản phẩm trong khoảng thời gian đã chọn.
                </p>
              </div>
            ) : (
              <div className="leaderboard-grid">
                <div className="top-three-products">
                  {topThreeProducts.map((item, index) => {
                    const productId = item.product_id;
                    const info = productMap[productId] || {};
                    const qty = Number(item.total_quantity || 0);
                    const revenue = Number(item.total_revenue || 0);
                    const percent = maxQuantity > 0 ? (qty / maxQuantity) * 100 : 0;
                    const rankClass = `rank-${index + 1}`;

                    return (
                      <div key={productId} className={`top-product-card ${rankClass}`}>
                        <div className={`top-product-rank ${rankClass}`}>
                          {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                        </div>
                        <div className="top-product-info">
                          <h4 className="top-product-name">
                            {info.name || `Sản phẩm #${productId}`}
                          </h4>
                          <span className="top-product-category">
                            {info.category || "Không phân loại"}
                          </span>
                        </div>
                        <div className="top-product-stats">
                          <div className="top-product-stat">
                            <div className="top-product-stat-label">Số lượng</div>
                            <div className="top-product-stat-value">{formatCompactNumber(qty)}</div>
                          </div>
                          <div className="top-product-stat">
                            <div className="top-product-stat-label">Doanh thu</div>
                            <div className="top-product-stat-value revenue">{formatCompactCurrency(revenue)}</div>
                          </div>
                        </div>
                        <div className="top-product-bar">
                          <div 
                            className={`top-product-bar-fill ${rankClass}`}
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* DETAILED TABLE */}
          <div className="products-table-container">
            <div className="table-header">
              <div>
                <h3 className="table-title">
                  <span className="leaderboard-title-icon">📋</span>
                  Bảng Xếp Hạng Chi Tiết
                </h3>
                <p className="table-subtitle">
                  Sắp xếp theo tổng số lượng bán (giảm dần). Chỉ tính đơn đã thanh toán.
                </p>
              </div>
            </div>

            {items.length === 0 ? (
              <div className="empty-state" style={{ padding: '40px 20px' }}>
                <div className="empty-state-icon">📋</div>
                <h3 className="empty-state-title">Không có dữ liệu</h3>
                <p className="empty-state-description">
                  Không có dữ liệu sản phẩm trong khoảng thời gian đã chọn.
                </p>
              </div>
            ) : (
              <div className="table-wrapper">
                <table className="products-table">
                  <thead>
                    <tr>
                      <th className="table-cell-rank">#</th>
                      <th>Mã SP</th>
                      <th>Tên sản phẩm</th>
                      <th>Danh mục</th>
                      <th>Tổng SL bán</th>
                      <th>Tổng doanh thu</th>
                      <th>Tỷ lệ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item, idx) => {
                      const productId = item.product_id;
                      const info = productMap[productId] || {};
                      const qty = Number(item.total_quantity || 0);
                      const revenue = Number(item.total_revenue || 0);
                      const percent = maxQuantity > 0 ? (qty / maxQuantity) * 100 : 0;
                      const rankClass = idx < 3 ? `rank-${idx + 1}` : 'rank-other';

                      return (
                        <tr key={productId}>
                          <td className="table-cell-rank">
                            <div className={`rank-badge ${rankClass}`}>
                              {idx + 1}
                            </div>
                          </td>
                          <td>{productId}</td>
                          <td className="table-cell-product">
                            <strong>{info.name || "—"}</strong>
                            <br />
                            {info.name ? null : (
                              <small style={{ color: '#94a3b8', fontSize: '12px' }}>
                                Chưa có thông tin sản phẩm
                              </small>
                            )}
                          </td>
                          <td className="table-cell-category">
                            {info.category || "—"}
                          </td>
                          <td className="table-cell-quantity">
                            {formatCompactNumber(qty)}
                          </td>
                          <td className="table-cell-revenue">
                            {formatCompactCurrency(revenue)}
                          </td>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: '200px' }}>
                              <div className="quantity-bar">
                                <div 
                                  className="quantity-bar-fill"
                                  style={{ width: `${percent}%` }}
                                />
                              </div>
                              <span style={{ 
                                fontSize: '13px', 
                                fontWeight: '600', 
                                color: '#94a3b8',
                                minWidth: '40px'
                              }}>
                                {percent.toFixed(1)}%
                              </span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default AdminTopProductsPage;