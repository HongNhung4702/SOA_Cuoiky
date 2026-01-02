// src/pages/AdminProductListPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const CATEGORY_OPTIONS = [
  "Táo",
  "Cam",
  "Nho",
  "Mận",
  "Chuối",
  "Xoài",
  "Bưởi",
  "Dưa hấu",
  "Lê",
  "Kiwi",
];

const ORIGIN_OPTIONS = [
  "Việt Nam",
  "Mỹ",
  "Úc",
  "New Zealand",
  "Thái Lan",
  "Trung Quốc",
  "Hàn Quốc",
  "Nhật Bản",
];

const UNIT_OPTIONS = [
  "kg",
  "g",
  "quả",
  "trái",
  "bó",
  "túi",
  "hộp",
  "thùng",
  "chai",
  "lốc",
];

import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getInventoryByProduct,
  setInventoryByProduct,
} from "../api/product";

const productStyles = `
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
.product-page {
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
.product-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 60px 20px 120px;
  position: relative;
  overflow: hidden;
  margin-bottom: -60px;
}

.product-header::before {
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

.product-header__top {
  max-width: 1200px;
  margin: 0 auto 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  position: relative;
  z-index: 2;
}

.product-header-title {
  font-size: 42px;
  font-weight: 900;
  color: white;
  margin-bottom: 12px;
  text-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  letter-spacing: -0.5px;
}

.product-header-subtitle {
  font-size: 18px;
  color: rgba(255, 255, 255, 0.9);
  max-width: 600px;
  line-height: 1.6;
  font-weight: 400;
}

.admin-add-btn {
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

.admin-add-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.1), transparent);
  transition: left 0.6s ease;
}

.admin-add-btn:hover::before {
  left: 100%;
}

.admin-add-btn:hover {
  transform: translateY(-4px) scale(1.05);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.2);
  background: white;
}

/* ===== STATISTICS ===== */
.product-stats {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
  position: relative;
  z-index: 3;
}

.product-stat-card {
  background: white;
  border-radius: var(--border-radius-lg);
  padding: 32px;
  box-shadow: var(--card-shadow);
  transition: var(--transition-smooth);
  position: relative;
  overflow: hidden;
}

.product-stat-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 6px;
  background: var(--primary-gradient);
  border-radius: 6px 6px 0 0;
}

.product-stat-card:nth-child(2)::before { background: var(--success-gradient); }
.product-stat-card:nth-child(3)::before { background: var(--info-gradient); }
.product-stat-card:nth-child(4)::before { background: var(--warning-gradient); }

.product-stat-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--card-shadow-hover);
}

.product-stat-value {
  font-size: 36px;
  font-weight: 900;
  display: flex;
  align-items: center;
  gap: 12px;
  color: #1a202c;
  margin-bottom: 8px;
}

.product-stat-icon {
  font-size: 32px;
  transition: transform 0.3s ease;
}

.product-stat-card:hover .product-stat-icon {
  transform: scale(1.2) rotate(10deg);
}

.product-stat-label {
  font-size: 15px;
  color: #64748b;
  font-weight: 500;
  letter-spacing: 0.5px;
}

/* ===== FILTER BAR ===== */
.product-filter-bar {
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

.filter-search {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 16px;
  background: #f8fafc;
  padding: 16px 24px;
  border-radius: var(--border-radius-md);
  transition: var(--transition-smooth);
}

.filter-search:focus-within {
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

/* ===== PRODUCT GRID ===== */
.product-grid-container {
  max-width: 1200px;
  margin: 0 auto 60px;
  padding: 0 20px;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 32px;
  animation: fadeIn 0.6s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ===== PRODUCT CARD ===== */
.product-card {
  background: white;
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  box-shadow: var(--card-shadow);
  transition: var(--transition-smooth);
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;
}

.product-card:hover {
  transform: translateY(-12px) scale(1.02);
  box-shadow: var(--card-shadow-hover);
}

.product-card__image {
  position: relative;
  height: 220px;
  overflow: hidden;
  background: linear-gradient(135deg, #f0f4ff, #e5e7eb);
}

.product-card__image-inner {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.product-card__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.product-card:hover .product-card__image img {
  transform: scale(1.1);
}

.product-card__placeholder {
  font-size: 64px;
  opacity: 0.7;
}

.product-card__badges {
  position: absolute;
  top: 20px;
  left: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.badge {
  padding: 10px 18px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 8px;
  backdrop-filter: blur(10px);
}

.badge--active {
  background: rgba(16, 185, 129, 0.9);
  color: white;
}

.badge--inactive {
  background: rgba(107, 114, 128, 0.9);
  color: white;
}

.badge--out-of-stock {
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.9), rgba(220, 38, 38, 0.8));
  color: white;
}

/* ===== CARD BODY ===== */
.product-card__body {
  padding: 28px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.product-card__category {
  font-size: 12px;
  font-weight: 800;
  color: #667eea;
  text-transform: uppercase;
  letter-spacing: 1.2px;
  margin-bottom: 12px;
  display: inline-block;
  padding: 6px 14px;
  background: rgba(102, 126, 234, 0.08);
  border-radius: 20px;
  align-self: flex-start;
}

.product-card__title {
  font-size: 20px;
  font-weight: 800;
  color: #1a202c;
  margin: 0 0 16px 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-card__meta-info {
  margin-top: auto;
}

.product-card__meta-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #f1f5f9;
}

.product-card__meta-item:last-child {
  border-bottom: none;
}

.product-card__meta-item span {
  font-size: 14px;
  color: #64748b;
  font-weight: 500;
}

.product-card__meta-item strong {
  font-size: 14px;
  color: #1a202c;
  font-weight: 700;
}

.product-card__price {
  font-size: 28px;
  font-weight: 900;
  color: #1a202c;
  margin: 20px 0 12px 0;
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.product-card__price span {
  font-size: 14px;
  color: #64748b;
  font-weight: 500;
  margin-left: 4px;
}

.product-card__inventory {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 16px;
  padding: 16px 0 0;
  border-top: 1px solid #f1f5f9;
}

.product-card__stock {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
}

.product-card__stock span {
  color: #64748b;
  font-weight: 500;
}

.product-card__stock strong {
  color: #1a202c;
  font-weight: 800;
  font-size: 18px;
}

/* ===== CARD FOOTER ===== */
.product-card__footer {
  display: flex;
  gap: 12px;
  padding: 24px;
  border-top: 1px solid #f1f5f9;
  background: #f8fafc;
}

.btn-admin {
  flex: 1;
  border: none;
  border-radius: var(--border-radius-sm);
  padding: 14px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: var(--transition-smooth);
  font-size: 15px;
  position: relative;
  overflow: hidden;
}

.btn-admin::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 5px;
  height: 5px;
  background: rgba(255, 255, 255, 0.5);
  opacity: 0;
  border-radius: 100%;
  transform: scale(1, 1) translate(-50%);
  transform-origin: 50% 50%;
}

.btn-admin:focus:not(:active)::after {
  animation: ripple 1s ease-out;
}

@keyframes ripple {
  0% {
    transform: scale(0, 0);
    opacity: 0.5;
  }
  100% {
    transform: scale(40, 40);
    opacity: 0;
  }
}

.btn-admin--edit {
  background: rgba(59, 130, 246, 0.1);
  color: #2563eb;
}

.btn-admin--edit:hover {
  background: #2563eb;
  color: white;
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(37, 99, 235, 0.3);
}

.btn-admin--delete {
  background: rgba(239, 68, 68, 0.1);
  color: #dc2626;
}

.btn-admin--delete:hover {
  background: #dc2626;
  color: white;
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(220, 38, 38, 0.3);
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

.error-state p {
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
  width: 800px;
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

.form-label.optional::after {
  content: " (Tùy chọn)";
  font-weight: 400;
  color: #94a3b8;
  font-size: 14px;
}

.form-input,
.form-select,
.form-textarea {
  width: 100%;
  border-radius: var(--border-radius-sm);
  border: 2px solid #e2e8f0;
  padding: 16px 20px;
  font-size: 16px;
  transition: var(--transition-smooth);
  background: white;
  color: #1a202c;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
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

.form-row {
  display: flex;
  gap: 24px;
  margin-bottom: 24px;
}

.form-row .form-group {
  flex: 1;
  margin-bottom: 0;
}

.form-hint {
  font-size: 14px;
  color: #64748b;
  margin-top: 8px;
  line-height: 1.5;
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
@media (max-width: 768px) {
  .product-header__top {
    flex-direction: column;
    text-align: center;
  }
  
  .product-header-title {
    font-size: 36px;
  }
  
  .product-header-subtitle {
    font-size: 16px;
  }
  
  .product-stats {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .product-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }
  
  .filter-content {
    flex-direction: column;
    align-items: stretch;
  }
  
  .form-row {
    flex-direction: column;
    gap: 20px;
  }
}

@media (max-width: 480px) {
  .product-stats {
    grid-template-columns: 1fr;
  }
  
  .product-grid {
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

.product-list-wrapper {
  max-width: 1200px;
  margin: 0 auto 80px;
  padding: 40px 32px;

  background: white;
  border-radius: 24px;

  box-shadow: 0 12px 40px rgba(15, 23, 42, 0.08);
  border: 1px solid #e5e7eb;

  position: relative;
}





`;



const emptyForm = {
  name: "",
  sku: "",
  price: "",
  unit: "",
  category: "",
  origin: "",
  status: "active",
  description: "",
  inventory_quantity: "",
};

function AdminProductListPage() {
  const [user] = useState(() => {
    const raw = localStorage.getItem("user");
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  });

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [mode, setMode] = useState("create");
  const [currentId, setCurrentId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login", { replace: true });
      return;
    }
    if (user.role !== "admin") {
      navigate("/user/products", { replace: true });
    }
  }, [user, navigate]);

  const loadProducts = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetchProducts();
      const payload = res.data?.data ?? res.data;
      const products = Array.isArray(payload) ? payload : payload.items ?? [];

      const enriched = await Promise.all(
        products.map(async (p) => {
          let qty = 0;
          try {
            const invRes = await getInventoryByProduct(p.id);
            const invPayload = invRes.data?.data ?? invRes.data;
            qty = invPayload?.quantity ?? 0;
          } catch {
            qty = 0;
          }
          return { ...p, inventory_quantity: qty };
        })
      );

      setItems(enriched);
    } catch (err) {
      setError(err.message || "Không tải được danh sách sản phẩm");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && user.role === "admin") {
      loadProducts();
    }
  }, [user]);

  // Filter products based on search
  const filteredItems = items.filter(item =>
    item.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.sku?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Calculate statistics
  const stats = {
    totalProducts: items.length,
    activeProducts: items.filter(p => p.status === 'active' || p.is_active === true).length,
    inStock: items.filter(p => p.inventory_quantity > 0).length,
    outOfStock: items.filter(p => p.inventory_quantity <= 0).length,
  };

  if (!user || user.role !== "admin") return null;

  const openCreateModal = () => {
    setMode("create");
    setCurrentId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setMode("edit");
    setCurrentId(product.id);
    setForm({
      name: product.name || "",
      sku: product.sku || "",
      price: product.price || "",
      unit: product.unit || product.unit_name || "",
      category: product.category || product.category_name || "",
      origin: product.origin || "",  
      status: product.status || (product.is_active ? "active" : "inactive"),
      description: product.description || "",
      inventory_quantity: product.inventory_quantity ?? "",
    });
    setModalOpen(true);
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`Bạn có chắc chắn muốn xóa sản phẩm "${product.name}"?`)) return;
    try {
      await deleteProduct(product.id);
      await loadProducts();
    } catch (err) {
      alert(err.message || "Xóa sản phẩm thất bại");
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      name: form.name,
      sku: form.sku,
      price: Number(form.price),
      unit: form.unit,
      category: form.category,
      origin: form.origin,
      status: form.status,
      description: form.description,
    };

    // chỉ dùng quantity khi tạo mới
    const quantity =
      mode === "create" ? Number(form.inventory_quantity || 0) : null;

    try {
      let productId = currentId;

      if (mode === "create") {
        const res = await createProduct(payload);
        const created = res.data?.data ?? res.data;
        productId = created.id;
      } else if (mode === "edit" && currentId != null) {
        await updateProduct(currentId, payload);
      }

      // chỉ tạo tồn kho khi TẠO MỚI và có nhập số
      if (
        mode === "create" &&
        quantity !== null &&
        !Number.isNaN(quantity) &&
        quantity >= 0 &&
        productId != null
      ) {
        await setInventoryByProduct(productId, quantity);
      }

      setModalOpen(false);
      await loadProducts();
    } catch (err) {
      alert(err.message || "Lưu sản phẩm thất bại");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="product-page">
      <style>{productStyles}</style>

      <div className="product-header">
        <div className="product-header__top">
          <div>
            <h2 className="product-header-title">Quản lý sản phẩm</h2>
            <p className="product-header-subtitle">
              Admin có thể thêm, sửa, xóa sản phẩm và quản lý tồn kho.
            </p>
          </div>

          <button
            type="button"
            className="admin-add-btn"
            onClick={openCreateModal}
          >
            <span>＋</span> Thêm sản phẩm mới
          </button>
        </div>

        <div className="product-stats">
          <div className="product-stat-card">
            <div className="product-stat-value">
              <span className="product-stat-icon">📦</span>
              {stats.totalProducts}
            </div>
            <div className="product-stat-label">Tổng sản phẩm</div>
          </div>
          <div className="product-stat-card">
            <div className="product-stat-value">
              <span className="product-stat-icon">🟢</span>
              {stats.activeProducts}
            </div>
            <div className="product-stat-label">Đang bán</div>
          </div>
          <div className="product-stat-card">
            <div className="product-stat-value">
              <span className="product-stat-icon">📊</span>
              {stats.inStock}
            </div>
            <div className="product-stat-label">Còn hàng</div>
          </div>
          <div className="product-stat-card">
            <div className="product-stat-value">
              <span className="product-stat-icon">⚠️</span>
              {stats.outOfStock}
            </div>
            <div className="product-stat-label">Hết hàng</div>
          </div>
        </div>
      </div>

      <div className="product-filter-bar">
        <div className="filter-left">
          <div className="filter-search">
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
            Hiển thị {filteredItems.length}/{items.length} sản phẩm
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Đang tải danh sách sản phẩm...</p>
        </div>
      ) : error ? (
        <div className="error-state">
          <div className="error-state-icon">⚠️</div>
          <h3 className="error-state-title">Lỗi khi tải dữ liệu</h3>
          <p>{error}</p>
        </div>
      ) : filteredItems.length === 0 ? (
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
              : "Nhấn vào nút 'Thêm sản phẩm mới' để bắt đầu thêm sản phẩm vào hệ thống."}
          </p>
        </div>
      ) : (
        <div className="product-list-wrapper">
          <div className="product-grid">
          {filteredItems.map((p) => {
            const category = p.category_name || p.category || "Trái cây";
            const priceText = Number(p.price || 0).toLocaleString("vi-VN");
            const isActive = p.status === "active" || p.is_active === true;
            const isOutOfStock = p.inventory_quantity <= 0;

            return (
              <div className="product-card" key={p.id}>
                <div className="product-card__image">
                  <div className="product-card__image-inner">
                    {p.image_url || p.image ? (
                      <img src={p.image_url || p.image} alt={p.name} />
                    ) : (
                      <div className="product-card__placeholder">🍊</div>
                    )}
                  </div>
                  <div className="admin-badge">
                    <span className={`badge-status ${isActive ? "badge-status--active" : "badge-status--inactive"}`}>
                      {isActive ? "🟢 Đang bán" : "⚫ Ngừng bán"}
                    </span>
                    {isOutOfStock && (
                      <span style={{
                        padding: '6px 16px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '700',
                        background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.2), rgba(239, 68, 68, 0.1))',
                        color: '#fca5a5',
                        border: '1px solid rgba(239, 68, 68, 0.3)'
                      }}>
                        ⚠️ Hết hàng
                      </span>
                    )}
                  </div>
                </div>

                <div className="product-card__body">
                  <div className="product-card__category">{category}</div>
                  <h3 className="product-card__title">{p.name}</h3>
                  
                  <div className="product-card__meta-info">
                    {p.sku && (
                      <div className="product-card__meta-item">
                        <span>SKU:</span>
                        <strong>{p.sku}</strong>
                      </div>
                    )}
                    {p.origin && (
                      <div className="product-card__meta-item">
                        <span>Xuất xứ:</span>
                        <strong>{p.origin}</strong>
                      </div>
                    )}
                    {p.unit && (
                      <div className="product-card__meta-item">
                        <span>Đơn vị:</span>
                        <strong>{p.unit}</strong>
                      </div>
                    )}
                  </div>

                  <div className="product-card__price">
                    {priceText}
                    <span>đ</span>
                  </div>

                  <div className="product-card__inventory">
                    <div className="product-card__stock">
                      <span>Tồn kho:</span>
                      <strong>{p.inventory_quantity}</strong>
                    </div>
                  </div>
                </div>

                <div className="product-card__footer">
                  <button
                    type="button"
                    className="btn-admin btn-admin--edit"
                    onClick={() => openEditModal(p)}
                  >
                    ✏️ Sửa
                  </button>
                  <button
                    type="button"
                    className="btn-admin btn-admin--delete"
                    onClick={() => handleDelete(p)}
                  >
                    🗑️ Xóa
                  </button>
                </div>
              </div>
            );
          
          
          })}
          </div>
        </div>
      )}

      {/* Modal thêm/sửa sản phẩm */}
      {modalOpen && (
        <div className="modal-backdrop">
          <div className="modal-card">
            <div className="modal-header">
              <h3>
                <span className="modal-header-icon">
                  {mode === "create" ? "➕" : "✏️"}
                </span>
                {mode === "create" ? "Thêm sản phẩm mới" : "Chỉnh sửa sản phẩm"}
              </h3>
              <button
                className="modal-close"
                onClick={() => !saving && setModalOpen(false)}
                disabled={saving}
              >
                ×
              </button>
            </div>

            <form className="modal-body" onSubmit={handleSubmit}>
              {/* Tên sản phẩm */}
              <div className="form-group">
                <label className="form-label">Tên sản phẩm</label>
                <input
                  className="form-input"
                  name="name"
                  value={form.name}
                  onChange={handleFormChange}
                  placeholder="Nhập tên sản phẩm"
                  required
                />
              </div>

              {/* SKU chỉ hiển thị khi sửa, read-only */}
              {mode === "edit" && (
                <div className="form-group">
                  <label className="form-label optional">Mã sản phẩm (SKU)</label>
                  <input
                    className="form-input"
                    name="sku"
                    value={form.sku}
                    readOnly
                    disabled
                  />
                  <p className="form-hint">
                    SKU được tạo tự động và không thể chỉnh sửa.
                  </p>
                </div>
              )}

              <div className="form-row">
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Giá bán (VNĐ)</label>
                  <input
                    className="form-input"
                    name="price"
                    type="number"
                    min="0"
                    step="1000"
                    value={form.price}
                    onChange={handleFormChange}
                    placeholder="0"
                    required
                  />
                  <p className="form-hint">Nhập giá bán bằng số nguyên (ví dụ: 85000)</p>
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Đơn vị tính</label>
                  <select
                    className="form-select"
                    name="unit"
                    value={form.unit}
                    onChange={handleFormChange}
                    required
                  >
                    <option value="">-- Chọn đơn vị --</option>
                    {/* Nếu đang sửa, mà unit không nằm trong list, vẫn hiển thị được */}
                    {form.unit && !UNIT_OPTIONS.includes(form.unit) && (
                      <option value={form.unit}>{form.unit}</option>
                    )}
                    {UNIT_OPTIONS.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Danh mục</label>
                  <select
                    className="form-select"
                    name="category"
                    value={form.category}
                    onChange={handleFormChange}
                  >
                    <option value="">-- Chọn danh mục --</option>
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Trạng thái</label>
                  <select
                    className="form-select"
                    name="status"
                    value={form.status}
                    onChange={handleFormChange}
                  >
                    <option value="active">🟢 Đang bán</option>
                    <option value="inactive">⚫ Ngừng bán</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Xuất xứ / Nguồn gốc</label>
                  <select
                    className="form-select"
                    name="origin"
                    value={form.origin}
                    onChange={handleFormChange}
                  >
                    <option value="">-- Chọn xuất xứ --</option>
                    {ORIGIN_OPTIONS.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>
              </div>

              {mode === "create" && (
                <div className="form-group">
                  <label className="form-label optional">Tồn kho ban đầu</label>
                  <input
                    className="form-input"
                    name="inventory_quantity"
                    type="number"
                    min="0"
                    step="1"
                    value={form.inventory_quantity}
                    onChange={handleFormChange}
                    placeholder="Nhập số lượng tồn kho ban đầu"
                  />
                  <p className="form-hint">
                    Để trống nếu không muốn thiết lập tồn kho ngay lúc tạo sản phẩm.
                    Bạn có thể cập nhật tồn kho sau trong mục Quản lý kho.
                  </p>
                </div>
              )}

              <div className="form-group">
                <label className="form-label optional">Mô tả sản phẩm</label>
                <textarea
                  className="form-textarea"
                  rows={4}
                  name="description"
                  value={form.description}
                  onChange={handleFormChange}
                  placeholder="Nhập mô tả chi tiết về sản phẩm..."
                />
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-muted"
                  onClick={() => !saving && setModalOpen(false)}
                  disabled={saving}
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={saving}
                >
                  {saving ? "⏳ Đang lưu..." : "💾 Lưu sản phẩm"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminProductListPage;