// src/pages/UserProductListPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { fetchProducts, getInventoryByProduct, fetchProductById } from "../api/product";
import { createOrder, fetchOrdersByEmployee } from "../api/order";

// CSS nhúng trực tiếp – được tối ưu và làm đẹp hơn
const productStyles = `
/* ===== VARIABLES & RESET ===== */
:root {
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  --success-gradient: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  --warning-gradient: linear-gradient(135deg, #f6d365 0%, #fda085 100%);
  --primary-color: #667eea;
  --primary-dark: #5a67d8;
  --secondary-color: #764ba2;
  --text-primary: #2d3748;
  --text-secondary: #718096;
  --bg-card: rgba(255, 255, 255, 0.95);
  --border-color: rgba(226, 232, 240, 0.7);
  --shadow-sm: 0 2px 8px rgba(0,0,0,0.08);
  --shadow-md: 0 4px 20px rgba(0,0,0,0.12);
  --shadow-lg: 0 10px 40px rgba(0,0,0,0.16);
  --shadow-xl: 0 20px 60px rgba(0,0,0,0.2);
  --radius-sm: 10px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-xl: 32px;
  --glass-bg: rgba(255, 255, 255, 0.25);
  --glass-border: rgba(255, 255, 255, 0.3);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* ===== PAGE LAYOUT ===== */
.product-page {
  font-family: 'Poppins', 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  min-height: 100vh;
  color: var(--text-primary);
}

.page-container {
  padding: 20px;
  padding-bottom: 40px;
}

/* ===== HEADER ===== */
.product-header {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px 0 0;
}

.product-header__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 16px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 22px;
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: var(--radius-lg);
  border: 1px solid var(--glass-border);
  box-shadow: var(--shadow-md);
  transition: all 0.3s ease;
}

.user-info:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.user-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--primary-gradient);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  color: white;
  font-size: 18px;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}

.user-details h3 {
  font-size: 16px;
  color: var(--text-primary);
  margin-bottom: 4px;
  font-weight: 700;
}

.user-details p {
  font-size: 13px;
  color: var(--text-secondary);
  opacity: 0.9;
}

/* ===== ACTION BUTTONS ===== */
.btn-action {
  padding: 14px 26px;
  background: var(--primary-gradient);
  color: white;
  border: none;
  border-radius: var(--radius-lg);
  font-weight: 600;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.35);
  position: relative;
  overflow: hidden;
}

.btn-action::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: 0.5s;
}

.btn-action:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 35px rgba(102, 126, 234, 0.5);
}

.btn-action:hover::before {
  left: 100%;
}

.btn-action:active {
  transform: translateY(-1px);
}

.btn-action.secondary {
  background: var(--glass-bg);
  color: var(--text-primary);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(20px);
}

/* ===== STATS CARDS ===== */
.stats-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
  margin-bottom: 36px;
}

.stat-card {
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: var(--radius-lg);
  padding: 26px;
  box-shadow: var(--shadow-md);
  border: 1px solid var(--glass-border);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1);
  position: relative;
  overflow: hidden;
}

.stat-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: var(--primary-gradient);
}

.stat-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-xl);
}

.stat-icon {
  width: 64px;
  height: 64px;
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  font-size: 28px;
  box-shadow: 0 8px 20px rgba(0,0,0,0.1);
}

.stat-icon.products { 
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}
.stat-icon.sales { 
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
}
.stat-icon.revenue { 
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
}

.stat-card h3 {
  font-size: 32px;
  font-weight: 800;
  margin-bottom: 8px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.stat-card p {
  color: var(--text-secondary);
  font-size: 15px;
  opacity: 0.9;
}

/* ===== SEARCH & FILTER ===== */
.product-filter-bar {
  max-width: 1400px;
  margin: 0 auto 36px;
  padding: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}

.filter-left {
  display: flex;
  align-items: center;
  gap: 24px;
  flex: 1;
}

.filter-search {
  display: flex;
  align-items: center;
  gap: 14px;
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: var(--radius-lg);
  padding: 16px 22px;
  box-shadow: var(--shadow-md);
  border: 1px solid var(--glass-border);
  transition: all 0.3s ease;
  flex: 1;
  max-width: 400px;
  min-width: 300px;
}

.filter-search:focus-within {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
  border-color: rgba(102, 126, 234, 0.4);
}

.search-icon {
  color: var(--primary-color);
  font-size: 20px;
  opacity: 0.8;
}

.search-input {
  border: none;
  outline: none;
  background: transparent;
  font-size: 16px;
  flex: 1;
  color: var(--text-primary);
  font-weight: 500;
}

.search-input::placeholder {
  color: var(--text-secondary);
  opacity: 0.7;
}

.product-count {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 18px;
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  border-radius: var(--radius-lg);
  border: 1px solid var(--glass-border);
  font-size: 15px;
  color: var(--text-secondary);
  font-weight: 500;
}

.product-count::before {
  content: '';
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--primary-color);
  box-shadow: 0 0 10px var(--primary-color);
}

/* ===== PRODUCT GRID ===== */
.product-grid {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 28px;
}

/* ===== PRODUCT CARD ===== */
.product-card {
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-md);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1);
  display: flex;
  flex-direction: column;
  border: 1px solid var(--glass-border);
  position: relative;
}

.product-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--primary-color), transparent);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.product-card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: var(--shadow-xl);
}

.product-card:hover::before {
  opacity: 1;
}

.product-card__image {
  position: relative;
  background: linear-gradient(135deg, rgba(245, 247, 250, 0.8) 0%, rgba(195, 207, 226, 0.8) 100%);
  height: 200px;
  overflow: hidden;
}

.product-card__image-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.product-card__image img {
  max-height: 100%;
  max-width: 100%;
  object-fit: contain;
  transition: transform 0.5s ease;
  filter: drop-shadow(0 4px 8px rgba(0,0,0,0.1));
}

.product-card:hover .product-card__image img {
  transform: scale(1.1) rotate(2deg);
}

.product-card__placeholder {
  font-size: 64px;
  opacity: 0.6;
  transition: transform 0.5s ease;
}

.product-card:hover .product-card__placeholder {
  transform: scale(1.2);
}

.product-card__status {
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 2;
}

/* ===== BADGES ===== */
.badge-status {
  padding: 6px 16px;
  font-size: 12px;
  font-weight: 700;
  border-radius: 20px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  box-shadow: var(--shadow-sm);
  backdrop-filter: blur(10px);
}

.badge-status--active {
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.9) 0%, rgba(5, 150, 105, 0.9) 100%);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.badge-status--inactive {
  background: linear-gradient(135deg, rgba(156, 163, 175, 0.9) 0%, rgba(107, 114, 128, 0.9) 100%);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.badge-out-of-stock {
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.9) 0%, rgba(220, 38, 38, 0.9) 100%);
  color: white;
  padding: 6px 16px;
  font-size: 12px;
  font-weight: 700;
  border-radius: 20px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  box-shadow: var(--shadow-sm);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

/* ===== CARD CONTENT ===== */
.product-card__body {
  padding: 22px;
  flex: 1;
}

.product-card__category {
  font-size: 12px;
  color: var(--primary-color);
  font-weight: 700;
  margin-bottom: 10px;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  gap: 8px;
}

.product-card__category::before {
  content: '•';
  font-size: 20px;
}

.product-card__title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 14px;
  line-height: 1.5;
  color: var(--text-primary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-card__price {
  font-size: 26px;
  font-weight: 800;
  background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 16px;
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.product-card__price span {
  font-size: 16px;
  -webkit-text-fill-color: #9ca3af;
}

.product-card__meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 18px;
  padding-top: 18px;
  border-top: 1px solid rgba(226, 232, 240, 0.3);
}

.product-card__stock {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: var(--text-secondary);
}

.product-card__stock strong {
  font-size: 20px;
  color: var(--text-primary);
  font-weight: 800;
}

/* ===== CARD FOOTER ===== */
.product-card__footer {
  padding: 0 22px 26px;
}

.btn-outline {
  width: 100%;
  padding: 16px;
  border-radius: var(--radius-md);
  border: 2px solid transparent;
  background: linear-gradient(var(--glass-bg), var(--glass-bg)) padding-box,
              linear-gradient(135deg, var(--primary-color), var(--secondary-color)) border-box;
  color: var(--primary-color);
  font-weight: 700;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  backdrop-filter: blur(10px);
}

.btn-outline::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  transition: left 0.3s ease;
  z-index: -1;
}

.btn-outline:hover:not(:disabled) {
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 12px 35px rgba(102, 126, 234, 0.3);
}

.btn-outline:hover:not(:disabled)::before {
  left: 0;
}

.btn-outline:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  background: rgba(226, 232, 240, 0.5);
  border-color: rgba(226, 232, 240, 0.5);
}

/* ===== LOADING & ERROR STATES ===== */
.loading-spinner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100px 20px;
  text-align: center;
}

.spinner {
  width: 70px;
  height: 70px;
  border: 4px solid rgba(102, 126, 234, 0.1);
  border-left-color: var(--primary-color);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 28px;
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.2);
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.empty-state {
  text-align: center;
  padding: 80px 20px;
  max-width: 500px;
  margin: 0 auto;
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  border-radius: var(--radius-xl);
  border: 1px solid var(--glass-border);
  box-shadow: var(--shadow-md);
}

.empty-state-icon {
  font-size: 80px;
  margin-bottom: 28px;
  opacity: 0.4;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

.empty-state-title {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 12px;
  color: var(--text-primary);
}

.empty-state-description {
  font-size: 16px;
  color: var(--text-secondary);
  line-height: 1.6;
  opacity: 0.8;
}

/* ===== MODALS ===== */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
  backdrop-filter: blur(10px);
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.modal-card {
  background: var(--glass-bg);
  backdrop-filter: blur(30px);
  -webkit-backdrop-filter: blur(30px);
  border-radius: var(--radius-xl);
  width: 100%;
  max-width: 520px;
  box-shadow: var(--shadow-xl);
  animation: slideUp 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1);
  overflow: hidden;
  border: 1px solid var(--glass-border);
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
  padding: 24px;
  border-bottom: 1px solid rgba(226, 232, 240, 0.3);
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.9) 100%);
  color: white;
  backdrop-filter: blur(20px);
}

.modal-header h3 {
  font-size: 20px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 10px;
}

.modal-close {
  background: rgba(255, 255, 255, 0.2);
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  font-size: 20px;
  cursor: pointer;
  color: white;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-close:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: rotate(90deg) scale(1.1);
}

.modal-body {
  padding: 24px;
}

.modal-footer {
  padding: 20px 24px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  border-top: 1px solid rgba(226, 232, 240, 0.3);
  background: rgba(248, 250, 252, 0.5);
  backdrop-filter: blur(10px);
}

/* ===== FORMS ===== */
.form-group {
  margin-bottom: 20px;
}

.form-label {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
  display: block;
  color: var(--text-primary);
  opacity: 0.9;
}

.form-label.optional::after {
  content: " (không bắt buộc)";
  font-weight: 400;
  color: #fff;
  opacity: 1;
}


.form-input {
  width: 100%;
  padding: 14px 16px;
  border-radius: var(--radius-md);
  border: 2px solid #e5e7eb;
  font-size: 15px;
  transition: all 0.3s ease;
  background: #fff;
  color: #222;
  font-weight: 500;
  box-shadow: 0 2px 8px rgba(102,126,234,0.03);
}

.form-input::placeholder {
  color: #888;
  opacity: 0.7;
  font-weight: 400;
}

.form-input:focus {
  outline: none;
  border-color: #667eea;
  background: #f4f6fa;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.10);
}

.form-label {
  font-size: 15px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 8px;
  display: block;
  opacity: 1;
}

.form-label.optional {
  font-weight: 500;
  color: #fff;
  opacity: 0.86;
}

.form-input:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15);
  background: rgba(248, 250, 252, 0.8);
}

.form-input:disabled, .form-input[readonly] {
  opacity: 1 !important;
  cursor: not-allowed;
  background: #ebeef2 !important;
  color: #222 !important;
  font-weight: 600 !important;
  border-color: #e5e7eb;
  box-shadow: none;
}

.form-row {
  display: flex;
  gap: 16px;
}

.form-hint {
  font-size: 13px;
  color: #fff;
  margin-top: 6px;
  opacity: 0.98;
  font-weight: 500;
}

/* ===== BUTTONS ===== */
.btn {
  padding: 14px 26px;
  border-radius: var(--radius-md);
  font-weight: 700;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 15px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  position: relative;
  overflow: hidden;
}

.btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: 0.5s;
}

.btn:hover::before {
  left: 100%;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 35px rgba(102, 126, 234, 0.5);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.btn-muted {
  background: rgba(248, 250, 252, 0.8);
  color: var(--text-primary);
  border: 2px solid rgba(226, 232, 240, 0.7);
  backdrop-filter: blur(10px);
}

.btn-muted:hover {
  background: rgba(226, 232, 240, 0.8);
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
}

/* ===== ORDER HISTORY ===== */
.order-history-list {
  max-height: 600px;
  overflow-y: auto;
  padding-right: 8px;
}

.order-history-list::-webkit-scrollbar {
  width: 6px;
}

.order-history-list::-webkit-scrollbar-track {
  background: rgba(248, 250, 252, 0.5);
  border-radius: 3px;
}

.order-history-list::-webkit-scrollbar-thumb {
  background: var(--primary-color);
  border-radius: 3px;
}

.order-history-item {
  background: rgba(248, 250, 252, 0.6);
  backdrop-filter: blur(10px);
  border-radius: var(--radius-md);
  padding: 20px;
  margin-bottom: 16px;
  border: 1px solid rgba(226, 232, 240, 0.5);
  transition: all 0.3s ease;
}

.order-history-item:hover {
  transform: translateX(4px);
  box-shadow: var(--shadow-md);
  background: rgba(248, 250, 252, 0.8);
}

.order-history-item__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.order-code {
  font-weight: 700;
  font-size: 16px;
  color: var(--text-primary);
}

.order-status {
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.order-status--paid {
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.9) 0%, rgba(5, 150, 105, 0.9) 100%);
  color: white;
}

.order-status--pending {
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.9) 0%, rgba(217, 119, 6, 0.9) 100%);
  color: white;
}

.order-status--cancelled {
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.9) 0%, rgba(220, 38, 38, 0.9) 100%);
  color: white;
}

.order-history-item__meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: var(--text-secondary);
  opacity: 0.8;
  margin-bottom: 12px;
}

.order-history-item__customer {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid rgba(226, 232, 240, 0.3);
}

.order-history-item__customer-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  color: var(--text-secondary);
}

.order-history-item__customer-info strong {
  color: var(--text-primary);
  font-weight: 600;
}

.order-history-item__notes {
  margin-top: 12px;
  padding: 10px;
  background: rgba(248, 250, 252, 0.6);
  border-radius: 8px;
  font-size: 13px;
  color: var(--text-secondary);
  font-style: italic;
}

.order-history-item__items {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid rgba(226, 232, 240, 0.3);
}

.order-history-item__items-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.order-item-detail {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 12px;
  background: rgba(248, 250, 252, 0.5);
  border-radius: 8px;
  margin-bottom: 8px;
  border-left: 3px solid var(--primary-color);
}

.order-item-detail:last-child {
  margin-bottom: 0;
}

.order-item-detail__info {
  flex: 1;
}

.order-item-detail__name {
  font-weight: 600;
  color: var(--text-primary);
  font-size: 14px;
  margin-bottom: 4px;
}

.order-item-detail__category {
  font-size: 12px;
  color: var(--text-secondary);
  opacity: 0.7;
  margin-bottom: 6px;
}

.order-item-detail__quantity {
  font-size: 13px;
  color: var(--text-secondary);
}

.order-item-detail__prices {
  text-align: right;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.order-item-detail__unit-price {
  font-size: 12px;
  color: var(--text-secondary);
  opacity: 0.7;
}

.order-item-detail__line-total {
  font-weight: 700;
  color: var(--primary-color);
  font-size: 15px;
}

/* ===== RESPONSIVE ===== */
@media (max-width: 768px) {
  .page-container {
    padding: 16px;
    padding-bottom: 30px;
  }
  
  .product-header__top {
    flex-direction: column;
    align-items: stretch;
  }
  
  .user-info {
    width: 100%;
    justify-content: center;
  }
  
  .btn-action {
    width: 100%;
    justify-content: center;
  }
  
  .product-filter-bar {
    flex-direction: column;
    gap: 16px;
    align-items: stretch;
  }
  
  .filter-left {
    flex-direction: column;
    gap: 12px;
  }
  
  .filter-search {
    max-width: 100%;
    min-width: 100%;
  }
  
  .product-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 20px;
  }
  
  .stats-container {
    grid-template-columns: 1fr;
  }
  
  .form-row {
    flex-direction: column;
    gap: 12px;
  }
  
  .modal-card {
    margin: 0 16px;
  }
}

@media (max-width: 480px) {
  .product-grid {
    grid-template-columns: 1fr;
  }
  
  .stat-card {
    padding: 20px;
  }
  
  .stat-icon {
    width: 54px;
    height: 54px;
    font-size: 24px;
  }
  
  .stat-card h3 {
    font-size: 28px;
  }
}
`;

function UserProductListPage() {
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
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  // state cho modal tạo đơn hàng
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [buyQuantity, setBuyQuantity] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [creatingOrder, setCreatingOrder] = useState(false);

  // state cho lịch sử đơn hàng (modal riêng)
  const [showHistory, setShowHistory] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState("");
  const [orderHistory, setOrderHistory] = useState([]);

  // Lọc sản phẩm theo tìm kiếm
  const filteredItems = items.filter(item =>
    item.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Thống kê

  useEffect(() => {
    if (!user) {
      navigate("/login", { replace: true });
      return;
    }
    if (user.role === "admin") {
      navigate("/admin/products", { replace: true });
    }
  }, [user, navigate]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await fetchProducts();
        const payload = res.data?.data ?? res.data;
        const products = Array.isArray(payload)
          ? payload
          : payload.items ?? [];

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

    if (user && user.role === "employee") {
      load();
    }
  }, [user]);

  const openBuyModal = (product) => {
    setSelectedProduct(product);
    setBuyQuantity(1);
    setCustomerName("");
    setCustomerPhone("");
  };

  const closeBuyModal = () => {
    if (creatingOrder) return;
    setSelectedProduct(null);
  };

  const handleCreateOrder = async (e) => {
    e.preventDefault();
    if (!selectedProduct || !user) return;

    const qty = Number(buyQuantity);
    if (Number.isNaN(qty) || qty <= 0) {
      alert("Số lượng phải lớn hơn 0");
      return;
    }

    const unitPrice = Number(selectedProduct.price || 0);

    const payload = {
      customer_name: customerName || "",
      customer_phone: customerPhone || "",
      employee_id: user.id,
      notes: `Đặt hàng từ màn hình sản phẩm: ${selectedProduct.name}`,
      status: "paid",
      items: [
        {
          product_id: selectedProduct.id,
          quantity: qty,
          unit_price: unitPrice,
        },
      ],
    };

    setCreatingOrder(true);
    try {
      await createOrder(payload);

      // Cập nhật tồn kho trên UI
      setItems((prev) =>
        prev.map((p) =>
          p.id === selectedProduct.id
            ? {
                ...p,
                inventory_quantity: Math.max(
                  0,
                  (p.inventory_quantity ?? 0) - qty
                ),
              }
            : p
        )
      );

      alert("Thanh toán thành công!");
      closeBuyModal();
    } catch (err) {
      console.error(err);
      alert(err.message || "Lỗi khi tạo đơn hàng");
    } finally {
      setCreatingOrder(false);
    }
  };

  const loadOrderHistory = async () => {
    if (!user) return;
    setHistoryLoading(true);
    setHistoryError("");
    try {
      const res = await fetchOrdersByEmployee(user.id, {
        page: 1,
        page_size: 20,
      });
      const payload = res.data?.data ?? res.data;
      const orders = Array.isArray(payload)
        ? payload
        : payload.items ?? [];
      
      // Enrich orders with product details for each item
      const enrichedOrders = await Promise.all(
        orders.map(async (order) => {
          if (order.items && Array.isArray(order.items)) {
            const enrichedItems = await Promise.all(
              order.items.map(async (item) => {
                try {
                  const productRes = await fetchProductById(item.product_id);
                  const product = productRes.data?.data ?? productRes.data;
                  return {
                    ...item,
                    product_name: product?.name || `Sản phẩm #${item.product_id}`,
                    product_category: product?.category_name || product?.category || "N/A",
                  };
                } catch (err) {
                  console.warn(`Could not fetch product ${item.product_id}:`, err);
                  return {
                    ...item,
                    product_name: `Sản phẩm #${item.product_id}`,
                    product_category: "N/A",
                  };
                }
              })
            );
            return { ...order, items: enrichedItems };
          }
          return order;
        })
      );
      
      setOrderHistory(enrichedOrders);
    } catch (err) {
      setHistoryError(
        err.message || "Không tải được lịch sử đơn hàng của bạn"
      );
    } finally {
      setHistoryLoading(false);
    }
  };

  const handleOpenHistory = () => {
    setShowHistory(true);
    loadOrderHistory();
  };

  const handleCloseHistory = () => {
    setShowHistory(false);
    // Clear location state when closing modal
    if (location.state?.openHistory) {
      navigate(location.pathname, { replace: true, state: {} });
    }
  };

  // Auto-open history modal if navigated from UserHomePage with state
  useEffect(() => {
    if (location.state?.openHistory && user) {
      setShowHistory(true);
      loadOrderHistory();
      // Clear the state to prevent reopening on re-render
      navigate(location.pathname, { replace: true, state: {} });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state, user, navigate]);

  if (!user || user.role === "admin") return null;

  return (
    <div className="page-container product-page">
      <style>{productStyles}</style>

      <div className="product-header">
        <div className="product-header__top">
         

          <button
            type="button"
            className="btn-action"
            onClick={handleOpenHistory}
          >
            📋 Xem lịch sử đơn hàng
          </button>
        </div>

        
      </div>

      <div className="product-filter-bar">
        <div className="filter-left">
          <div className="filter-search">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="search-input"
              placeholder="Tìm kiếm sản phẩm..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <span style={{ color: '#94a3b8', fontSize: '14px' }}>
            {filteredItems.length} sản phẩm
          </span>
        </div>
      </div>

      {loading ? (
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Đang tải danh sách sản phẩm...</p>
        </div>
      ) : error ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '40px 20px',
          background: 'rgba(239, 68, 68, 0.1)',
          borderRadius: '16px',
          border: '1px solid rgba(239, 68, 68, 0.3)'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚠️</div>
          <h3 style={{ color: '#ef4444', marginBottom: '8px' }}>Lỗi khi tải dữ liệu</h3>
          <p style={{ color: '#94a3b8' }}>{error}</p>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📦</div>
          <h3 className="empty-state-title">Không tìm thấy sản phẩm</h3>
          <p className="empty-state-description">
            {searchQuery 
              ? `Không có sản phẩm nào phù hợp với "${searchQuery}"`
              : "Chưa có sản phẩm nào được thêm vào hệ thống."}
          </p>
        </div>
      ) : (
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
                  <div className="product-card__status">
                    <span className={`badge-status ${isActive ? "badge-status--active" : "badge-status--inactive"}`}>
                      {isActive ? "🟢 Đang bán" : "⚫ Ngừng bán"}
                    </span>
                  </div>
                </div>

                <div className="product-card__body">
                  <div className="product-card__category">{category}</div>
                  <h3 className="product-card__title">{p.name}</h3>
                  <div className="product-card__price">
                    {priceText}
                    <span>đ</span>
                  </div>
                  <div className="product-card__meta">
                    <div className="product-card__stock">
                      <span>Tồn kho:</span>
                      <strong>{p.inventory_quantity}</strong>
                    </div>
                    {isOutOfStock && (
                      <span style={{ 
                        color: '#ef4444', 
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        HẾT HÀNG
                      </span>
                    )}
                  </div>
                </div>

                <div className="product-card__footer">
                  <button
                    type="button"
                    className="btn-outline"
                    disabled={!isActive || isOutOfStock}
                    onClick={() => openBuyModal(p)}
                  >
                    {isOutOfStock ? 'HẾT HÀNG' : 'CHỌN MUA'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal tạo đơn hàng */}
      {selectedProduct && (
        <div className="modal-backdrop">
          <div className="modal-card">
            <div className="modal-header">
              <h3>💳 Tạo đơn hàng mới</h3>
              <button
                type="button"
                className="modal-close"
                onClick={closeBuyModal}
                disabled={creatingOrder}
              >
                ×
              </button>
            </div>

            <form className="modal-body" onSubmit={handleCreateOrder}>
              <div className="form-group">
                <label className="form-label">Sản phẩm</label>
                <input
                  className="form-input"
                  value={`${selectedProduct.name} (ID: ${selectedProduct.id})`}
                  readOnly
                  disabled
                />
              </div>

              <div className="form-row">
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Đơn giá</label>
                  <input
                    className="form-input"
                    value={
                      Number(selectedProduct.price || 0).toLocaleString(
                        "vi-VN"
                      ) + " đ"
                    }
                    readOnly
                    disabled
                  />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Tồn kho</label>
                  <input
                    className="form-input"
                    value={selectedProduct.inventory_quantity}
                    readOnly
                    disabled
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label optional">Họ tên khách hàng</label>
                  <input
                    className="form-input"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Khách hàng mới..."
                  />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label optional">Số điện thoại</label>
                  <input
                    className="form-input"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="038 xxx xxxx"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Số lượng *</label>
                  <input
                    className="form-input"
                    type="number"
                    min="0.1"
                    step="0.1"
                    value={buyQuantity}
                    onChange={(e) => setBuyQuantity(e.target.value)}
                    required
                  />
                  <p className="form-hint">
                    Có thể nhập theo kg (ví dụ: 1.5, 2.3...)
                  </p>
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Thành tiền</label>
                  <input
                    className="form-input"
                    value={(() => {
                      const q = Number(buyQuantity);
                      const unitPrice = Number(selectedProduct.price || 0);
                      const total = !Number.isNaN(q) ? q * unitPrice : 0;
                      return total.toLocaleString("vi-VN") + " đ";
                    })()}
                    readOnly
                    disabled
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-muted"
                  onClick={closeBuyModal}
                  disabled={creatingOrder}
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={creatingOrder}
                >
                  {creatingOrder ? "⏳ Đang xử lý..." : "💳 Thanh toán ngay"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal lịch sử đơn hàng */}
      {showHistory && (
        <div className="modal-backdrop">
          <div className="modal-card" style={{ maxWidth: '800px' }}>
            <div className="modal-header">
              <h3>📋 Lịch sử đơn hàng</h3>
              <button
                type="button"
                className="modal-close"
                onClick={handleCloseHistory}
              >
                ×
              </button>
            </div>

            <div className="modal-body">
              {historyLoading ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <div className="spinner" style={{ margin: '0 auto 20px' }}></div>
                  <p>Đang tải lịch sử đơn hàng...</p>
                </div>
              ) : historyError ? (
                <div style={{ 
                  textAlign: 'center', 
                  padding: '20px',
                  background: 'rgba(239, 68, 68, 0.1)',
                  borderRadius: '12px'
                }}>
                  <p style={{ color: '#ef4444' }}>{historyError}</p>
                </div>
              ) : orderHistory.length === 0 ? (
                <div className="empty-state" style={{ padding: '40px 20px' }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>📭</div>
                  <h3 style={{ color: '#cbd5e1', marginBottom: '8px' }}>Chưa có đơn hàng</h3>
                  <p style={{ color: '#94a3b8' }}>Bạn chưa tạo đơn hàng nào.</p>
                </div>
              ) : (
                <div className="order-history-list">
                  {orderHistory.map((o) => {
                    const statusClass =
                      o.status === "paid"
                        ? "order-status order-status--paid"
                        : o.status === "cancelled"
                        ? "order-status order-status--cancelled"
                        : "order-status order-status--pending";

                    const statusText =
                      o.status === "paid"
                        ? "Thanh toán thành công"
                        : o.status === "cancelled"
                        ? "Đã hủy"
                        : "Đã tạo đơn";

                    return (
                      <div className="order-history-item" key={o.id}>
                        <div className="order-history-item__top">
                          <span className="order-code">
                            {o.order_code || `Đơn #${o.id}`}
                          </span>
                          <span className={statusClass}>{statusText}</span>
                        </div>
                        <div className="order-history-item__meta">
                          <span>
                            📅 {o.order_date
                              ? new Date(o.order_date).toLocaleString("vi-VN")
                              : "Chưa có ngày"}
                          </span>
                          <span style={{ fontWeight: '700', color: '#f97316', fontSize: '16px' }}>
                            💰 {Number(o.total_amount || 0).toLocaleString("vi-VN")} đ
                          </span>
                        </div>

                        {/* Customer Information */}
                        {(o.customer_name || o.customer_phone) && (
                          <div className="order-history-item__customer">
                            <div className="order-history-item__customer-info">
                              {o.customer_name && (
                                <div>
                                  <strong>👤 Khách hàng:</strong> {o.customer_name}
                                </div>
                              )}
                              {o.customer_phone && (
                                <div>
                                  <strong>📞 SĐT:</strong> {o.customer_phone}
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Notes */}
                        {o.notes && (
                          <div className="order-history-item__notes">
                            <strong>📝 Ghi chú:</strong> {o.notes}
                          </div>
                        )}

                        {/* Order Items */}
                        {o.items && Array.isArray(o.items) && o.items.length > 0 && (
                          <div className="order-history-item__items">
                            <div className="order-history-item__items-title">
                              🛒 Chi tiết sản phẩm ({o.items.length} {o.items.length === 1 ? 'sản phẩm' : 'sản phẩm'})
                            </div>
                            {o.items.map((item, idx) => (
                              <div className="order-item-detail" key={item.id || idx}>
                                <div className="order-item-detail__info">
                                  <div className="order-item-detail__name">
                                    {item.product_name || `Sản phẩm #${item.product_id}`}
                                  </div>
                                  {item.product_category && (
                                    <div className="order-item-detail__category">
                                      {item.product_category}
                                    </div>
                                  )}
                                  <div className="order-item-detail__quantity">
                                    Số lượng: <strong>{Number(item.quantity || 0).toLocaleString("vi-VN")}</strong>
                                  </div>
                                </div>
                                <div className="order-item-detail__prices">
                                  <div className="order-item-detail__unit-price">
                                    {Number(item.unit_price || 0).toLocaleString("vi-VN")} đ/đơn vị
                                  </div>
                                  <div className="order-item-detail__line-total">
                                    {Number(item.line_total || 0).toLocaleString("vi-VN")} đ
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-muted"
                onClick={handleCloseHistory}
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserProductListPage;