// src/pages/AdminHomePage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { fetchProducts } from "../api/product";
import { fetchAllOrders, fetchRevenueStats } from "../api/order";
import { fetchUsers } from "../api/user";

// CSS hiện đại với gradient tinh tế và hiệu ứng mượt mà
const adminHomeStyles = `
/* ===== GLOBAL RESET & THEME ===== */
:root {
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --secondary-gradient: linear-gradient(135deg, #4caf50 0%, #2e7d32 100%);
  --danger-gradient: linear-gradient(135deg, #e53935 0%, #c62828 100%);
  --success-gradient: linear-gradient(135deg, #00c853 0%, #00b248 100%);
  --warning-gradient: linear-gradient(135deg, #ff9800 0%, #f57c00 100%);
  --info-gradient: linear-gradient(135deg, #2196f3 0%, #1976d2 100%);
  --card-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);
  --card-shadow-hover: 0 20px 50px rgba(0, 0, 0, 0.12);
  --transition-smooth: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1);
  --border-radius-card: 20px;
  --border-radius-btn: 14px;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
}

body {
  background-color: #f8fafc;
  overflow-x: hidden;
}

/* ===== PAGE CONTAINER ===== */
.admin-home-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #eef2f7 100%);
  position: relative;
  overflow: hidden;
  padding-bottom: 80px;
}

/* ===== ANIMATED BACKGROUND ===== */
.animated-background {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.background-grid {
  position: absolute;
  width: 200%;
  height: 200%;
  background-image: 
    linear-gradient(to right, rgba(102, 126, 234, 0.03) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(102, 126, 234, 0.03) 1px, transparent 1px);
  background-size: 50px 50px;
  transform: rotate(15deg) translate(-25%, -25%);
  animation: gridMove 120s linear infinite;
}

@keyframes gridMove {
  0% { transform: rotate(15deg) translate(-25%, -25%); }
  100% { transform: rotate(15deg) translate(-20%, -20%); }
}

/* ===== FLOATING ELEMENTS ENHANCED ===== */
.floating-elements {
  position: fixed;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 1;
}

.floating-element {
  position: absolute;
  font-size: 24px;
  filter: drop-shadow(0 4px 8px rgba(0,0,0,0.1));
  animation: floatEnhanced linear infinite;
}

@keyframes floatEnhanced {
  0% {
    transform: translateY(120vh) rotate(0deg) scale(0.8);
    opacity: 0;
  }
  10% {
    opacity: 0.4;
  }
  90% {
    opacity: 0.4;
  }
  100% {
    transform: translateY(-120px) rotate(360deg) scale(1);
    opacity: 0;
  }
}

/* ===== HERO SECTION ===== */
.admin-hero {
  position: relative;
  z-index: 2;
  padding: 80px 20px 100px;
  text-align: center;
  background: var(--primary-gradient);
  color: white;
  border-radius: 0 0 50px 50px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(102, 126, 234, 0.3);
}

.admin-hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%);
}

.admin-hero-content {
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
}

.admin-hero-title {
  font-size: 42px;
  font-weight: 900;
  letter-spacing: -0.5px;
  margin-bottom: 16px;
  background: linear-gradient(to right, #ffffff, #e0e7ff);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  text-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.admin-hero-subtitle {
  font-size: 18px;
  opacity: 0.9;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
  font-weight: 400;
}

/* ===== ADMIN INFO CARD ===== */
.admin-info-card {
  max-width: 1100px;
  margin: -60px auto 50px;
  background: white;
  border-radius: var(--border-radius-card);
  padding: 32px 40px;
  box-shadow: var(--card-shadow);
  position: relative;
  z-index: 3;
  transition: var(--transition-smooth);
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
}

.admin-info-card:hover {
  box-shadow: var(--card-shadow-hover);
  transform: translateY(-5px);
}

.admin-welcome {
  display: flex;
  align-items: center;
  gap: 24px;
}

.admin-avatar {
  width: 84px;
  height: 84px;
  border-radius: 50%;
  background: var(--primary-gradient);
  color: white;
  font-size: 32px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.4);
  border: 3px solid white;
  transition: var(--transition-smooth);
}

.admin-avatar:hover {
  transform: scale(1.05) rotate(5deg);
}

.admin-info-text {
  flex: 1;
}

.admin-greeting {
  font-size: 14px;
  color: #667eea;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.admin-name {
  font-size: 28px;
  font-weight: 800;
  color: #1a202c;
  margin-bottom: 4px;
  line-height: 1.2;
}

.admin-role {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
  border-radius: 50px;
  font-size: 14px;
  font-weight: 700;
  color: #667eea;
  border: 1px solid rgba(102, 126, 234, 0.2);
}

/* ===== STATISTICS CARDS ===== */
.admin-stats {
  max-width: 1200px;
  margin: 0 auto 60px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
  padding: 0 20px;
}

.admin-stat-card {
  background: white;
  border-radius: var(--border-radius-card);
  padding: 30px 24px;
  text-align: center;
  box-shadow: var(--card-shadow);
  transition: var(--transition-smooth);
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.admin-stat-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: var(--primary-gradient);
  border-radius: 4px 4px 0 0;
}

.admin-stat-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--card-shadow-hover);
}

.admin-stat-card:nth-child(2)::before { background: var(--success-gradient); }
.admin-stat-card:nth-child(3)::before { background: var(--warning-gradient); }
.admin-stat-card:nth-child(4)::before { background: var(--info-gradient); }

.admin-stat-icon {
  font-size: 36px;
  margin-bottom: 20px;
  display: inline-block;
  transform: scale(1);
  transition: transform 0.3s ease;
}

.admin-stat-card:hover .admin-stat-icon {
  transform: scale(1.1) rotate(5deg);
}

.admin-stat-value {
  font-size: 32px;
  font-weight: 900;
  margin: 12px 0;
  color: #1a202c;
  line-height: 1;
}

.admin-stat-label {
  font-size: 15px;
  color: #64748b;
  font-weight: 500;
  letter-spacing: 0.5px;
}

/* ===== DASHBOARD GRID ===== */
.dashboard-grid {
  max-width: 1300px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 30px;
}

.dashboard-card {
  background: white;
  border-radius: var(--border-radius-card);
  padding: 32px;
  box-shadow: var(--card-shadow);
  transition: var(--transition-smooth);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border: 1px solid #f1f5f9;
  position: relative;
  overflow: hidden;
}

.dashboard-card::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 100%;
  background: linear-gradient(to bottom, transparent, rgba(102, 126, 234, 0.03));
  pointer-events: none;
}

.dashboard-card:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow: var(--card-shadow-hover);
  border-color: #e2e8f0;
}

.dashboard-card-header {
  display: flex;
  gap: 20px;
  margin-bottom: 24px;
  align-items: flex-start;
}

.dashboard-card-icon {
  width: 64px;
  height: 64px;
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  flex-shrink: 0;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  transition: var(--transition-smooth);
}

.dashboard-card:hover .dashboard-card-icon {
  transform: scale(1.1) rotate(5deg);
}

.dashboard-card-title {
  font-size: 20px;
  font-weight: 800;
  color: #1a202c;
  margin-bottom: 8px;
  line-height: 1.3;
}

.dashboard-card-subtitle {
  font-size: 14px;
  color: #64748b;
  line-height: 1.5;
}

.dashboard-card-list {
  list-style: none;
  padding: 0;
  margin: 0 0 28px 0;
  flex-grow: 1;
}

.dashboard-card-list li {
  font-size: 14.5px;
  margin-bottom: 12px;
  color: #475569;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 0;
  transition: transform 0.2s ease;
}

.dashboard-card-list li:hover {
  transform: translateX(5px);
  color: #334155;
}

.dashboard-card-list li::before {
  content: '→';
  color: #667eea;
  font-weight: bold;
}

.dashboard-card-action {
  margin-top: auto;
}

.dashboard-card-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px 24px;
  border-radius: var(--border-radius-btn);
  background: var(--primary-gradient);
  color: white;
  border: none;
  cursor: pointer;
  text-decoration: none;
  font-weight: 700;
  font-size: 15px;
  transition: var(--transition-smooth);
  width: 100%;
  position: relative;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.3);
}

.dashboard-card-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: left 0.6s ease;
}

.dashboard-card-btn:hover::before {
  left: 100%;
}

.dashboard-card-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 32px rgba(102, 126, 234, 0.4);
}

/* ===== QUICK ACTIONS ===== */
.quick-actions {
  max-width: 900px;
  margin: 60px auto 0;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
  padding: 0 20px;
}

.btn-action {
  padding: 16px 28px;
  border-radius: var(--border-radius-btn);
  font-weight: 700;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  transition: var(--transition-smooth);
  position: relative;
  overflow: hidden;
  min-width: 200px;
  justify-content: center;
  box-shadow: 0 8px 20px rgba(0,0,0,0.1);
}

.btn-action::after {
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

.btn-action:focus:not(:active)::after {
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

.btn-action.primary {
  background: var(--primary-gradient);
  color: white;
}

.btn-action.secondary {
  background: var(--secondary-gradient);
  color: white;
}

.btn-action.danger {
  background: var(--danger-gradient);
  color: white;
}

.btn-action:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 15px 35px rgba(0,0,0,0.15);
}

/* ===== SYSTEM INFO ===== */
.system-info {
  max-width: 1200px;
  margin: 80px auto 0;
  background: white;
  border-radius: var(--border-radius-card);
  padding: 40px;
  box-shadow: var(--card-shadow);
  position: relative;
  overflow: hidden;
  border: 1px solid #f1f5f9;
}

.system-info::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #667eea, #4caf50, #e53935, #2196f3);
  border-radius: 4px 4px 0 0;
}

.system-info-title {
  font-size: 24px;
  font-weight: 900;
  margin-bottom: 32px;
  color: #1a202c;
  display: flex;
  align-items: center;
  gap: 12px;
}

.system-info-title span {
  background: var(--primary-gradient);
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: white;
  box-shadow: 0 6px 16px rgba(102, 126, 234, 0.3);
}

.system-info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 28px;
}

.system-info-item {
  display: flex;
  gap: 18px;
  padding: 20px;
  background: #f8fafc;
  border-radius: 16px;
  transition: var(--transition-smooth);
  border: 1px solid transparent;
}

.system-info-item:hover {
  background: white;
  border-color: #e2e8f0;
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.06);
}

.system-info-icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
  background: var(--primary-gradient);
  color: white;
  box-shadow: 0 6px 16px rgba(102, 126, 234, 0.3);
}

.system-info-item:nth-child(2) .system-info-icon { background: var(--success-gradient); }
.system-info-item:nth-child(3) .system-info-icon { background: var(--warning-gradient); }
.system-info-item:nth-child(4) .system-info-icon { background: var(--info-gradient); }

.system-info-content h4 {
  margin: 0;
  font-size: 17px;
  font-weight: 800;
  color: #1a202c;
  margin-bottom: 6px;
}

.system-info-content p {
  margin: 0;
  font-size: 14px;
  color: #64748b;
  line-height: 1.5;
}

/* ===== RESPONSIVE DESIGN ===== */
@media (max-width: 768px) {
  .admin-hero-title {
    font-size: 32px;
  }
  
  .admin-hero-subtitle {
    font-size: 16px;
  }
  
  .admin-welcome {
    flex-direction: column;
    text-align: center;
    gap: 20px;
  }
  
  .admin-stats {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .dashboard-grid {
    grid-template-columns: 1fr;
  }
  
  .quick-actions {
    flex-direction: column;
    align-items: stretch;
  }
  
  .btn-action {
    min-width: auto;
    width: 100%;
  }
}

@media (max-width: 480px) {
  .admin-stats {
    grid-template-columns: 1fr;
  }
  
  .system-info-grid {
    grid-template-columns: 1fr;
  }
}

/* ===== ANIMATIONS ===== */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.admin-stat-card, .dashboard-card, .system-info-item {
  animation: fadeInUp 0.6s ease-out forwards;
  opacity: 0;
}

.admin-stat-card:nth-child(1) { animation-delay: 0.1s; }
.admin-stat-card:nth-child(2) { animation-delay: 0.2s; }
.admin-stat-card:nth-child(3) { animation-delay: 0.3s; }
.admin-stat-card:nth-child(4) { animation-delay: 0.4s; }

.dashboard-card:nth-child(1) { animation-delay: 0.5s; }
.dashboard-card:nth-child(2) { animation-delay: 0.6s; }
.dashboard-card:nth-child(3) { animation-delay: 0.7s; }
.dashboard-card:nth-child(4) { animation-delay: 0.8s; }
.dashboard-card:nth-child(5) { animation-delay: 0.9s; }
.dashboard-card:nth-child(6) { animation-delay: 1s; }

.system-info-item:nth-child(1) { animation-delay: 1.1s; }
.system-info-item:nth-child(2) { animation-delay: 1.2s; }
.system-info-item:nth-child(3) { animation-delay: 1.3s; }
.system-info-item:nth-child(4) { animation-delay: 1.4s; }
`;

function AdminHomePage({ onLogout }) {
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

  // Statistics data
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    activeUsers: 0
  });

  // Loading state
  const [isLoading, setIsLoading] = useState(true);
  const [statsError, setStatsError] = useState("");

  // Load statistics from APIs
  const loadStatistics = async () => {
    setIsLoading(true);
    setStatsError("");

    try {
      // Load all statistics in parallel
      const [productsRes, ordersRes, revenueRes, usersRes] = await Promise.allSettled([
        fetchProducts(),
        fetchAllOrders({ page_size: 1 }), // Chỉ cần total count
        fetchRevenueStats(), // Lấy tổng doanh thu
        fetchUsers(),
      ]);

      // Process products
      let totalProducts = 0;
      if (productsRes.status === "fulfilled") {
        const payload = productsRes.value.data?.data ?? productsRes.value.data;
        const products = Array.isArray(payload) ? payload : payload.items ?? [];
        totalProducts = products.length;
      }

      // Process orders
      let totalOrders = 0;
      if (ordersRes.status === "fulfilled") {
        const payload = ordersRes.value.data?.data ?? ordersRes.value.data;
        totalOrders = payload?.total ?? 0;
      }

      // Process revenue
      let totalRevenue = 0;
      if (revenueRes.status === "fulfilled") {
        try {
          // Response structure from apiGet: { status: "success", message: "...", data: { total_revenue: ..., by_date: [...] } }
          const res = revenueRes.value;
          // apiGet trả về response object, có thể có structure: { status, message, data } hoặc trực tiếp là data
          const payload = res.data?.data ?? res.data ?? res;
          
          // total_revenue có thể là Decimal từ Django (string hoặc number), cần convert
          const revenueValue = payload?.total_revenue;
          
          if (revenueValue !== null && revenueValue !== undefined) {
            totalRevenue = typeof revenueValue === 'string' 
              ? parseFloat(revenueValue) 
              : Number(revenueValue);
            
            // Đảm bảo không phải NaN
            if (isNaN(totalRevenue)) {
              totalRevenue = 0;
            }
          }
        } catch (err) {
          console.error("Error processing revenue data:", err);
          totalRevenue = 0;
        }
      } else {
        console.error("Revenue API failed:", revenueRes.reason);
      }

      // Process users
      let activeUsers = 0;
      if (usersRes.status === "fulfilled") {
        const payload = usersRes.value.data?.data ?? usersRes.value.data;
        const users = Array.isArray(payload) ? payload : [];
        activeUsers = users.length;
      }

      setStats({
        totalProducts,
        totalOrders,
        totalRevenue,
        activeUsers,
      });
    } catch (err) {
      console.error("Error loading statistics:", err);
      setStatsError("Không thể tải thống kê. Vui lòng thử lại sau.");
      // Set default values on error
      setStats({
        totalProducts: 0,
        totalOrders: 0,
        totalRevenue: 0,
        activeUsers: 0,
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!user) {
      navigate("/login", { replace: true });
      return;
    }
    if (user.role !== "admin") {
      navigate("/user", { replace: true });
      return;
    }

    // Load real statistics
    loadStatistics();
  }, [user, navigate]);

  if (!user || user.role !== "admin") {
    return null;
  }

  const handleLogoutClick = () => {
    if (onLogout) onLogout();
  };

  const formatCurrency = (value) => {
    return value.toLocaleString('vi-VN') + ' đ';
  };

  const formatCompactCurrency = (value) => {
    if (value >= 1000000000) {
      return (value / 1000000000).toFixed(1) + ' tỷ';
    } else if (value >= 1000000) {
      return (value / 1000000).toFixed(1) + ' triệu';
    }
    return formatCurrency(value);
  };

  return (
    <div className="admin-home-page">
      <style>{adminHomeStyles}</style>

      {/* ANIMATED BACKGROUND */}
      <div className="animated-background">
        <div className="background-grid"></div>
      </div>

      {/* FLOATING ELEMENTS ENHANCED */}
      <div className="floating-elements">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="floating-element"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              fontSize: `${24 + (i % 5) * 8}px`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${20 + (i % 15)}s`,
              opacity: `${0.2 + (i % 4) * 0.1}`,
              transform: `rotate(${i * 36}deg)`
            }}
          >
            {['🍎', '🍊', '🍌', '🍇', '🍓', '🥝', '🍍', '🥭', '🍈', '🍒', '🥑', '🍉', '🍑', '🍐', '🫐', '🍋', '🥥', '🌰', '🥭', '🍅'][i % 20]}
          </div>
        ))}
      </div>

      {/* HERO SECTION */}
      <div className="admin-hero">
        <div className="admin-hero-content">
          <h1 className="admin-hero-title">BẢNG ĐIỀU KHIỂN QUẢN TRỊ</h1>
          <p className="admin-hero-subtitle">
            🚀 Tổng quan & Quản lý toàn diện hệ thống Fruit Store với giao diện admin mạnh mẽ
          </p>
        </div>
      </div>

      {/* ADMIN INFO CARD */}
      <div className="admin-info-card">
        <div className="admin-welcome">
          <div className="admin-avatar">
            {user.username?.[0]?.toUpperCase() || "A"}
          </div>
          <div className="admin-info-text">
            <div className="admin-greeting">
              <span>✨</span> CHÀO MỪNG TRỞ LẠI
            </div>
            <div className="admin-name">{user.username}</div>
            <span className="admin-role">👑 SUPER ADMINISTRATOR</span>
          </div>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="admin-stats">
        <div className="admin-stat-card">
          <div className="admin-stat-icon">📦</div>
          <div className="admin-stat-value">
            {isLoading ? '...' : stats.totalProducts}
          </div>
          <span className="admin-stat-label">Tổng Sản phẩm</span>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-icon">📋</div>
          <div className="admin-stat-value">
            {isLoading ? '...' : stats.totalOrders}
          </div>
          <span className="admin-stat-label">Đơn hàng</span>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-icon">💰</div>
          <div className="admin-stat-value">
            {isLoading ? '...' : formatCompactCurrency(stats.totalRevenue)}
          </div>
          <span className="admin-stat-label">Doanh thu</span>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-icon">👥</div>
          <div className="admin-stat-value">
            {isLoading ? '...' : stats.activeUsers}
          </div>
          <span className="admin-stat-label">Người dùng</span>
        </div>
      </div>

      {/* Error message if stats fail to load */}
      {statsError && (
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto 20px',
          padding: '12px 20px',
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          borderRadius: '12px',
          color: '#ef4444',
          fontSize: '14px',
          textAlign: 'center'
        }}>
          ⚠️ {statsError}
        </div>
      )}

      {/* DASHBOARD GRID */}
      <div className="dashboard-grid">
        {/* PRODUCT MANAGEMENT */}
        <div className="dashboard-card">
          <div className="dashboard-card-header">
            <div className="dashboard-card-icon" style={{background: 'linear-gradient(135deg, #667eea, #764ba2)'}}>
              📦
            </div>
            <div>
              <h3 className="dashboard-card-title">Quản lý Sản phẩm</h3>
              <p className="dashboard-card-subtitle">Thêm, sửa, xóa và phân loại sản phẩm</p>
            </div>
          </div>
          <ul className="dashboard-card-list">
            <li>🎯 Danh sách tất cả sản phẩm</li>
            <li>✨ Thêm sản phẩm mới</li>
            <li>🛠️ Chỉnh sửa thông tin sản phẩm</li>
            <li>📂 Quản lý danh mục</li>
          </ul>
          <div className="dashboard-card-action">
            <Link to="/admin/products" className="dashboard-card-btn">
              <span>🚀</span> Truy cập ngay
            </Link>
          </div>
        </div>

        {/* INVENTORY MANAGEMENT */}
        <div className="dashboard-card">
          <div className="dashboard-card-header">
            <div className="dashboard-card-icon" style={{background: 'linear-gradient(135deg, #4caf50, #2e7d32)'}}>
              🏭
            </div>
            <div>
              <h3 className="dashboard-card-title">Quản lý Kho hàng</h3>
              <p className="dashboard-card-subtitle">Theo dõi và điều chỉnh tồn kho</p>
            </div>
          </div>
          <ul className="dashboard-card-list">
            <li>📊 Xem tồn kho theo sản phẩm</li>
            <li>🔄 Cập nhật số lượng tồn kho</li>
            <li>📈 Theo dõi nhập/xuất hàng</li>
            <li>⚠️ Cảnh báo hết hàng</li>
          </ul>
          <div className="dashboard-card-action">
            <Link to="/admin/inventory" className="dashboard-card-btn">
              <span>⚡</span> Truy cập ngay
            </Link>
          </div>
        </div>

        {/* ANALYTICS & REPORTS */}
        <div className="dashboard-card">
          <div className="dashboard-card-header">
            <div className="dashboard-card-icon" style={{background: 'linear-gradient(135deg, #ff9800, #f57c00)'}}>
              📈
            </div>
            <div>
              <h3 className="dashboard-card-title">Phân tích & Báo cáo</h3>
              <p className="dashboard-card-subtitle">Thống kê và báo cáo doanh thu</p>
            </div>
          </div>
          <ul className="dashboard-card-list">
            <li>💹 Thống kê doanh thu theo thời gian</li>
            <li>🏆 Báo cáo sản phẩm bán chạy</li>
            <li>📊 Phân tích hiệu suất kinh doanh</li>
            <li>📄 Xuất báo cáo PDF/Excel</li>
          </ul>
          <div className="dashboard-card-action">
            <Link to="/admin/reports/revenue" className="dashboard-card-btn">
              <span>🎯</span> Xem báo cáo
            </Link>
          </div>
        </div>

        {/* TOP PRODUCTS */}
        <div className="dashboard-card">
          <div className="dashboard-card-header">
            <div className="dashboard-card-icon" style={{background: 'linear-gradient(135deg, #e53935, #c62828)'}}>
              🏆
            </div>
            <div>
              <h3 className="dashboard-card-title">Sản phẩm Bán chạy</h3>
              <p className="dashboard-card-subtitle">Top sản phẩm theo doanh thu</p>
            </div>
          </div>
          <ul className="dashboard-card-list">
            <li>🔥 Top 10 sản phẩm bán chạy</li>
            <li>💰 Phân tích theo doanh thu</li>
            <li>📊 So sánh hiệu suất sản phẩm</li>
            <li>📈 Xu hướng bán hàng</li>
          </ul>
          <div className="dashboard-card-action">
            <Link to="/admin/reports/top-products" className="dashboard-card-btn">
              <span>💎</span> Xem top sản phẩm
            </Link>
          </div>
        </div>

        {/* ORDER MANAGEMENT */}
        <div className="dashboard-card">
          <div className="dashboard-card-header">
            <div className="dashboard-card-icon" style={{background: 'linear-gradient(135deg, #2196f3, #1976d2)'}}>
              📋
            </div>
            <div>
              <h3 className="dashboard-card-title">Quản lý Đơn hàng</h3>
              <p className="dashboard-card-subtitle">Xử lý và theo dõi đơn hàng</p>
            </div>
          </div>
          <ul className="dashboard-card-list">
            <li>📋 Danh sách tất cả đơn hàng</li>
            <li>🔄 Cập nhật trạng thái đơn hàng</li>
            <li>🔍 Xem chi tiết đơn hàng</li>
            <li>🔄 Quản lý hoàn trả/đổi trả</li>
          </ul>
          <div className="dashboard-card-action">
            <button 
              className="dashboard-card-btn" 
              onClick={() => navigate('/admin/orders')}
              style={{background: 'linear-gradient(135deg, #2196f3, #1976d2)'}}
            >
              <span>⚡</span> Truy cập ngay
            </button>
          </div>
        </div>

        {/* USER MANAGEMENT */}
        <div className="dashboard-card">
          <div className="dashboard-card-header">
            <div className="dashboard-card-icon" style={{background: 'linear-gradient(135deg, #9c27b0, #7b1fa2)'}}>
              👥
            </div>
            <div>
              <h3 className="dashboard-card-title">Quản lý Người dùng</h3>
              <p className="dashboard-card-subtitle">Quản lý tài khoản nhân viên</p>
            </div>
          </div>
          <ul className="dashboard-card-list">
            <li>👨‍💼 Danh sách tài khoản nhân viên</li>
            <li>➕ Thêm/xóa người dùng</li>
            <li>🔐 Phân quyền truy cập</li>
            <li>📊 Theo dõi hoạt động</li>
          </ul>
          <div className="dashboard-card-action">
            <button 
              className="dashboard-card-btn" 
              onClick={() => navigate('/admin/users')}
              style={{background: 'linear-gradient(135deg, #9c27b0, #7b1fa2)'}}
            >
              <span>🚀</span> Quản lý người dùng
            </button>
          </div>
        </div>
      </div>

      {/* QUICK ACTIONS */}
      <div className="quick-actions">
        <button className="btn-action primary" onClick={() => navigate('/admin/products/new')}>
          <span>➕</span> Thêm Sản phẩm Mới
        </button>
        <button className="btn-action secondary" onClick={() => navigate('/admin/reports/revenue')}>
          <span>📊</span> Xem Báo cáo Doanh thu
        </button>
        <button className="btn-action primary" onClick={() => navigate('/admin/settings')}>
          <span>⚙️</span> Cài đặt Hệ thống
        </button>
        <button className="btn-action danger" onClick={handleLogoutClick}>
          <span>🚪</span> Đăng xuất
        </button>
      </div>

      {/* SYSTEM INFO */}
      <div className="system-info">
        <h3 className="system-info-title">
          <span>⚙️</span> THÔNG TIN HỆ THỐNG
        </h3>
        <div className="system-info-grid">
          <div className="system-info-item">
            <div className="system-info-icon">🏪</div>
            <div className="system-info-content">
              <h4>Fruit Store SOA</h4>
              <p>Hệ thống quản lý cửa hàng trái cây với kiến trúc Microservices hiện đại</p>
            </div>
          </div>
          <div className="system-info-item">
            <div className="system-info-icon">📱</div>
            <div className="system-info-content">
              <h4>Phiên bản 2.0.0</h4>
              <p>Hệ thống đã được nâng cấp với giao diện admin hoàn toàn mới</p>
            </div>
          </div>
          <div className="system-info-item">
            <div className="system-info-icon">🛠️</div>
            <div className="system-info-content">
              <h4>Các dịch vụ chính</h4>
              <p>Product, Inventory, Order, User, Authentication Services</p>
            </div>
          </div>
          <div className="system-info-item">
            <div className="system-info-icon">👨‍💼</div>
            <div className="system-info-content">
              <h4>Quyền hạn Admin</h4>
              <p>Toàn quyền quản lý hệ thống, cấu hình và phân tích dữ liệu</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminHomePage;