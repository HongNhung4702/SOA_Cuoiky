// src/pages/AdminInventoryPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  fetchProducts,
  getInventoryByProduct,
  setInventoryByProduct,
} from "../api/product";

const inventoryStyles = `
/* ===== CSS VARIABLES ===== */
:root {
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --success-gradient: linear-gradient(135deg, #4caf50 0%, #2e7d32 100%);
  --danger-gradient: linear-gradient(135deg, #e53935 0%, #c62828 100%);
  --warning-gradient: linear-gradient(135deg, #ff9800 0%, #f57c00 100%);
  --info-gradient: linear-gradient(135deg, #2196f3 0%, #1976d2 100%);
  
  --card-shadow: 0 8px 32px rgba(102, 126, 234, 0.12);
  --card-shadow-hover: 0 16px 48px rgba(102, 126, 234, 0.18);
  --transition-smooth: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1);
  
  --border-radius-lg: 20px;
  --border-radius-md: 16px;
  --border-radius-sm: 12px;
}

/* ===== BASE STYLES ===== */
.inventory-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #eef2f7 100%);
  padding: 0;
  position: relative;
  overflow-x: hidden;
}

/* ===== ANIMATED BACKGROUND ===== */
.animated-background {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 0;
  pointer-events: none;
}

.background-pattern {
  position: absolute;
  width: 100%;
  height: 100%;
  background: 
    radial-gradient(circle at 20% 80%, rgba(102, 126, 234, 0.03) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(118, 75, 162, 0.03) 0%, transparent 50%);
}

/* ===== HEADER SECTION ===== */
.inventory-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 60px 20px 120px;
  position: relative;
  overflow: hidden;
  margin-bottom: -60px;
}

.inventory-header::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.2) 0%, transparent 50%),
    radial-gradient(circle at 70% 80%, rgba(255, 255, 255, 0.15) 0%, transparent 50%);
}

.inventory-header__top {
  max-width: 1200px;
  margin: 0 auto 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  position: relative;
  z-index: 2;
}

.inventory-header-title {
  font-size: 42px;
  font-weight: 900;
  color: white;
  margin-bottom: 12px;
  text-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  letter-spacing: -0.5px;
}

.inventory-header-subtitle {
  font-size: 18px;
  color: rgba(255, 255, 255, 0.9);
  max-width: 600px;
  line-height: 1.6;
  font-weight: 400;
}

.btn-refresh {
  background: white;
  color: #667eea;
  border: none;
  padding: 18px 32px;
  border-radius: var(--border-radius-md);
  font-weight: 800;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  transition: var(--transition-smooth);
  font-size: 16px;
  position: relative;
  overflow: hidden;
  z-index: 1;
}

.btn-refresh::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.1), transparent);
  transition: left 0.6s ease;
}

.btn-refresh:hover::before {
  left: 100%;
}

.btn-refresh:hover {
  transform: translateY(-4px) scale(1.05);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.2);
  background: white;
}

.btn-refresh:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none !important;
}

/* ===== STATISTICS ===== */
.inventory-stats {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
  position: relative;
  z-index: 3;
}

.stat-card {
  background: white;
  border-radius: var(--border-radius-lg);
  padding: 32px;
  box-shadow: var(--card-shadow);
  transition: var(--transition-smooth);
  position: relative;
  overflow: hidden;
}

.stat-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 6px;
  background: var(--primary-gradient);
  border-radius: 6px 6px 0 0;
}

.stat-card:nth-child(2)::before { background: var(--success-gradient); }
.stat-card:nth-child(3)::before { background: var(--warning-gradient); }
.stat-card:nth-child(4)::before { background: var(--info-gradient); }

.stat-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--card-shadow-hover);
}

.stat-value {
  font-size: 36px;
  font-weight: 900;
  display: flex;
  align-items: center;
  gap: 12px;
  color: #1a202c;
  margin-bottom: 8px;
}

.stat-icon {
  font-size: 32px;
  transition: transform 0.3s ease;
}

.stat-card:hover .stat-icon {
  transform: scale(1.2) rotate(10deg);
}

.stat-label {
  font-size: 15px;
  color: #64748b;
  font-weight: 500;
  letter-spacing: 0.5px;
}

/* ===== FILTER BAR ===== */
.inventory-filter-bar {
  max-width: 1200px;
  margin: 60px auto 40px;
  padding: 0 20px;
}

.filter-container {
  background: white;
  border-radius: var(--border-radius-lg);
  padding: 24px 32px;
  box-shadow: var(--card-shadow);
  transition: var(--transition-smooth);
}

.filter-container:hover {
  box-shadow: var(--card-shadow-hover);
}

.filter-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
}

.search-container {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 16px;
  background: #f8fafc;
  padding: 16px 24px;
  border-radius: var(--border-radius-md);
  transition: var(--transition-smooth);
}

.search-container:focus-within {
  background: white;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.search-input {
  border: none;
  outline: none;
  width: 100%;
  font-size: 16px;
  background: transparent;
  color: #1a202c;
  font-weight: 500;
}

.search-input::placeholder {
  color: #94a3b8;
  font-weight: 400;
}

.search-icon {
  font-size: 20px;
  color: #667eea;
  opacity: 0.8;
}

.filter-stats {
  font-size: 15px;
  color: #64748b;
  font-weight: 600;
  padding: 10px 20px;
  background: #f1f5f9;
  border-radius: var(--border-radius-sm);
  white-space: nowrap;
}

/* ===== INVENTORY TABLE ===== */
.inventory-table-container {
  max-width: 1200px;
  margin: 0 auto 60px;
  padding: 0 20px;
}

.inventory-table-wrapper {
  background: white;
  border-radius: var(--border-radius-lg);
  box-shadow: var(--card-shadow);
  overflow: hidden;
  transition: var(--transition-smooth);
}

.inventory-table-wrapper:hover {
  box-shadow: var(--card-shadow-hover);
}

.inventory-table {
  width: 100%;
  border-collapse: collapse;
}

.inventory-table thead {
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.inventory-table th {
  padding: 20px 24px;
  text-align: left;
  color: white;
  font-weight: 700;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 1px;
  border: none;
  position: relative;
}

.inventory-table th::after {
  content: '';
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  height: 60%;
  width: 1px;
  background: rgba(255, 255, 255, 0.2);
}

.inventory-table th:last-child::after {
  display: none;
}

.inventory-table tbody tr {
  border-bottom: 1px solid #f1f5f9;
  transition: var(--transition-smooth);
  cursor: pointer;
}

.inventory-table tbody tr:hover {
  background: #f8fafc;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.inventory-table tbody tr:last-child {
  border-bottom: none;
}

.inventory-table td {
  padding: 20px 24px;
  font-size: 15px;
  color: #475569;
  vertical-align: middle;
}

.table-cell-id {
  font-weight: 700;
  color: #1a202c;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 14px;
}

.table-cell-product {
  font-weight: 600;
  color: #1a202c;
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.badge-sku {
  background: #f1f5f9;
  color: #475569;
  padding: 6px 12px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 600;
  font-family: 'Monaco', 'Menlo', monospace;
}

.table-cell-category {
  color: #667eea;
  font-weight: 600;
  font-size: 14px;
}

.table-cell-quantity {
  font-size: 18px;
  font-weight: 800;
  font-family: 'Inter', sans-serif;
}

.quantity-low {
  color: #e53935;
}

.quantity-medium {
  color: #ff9800;
}

.quantity-high {
  color: #4caf50;
}

.quantity-indicator {
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.quantity-indicator.low {
  background: rgba(229, 57, 53, 0.1);
  color: #e53935;
}

.quantity-indicator.medium {
  background: rgba(255, 152, 0, 0.1);
  color: #ff9800;
}

.quantity-indicator.high {
  background: rgba(76, 175, 80, 0.1);
  color: #4caf50;
}

.table-cell-date {
  color: #64748b;
  font-size: 14px;
}

.btn-edit-inventory {
  background: rgba(59, 130, 246, 0.1);
  color: #2563eb;
  border: none;
  padding: 10px 16px;
  border-radius: var(--border-radius-sm);
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: var(--transition-smooth);
  font-size: 14px;
}

.btn-edit-inventory:hover {
  background: #2563eb;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(37, 99, 235, 0.3);
}

/* ===== LOADING & ERROR STATES ===== */
.loading-spinner {
  max-width: 1200px;
  margin: 100px auto;
  padding: 60px;
  text-align: center;
  background: white;
  border-radius: var(--border-radius-lg);
  box-shadow: var(--card-shadow);
}

.spinner {
  width: 60px;
  height: 60px;
  border: 4px solid #f1f5f9;
  border-top-color: #667eea;
  border-radius: 50%;
  margin: 0 auto 24px;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.loading-spinner p {
  color: #64748b;
  font-size: 17px;
  margin-top: 16px;
  font-weight: 500;
}

.error-state {
  max-width: 1200px;
  margin: 100px auto;
  padding: 80px 40px;
  text-align: center;
  background: white;
  border-radius: var(--border-radius-lg);
  box-shadow: var(--card-shadow);
}

.error-state-icon {
  font-size: 56px;
  margin-bottom: 24px;
  opacity: 0.8;
}

.error-state-title {
  font-size: 24px;
  font-weight: 800;
  color: #dc2626;
  margin-bottom: 16px;
}

.error-state-description {
  color: #64748b;
  max-width: 400px;
  margin: 0 auto;
  line-height: 1.6;
  font-size: 16px;
}

.empty-state {
  max-width: 1200px;
  margin: 100px auto;
  padding: 100px 40px;
  text-align: center;
  background: white;
  border-radius: var(--border-radius-lg);
  box-shadow: var(--card-shadow);
}

.empty-state-icon {
  font-size: 72px;
  margin-bottom: 32px;
  opacity: 0.6;
}

.empty-state-title {
  font-size: 26px;
  font-weight: 800;
  color: #1a202c;
  margin-bottom: 16px;
}

.empty-state-description {
  color: #64748b;
  max-width: 450px;
  margin: 0 auto;
  line-height: 1.6;
  font-size: 17px;
}

/* ===== MODAL ===== */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.85);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  padding: 20px;
  animation: fadeIn 0.3s ease-out;
}

.modal-card {
  background: white;
  width: 500px;
  max-width: 100%;
  max-height: 90vh;
  border-radius: var(--border-radius-lg);
  box-shadow: 0 40px 80px rgba(0, 0, 0, 0.25);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  animation: slideUp 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(40px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.modal-header {
  padding: 28px 36px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  position: relative;
}

.modal-header::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.15) 0%, transparent 50%),
    radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
}

.modal-header h3 {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 22px;
  font-weight: 800;
  margin: 0;
  position: relative;
  z-index: 1;
}

.modal-close {
  position: absolute;
  top: 28px;
  right: 36px;
  background: rgba(255, 255, 255, 0.2);
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  color: white;
  font-size: 22px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition-smooth);
  z-index: 2;
}

.modal-close:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: rotate(90deg);
}

.modal-body {
  padding: 36px;
  overflow-y: auto;
  flex: 1;
}

/* ===== FORM STYLES ===== */
.form-group {
  margin-bottom: 28px;
}

.form-label {
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 10px;
  display: block;
  color: #1a202c;
}

.form-input {
  width: 100%;
  border-radius: var(--border-radius-sm);
  border: 2px solid #e2e8f0;
  padding: 16px 20px;
  font-size: 16px;
  transition: var(--transition-smooth);
  background: white;
  color: #1a202c;
}

.form-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
}

.form-input[readonly],
.form-input[disabled] {
  background: #f8fafc;
  color: #94a3b8;
  cursor: not-allowed;
  border-color: #e2e8f0;
}

.form-hint {
  font-size: 14px;
  color: #64748b;
  margin-top: 8px;
  line-height: 1.5;
}

.form-hint.warning {
  color: #dc2626;
  background: rgba(220, 38, 38, 0.1);
  padding: 12px;
  border-radius: var(--border-radius-sm);
  margin-top: 12px;
}

/* ===== MODAL FOOTER ===== */
.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 20px;
  padding: 28px 36px;
  border-top: 1px solid #f1f5f9;
  background: #f8fafc;
}

.btn {
  border-radius: var(--border-radius-md);
  padding: 16px 32px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  transition: var(--transition-smooth);
  font-size: 16px;
  min-width: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.3);
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 16px 32px rgba(102, 126, 234, 0.4);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-muted {
  background: #e2e8f0;
  color: #475569;
}

.btn-muted:hover:not(:disabled) {
  background: #cbd5e1;
  transform: translateY(-3px);
}

/* ===== RESPONSIVE ===== */
@media (max-width: 1024px) {
  .inventory-table {
    display: block;
    overflow-x: auto;
  }
  
  .inventory-table thead {
    display: none;
  }
  
  .inventory-table tbody tr {
    display: block;
    margin-bottom: 20px;
    border: 1px solid #e2e8f0;
    border-radius: var(--border-radius-md);
    padding: 0;
  }
  
  .inventory-table td {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    border-bottom: 1px solid #f1f5f9;
  }
  
  .inventory-table td:last-child {
    border-bottom: none;
  }
  
  .inventory-table td::before {
    content: attr(data-label);
    font-weight: 700;
    color: #1a202c;
    font-size: 14px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-right: 16px;
    flex: 0 0 120px;
  }
  
  .table-cell-id::before { content: "ID"; }
  .table-cell-product::before { content: "Tên sản phẩm"; }
  .table-cell-sku::before { content: "SKU"; }
  .table-cell-category::before { content: "Danh mục"; }
  .table-cell-quantity::before { content: "Tồn kho"; }
  td:nth-child(6)::before { content: "Trạng thái"; }
  td:nth-child(7)::before { content: "Nhập gần nhất"; }
  td:nth-child(8)::before { content: "Xuất gần nhất"; }
  .table-cell-actions::before { content: "Hành động"; }
}

@media (max-width: 768px) {
  .inventory-header__top {
    flex-direction: column;
    text-align: center;
  }
  
  .inventory-header-title {
    font-size: 36px;
  }
  
  .inventory-header-subtitle {
    font-size: 16px;
  }
  
  .inventory-stats {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .filter-content {
    flex-direction: column;
    align-items: stretch;
  }
}

@media (max-width: 480px) {
  .inventory-stats {
    grid-template-columns: 1fr;
  }
  
  .modal-card {
    margin: 10px;
  }
  
  .modal-body {
    padding: 24px;
  }
  
  .modal-header {
    padding: 24px;
  }
  
  .modal-footer {
    flex-direction: column;
    gap: 12px;
  }
  
  .btn {
    min-width: 100%;
  }
}


/* ===== REMOVE HEADER FRAME ===== */
.inventory-header {
  background: transparent !important;
  padding: 24px 20px 0 !important;
  margin-bottom: 0 !important;
}

.inventory-header::before {
  display: none !important;
}


/* ===== ADMIN FLAT HEADER ===== */
.product-header {
  background: transparent !important;
  padding: 32px 20px 24px !important;
  margin-bottom: 0 !important;
}

.product-header::before {
  display: none !important;
}

.product-header__top {
  max-width: 1200px;
  margin: 0 auto 24px;
  padding: 24px 28px;
  background: white;
  border-radius: 16px;
  border: 1px solid #e5e7eb;
  box-shadow: 0 6px 24px rgba(15, 23, 42, 0.06);
}

.product-header-title {
  font-size: 28px !important;
  color: #0f172a !important;
  text-shadow: none !important;
  margin-bottom: 6px;
}

.product-header-subtitle {
  font-size: 15px !important;
  color: #64748b !important;
}

.admin-add-btn {
  background: linear-gradient(135deg, #667eea, #764ba2) !important;
  color: white !important;
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
}

.admin-add-btn:hover {
  transform: translateY(-2px) scale(1.02);
}

/* ===== STATS NẰM DƯỚI HEADER ===== */
.product-stats {
  max-width: 1200px;
  margin: 24px auto 0;
  padding: 0 20px;
}

.product-stat-card {
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.06);
}

.product-stat-value {
  font-size: 28px;
}



/* ===== MODAL BACKDROP ===== */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

/* ===== MODAL CARD ===== */
.modal-card {
  width: 100%;
  max-width: 520px;
  max-height: 90vh;           /* 🔥 QUAN TRỌNG */
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 30px 80px rgba(0,0,0,0.25);
  display: flex;
  flex-direction: column;
  overflow: hidden;           /* 🔥 CHỐT HẠ */
}

/* ===== FORM WRAPPER ===== */
.modal-form {
  display: flex;
  flex-direction: column;
  height: 100%;
}

/* ===== HEADER ===== */
.modal-header {
  padding: 20px 24px;
  border-bottom: 1px solid #e5e7eb;
  flex-shrink: 0;
}

/* ===== BODY (KHU VỰC LƯỚT) ===== */
.modal-body {
  padding: 20px 24px;
  flex: 1;                    /* 🔥 PHẢI CÓ */
  overflow-y: auto;           /* 🔥 PHẢI CÓ */
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
}

/* ===== FOOTER DÍNH ĐÁY ===== */
.modal-footer {
  padding: 16px 24px;
  border-top: 1px solid #e5e7eb;
  background: #f8fafc;
  position: sticky;
  bottom: 0;
  flex-shrink: 0;
  z-index: 10;
}




`;

function AdminInventoryPage() {
  const [user] = useState(() => {
    const raw = localStorage.getItem("user");
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  });

  const navigate = useNavigate();

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const [editRow, setEditRow] = useState(null);
  const [editQuantity, setEditQuantity] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate("/login", { replace: true });
      return;
    }
    if (user.role !== "admin") {
      navigate("/user", { replace: true });
    }
  }, [user, navigate]);

  const loadData = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetchProducts();
      const payload = res.data?.data ?? res.data;
      const products = Array.isArray(payload) ? payload : payload.items ?? [];

      const enriched = await Promise.all(
        products.map(async (p) => {
          let inv = null;
          try {
            const invRes = await getInventoryByProduct(p.id);
            inv = invRes.data?.data ?? invRes.data;
          } catch {
            inv = null;
          }
          return {
            id: p.id,
            name: p.name,
            sku: p.sku,
            category: p.category || p.category_name || "",
            quantity: inv?.quantity ?? 0,
            last_import_at: inv?.last_import_at ?? null,
            last_export_at: inv?.last_export_at ?? null,
          };
        })
      );

      setRows(enriched);
    } catch (err) {
      setError(err.message || "Không tải được dữ liệu kho");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && user.role === "admin") {
      loadData();
    }
  }, [user]);

  // Filter inventory based on search
  const filteredRows = rows.filter(row =>
    row.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    row.sku?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    row.category?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Calculate statistics
  const stats = {
    totalProducts: rows.length,
    inStock: rows.filter(r => r.quantity > 0).length,
    lowStock: rows.filter(r => r.quantity > 0 && r.quantity <= 10).length,
    outOfStock: rows.filter(r => r.quantity === 0).length,
    totalQuantity: rows.reduce((sum, r) => sum + (r.quantity || 0), 0)
  };

  // Get quantity color class
  const getQuantityColorClass = (quantity) => {
    if (quantity === 0) return "quantity-low";
    if (quantity <= 10) return "quantity-medium";
    return "quantity-high";
  };

  // Get quantity indicator text
  const getQuantityIndicator = (quantity) => {
    if (quantity === 0) return "Hết hàng";
    if (quantity <= 10) return "Sắp hết hàng";
    return "Còn hàng";
  };

  // Get quantity indicator class
  const getQuantityIndicatorClass = (quantity) => {
    if (quantity === 0) return "low";
    if (quantity <= 10) return "medium";
    return "high";
  };

  const formatVNDateTime = (str) => {
    if (!str) return "-";
    const date = new Date(str);
    const now = new Date();
    const diffMs = now - date;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return date.toLocaleTimeString("vi-VN", {
        hour: '2-digit',
        minute: '2-digit'
      });
    } else if (diffDays < 7) {
      return `${diffDays} ngày trước`;
    } else {
      return date.toLocaleDateString("vi-VN", {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
    }
  };

  if (!user || user.role !== "admin") return null;

  const openEditModal = (row) => {
    setEditRow(row);
    setEditQuantity(row.quantity ?? 0);
  };

  const closeModal = () => {
    if (saving) return;
    setEditRow(null);
    setEditQuantity("");
  };

  const handleSaveInventory = async (e) => {
    e.preventDefault();
    if (!editRow) return;

    const q = Number(editQuantity);
    if (Number.isNaN(q) || q < 0) {
      alert("Số lượng tồn kho phải là số không âm.");
      return;
    }

    setSaving(true);
    try {
      await setInventoryByProduct(editRow.id, q);
      await loadData();
      closeModal();
    } catch (err) {
      alert(err.message || "Cập nhật tồn kho thất bại");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page-container inventory-page">
      <style>{inventoryStyles}</style>

      <div className="inventory-header">
        <div className="header-top">
        
          <button
            type="button"
            className="btn-refresh"
            onClick={loadData}
            disabled={loading}
          >
            <span>🔄</span> Làm mới dữ liệu
          </button>
        </div>

        <div className="inventory-stats">
          <div className="stat-card">
            <div className="stat-value">
              <span className="stat-icon">📦</span>
              {stats.totalProducts}
            </div>
            <div className="stat-label">Tổng sản phẩm</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">
              <span className="stat-icon">✅</span>
              {stats.inStock}
            </div>
            <div className="stat-label">Còn hàng</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">
              <span className="stat-icon">⚠️</span>
              {stats.lowStock}
            </div>
            <div className="stat-label">Sắp hết hàng</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">
              <span className="stat-icon">📊</span>
              {stats.totalQuantity}
            </div>
            <div className="stat-label">Tổng tồn kho</div>
          </div>
        </div>
      </div>

      <div className="inventory-filter-bar">
        <div className="filter-left">
          <div className="search-container">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="search-input"
              placeholder="Tìm kiếm sản phẩm theo tên, SKU hoặc danh mục..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="filter-stats">
            Hiển thị {filteredRows.length}/{rows.length} sản phẩm
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Đang tải dữ liệu tồn kho...</p>
        </div>
      ) : error ? (
        <div className="error-state">
          <div className="error-state-icon">⚠️</div>
          <h3 className="error-state-title">Lỗi khi tải dữ liệu</h3>
          <p className="error-state-description">{error}</p>
        </div>
      ) : filteredRows.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">
            {searchQuery ? "🔍" : "📦"}
          </div>
          <h3 className="empty-state-title">
            {searchQuery ? "Không tìm thấy sản phẩm" : "Chưa có sản phẩm nào"}
          </h3>
          <p className="empty-state-description">
            {searchQuery 
              ? `Không có sản phẩm nào phù hợp với "${searchQuery}"`
              : "Hãy thêm sản phẩm trước để quản lý tồn kho."}
          </p>
        </div>
      ) : (
        <div className="inventory-table-container">
          <div className="inventory-table-wrapper">
            <table className="inventory-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Tên sản phẩm</th>
                  <th>SKU</th>
                  <th>Danh mục</th>
                  <th>Tồn kho</th>
                  <th>Trạng thái</th>
                  <th>Nhập gần nhất</th>
                  <th>Xuất gần nhất</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {filteredRows.map((row) => {
                  const quantityColorClass = getQuantityColorClass(row.quantity);
                  const quantityIndicator = getQuantityIndicator(row.quantity);
                  const quantityIndicatorClass = getQuantityIndicatorClass(row.quantity);
                  
                  return (
                    <tr key={row.id} onClick={() => openEditModal(row)}>
                      <td className="table-cell-id">{row.id}</td>
                      <td className="table-cell-product">{row.name}</td>
                      <td className="table-cell-sku">
                        {row.sku ? (
                          <span className="badge-sku">{row.sku}</span>
                        ) : (
                          "-"
                        )}
                      </td>
                      <td className="table-cell-category">{row.category || "-"}</td>
                      <td className={`table-cell-quantity ${quantityColorClass}`}>
                        {row.quantity}
                      </td>
                      <td>
                        <span className={`quantity-indicator ${quantityIndicatorClass}`}>
                          {quantityIndicator}
                        </span>
                      </td>
                      <td className="table-cell-date">
                        {formatVNDateTime(row.last_import_at)}
                      </td>
                      <td className="table-cell-date">
                        {formatVNDateTime(row.last_export_at)}
                      </td>
                      <td className="table-cell-actions">
                        <button
                          type="button"
                          className="btn-edit-inventory"
                          onClick={(e) => {
                            e.stopPropagation();
                            openEditModal(row);
                          }}
                        >
                          ✏️ Chỉnh tồn kho
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal chỉnh sửa tồn kho */}
      {editRow && (
        <div className="modal-backdrop">
          <div className="modal-card">
            <div className="modal-header">
              <h3>
                <span className="modal-header-icon">📦</span>
                Chỉnh sửa tồn kho
              </h3>
              <button 
                className="modal-close" 
                onClick={closeModal}
                disabled={saving}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSaveInventory} className="modal-form">
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Sản phẩm</label>
                  <input
                    className="form-input"
                    value={`${editRow.name} (ID: ${editRow.id})`}
                    readOnly
                    disabled
                  />
                </div>

                {editRow.sku && (
                  <div className="form-group">
                    <label className="form-label">SKU</label>
                    <input
                      className="form-input"
                      value={editRow.sku}
                      readOnly
                      disabled
                    />
                  </div>
                )}

                <div className="form-group">
                  <label className="form-label">Tồn kho hiện tại</label>
                  <input
                    className="form-input"
                    value={editRow.quantity}
                    readOnly
                    disabled
                  />
                  <div className={`quantity-indicator ${getQuantityIndicatorClass(editRow.quantity)}`} style={{ marginTop: '12px' }}>
                    <span>{getQuantityIndicator(editRow.quantity)}</span>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Số lượng tồn kho mới</label>
                  <input
                    className="form-input"
                    type="number"
                    min="0"
                    step="1"
                    value={editQuantity}
                    onChange={(e) => setEditQuantity(e.target.value)}
                    placeholder="Nhập số lượng tồn kho mới"
                    required
                    autoFocus
                  />
                  <p className="form-hint">
                    Giá trị này được set tuyệt đối (không cộng dồn).  
                    Ví dụ: nhập 150 → tồn kho sẽ trở thành 150.
                  </p>
                  <p className="form-hint warning">
                    ⚠️ Thay đổi này sẽ ảnh hưởng trực tiếp đến việc bán hàng.
                    Hãy đảm bảo số lượng nhập vào là chính xác.
                  </p>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-muted"
                  onClick={closeModal}
                  disabled={saving}
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={saving}
                >
                  {saving ? "⏳ Đang lưu..." : "💾 Lưu thay đổi"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminInventoryPage;