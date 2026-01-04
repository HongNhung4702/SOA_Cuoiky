// src/pages/UserHomePage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

const userHomeStyles = `
/* ===== BASE & VARIABLES ===== */
:root {
  --gradient-primary: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --gradient-success: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
  --gradient-info: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  --gradient-warning: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  --gradient-danger: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  --gradient-purple: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  --gradient-pink: linear-gradient(135deg, #ec4899 0%, #db2777 100%);
  --gradient-cyan: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%);
  
  --color-dark: #1e293b;
  --color-light: #f8fafc;
  --color-border: rgba(226, 232, 240, 0.5);
  --shadow-soft: 0 4px 20px rgba(0, 0, 0, 0.06);
  --shadow-hard: 0 12px 40px rgba(0, 0, 0, 0.12);
  --shadow-glow: 0 0 30px rgba(102, 126, 234, 0.15);
  
  --radius-sm: 12px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-xl: 32px;
  
  --transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  --transition-slow: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.user-home-page {
  font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
  color: var(--color-dark);
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
}

.page-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px 60px;
  position: relative;
}

/* ===== BACKGROUND DECORATIONS ===== */
.page-container::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 400px;
  background: linear-gradient(135deg, 
    rgba(102, 126, 234, 0.03) 0%, 
    rgba(118, 75, 162, 0.03) 30%, 
    rgba(59, 130, 246, 0.02) 70%,
    rgba(34, 197, 94, 0.01) 100%
  );
  z-index: -2;
  pointer-events: none;
}

.page-container::after {
  content: '';
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 300px;
  background: radial-gradient(
    ellipse at center,
    rgba(245, 158, 11, 0.03) 0%,
    transparent 70%
  );
  z-index: -2;
  pointer-events: none;
}

/* Floating gradient orbs */
.floating-orb {
  position: fixed;
  border-radius: 50%;
  filter: blur(40px);
  opacity: 0.15;
  z-index: -1;
  pointer-events: none;
  animation: floatOrb 20s ease-in-out infinite;
}

.floating-orb:nth-child(1) {
  width: 400px;
  height: 400px;
  background: var(--gradient-primary);
  top: -100px;
  right: -100px;
  animation-delay: 0s;
}

.floating-orb:nth-child(2) {
  width: 300px;
  height: 300px;
  background: var(--gradient-success);
  bottom: -50px;
  left: -50px;
  animation-delay: 5s;
}

.floating-orb:nth-child(3) {
  width: 200px;
  height: 200px;
  background: var(--gradient-warning);
  top: 50%;
  left: 10%;
  animation-delay: 10s;
}

@keyframes floatOrb {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(30px, -30px) scale(1.1);
  }
  66% {
    transform: translate(-20px, 20px) scale(0.9);
  }
}

/* ===== HERO SECTION ===== */
.user-hero {
  padding: 60px 0 40px;
  position: relative;
  overflow: hidden;
  margin-bottom: 40px;
}

.user-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--gradient-primary);
  clip-path: polygon(0 0, 100% 0, 100% 85%, 0 100%);
  z-index: -1;
}

.user-hero::after {
  content: '';
  position: absolute;
  inset: 0;
  background: 
    radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 2px, transparent 2px),
    radial-gradient(circle at 40% 20%, rgba(255,255,255,0.1) 2px, transparent 2px),
    radial-gradient(circle at 60% 60%, rgba(255,255,255,0.1) 2px, transparent 2px),
    radial-gradient(circle at 80% 40%, rgba(255,255,255,0.1) 2px, transparent 2px);
  background-size: 50px 50px;
  z-index: -1;
  opacity: 0.3;
}

.user-hero-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  position: relative;
  z-index: 2;
}

.user-hero-title {
  font-size: clamp(32px, 5vw, 48px);
  font-weight: 900;
  margin-bottom: 12px;
  color: white;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  line-height: 1.2;
  letter-spacing: -0.5px;
  background: linear-gradient(to right, #ffffff, #e2e8f0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: titleGlow 3s ease-in-out infinite;
}

@keyframes titleGlow {
  0%, 100% {
    opacity: 1;
    filter: drop-shadow(0 4px 20px rgba(255, 255, 255, 0.3));
  }
  50% {
    opacity: 0.9;
    filter: drop-shadow(0 4px 30px rgba(255, 255, 255, 0.5));
  }
}

.user-hero-subtitle {
  font-size: clamp(16px, 2vw, 20px);
  color: rgba(255, 255, 255, 0.9);
  max-width: 600px;
  line-height: 1.6;
  margin-bottom: 30px;
  font-weight: 400;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

/* ===== USER INFO CARD ===== */
.user-info-card {
  max-width: 1200px;
  margin: -40px auto 50px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: var(--radius-xl);
  padding: 30px;
  box-shadow: var(--shadow-hard);
  border: 1px solid rgba(255, 255, 255, 0.2);
  position: relative;
  z-index: 3;
}

.user-info-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: var(--radius-xl);
  padding: 2px;
  background: linear-gradient(135deg, 
    rgba(102, 126, 234, 0.3), 
    rgba(118, 75, 162, 0.3),
    rgba(59, 130, 246, 0.3)
  );
  -webkit-mask: 
    linear-gradient(#fff 0 0) content-box, 
    linear-gradient(#fff 0 0);
  mask: 
    linear-gradient(#fff 0 0) content-box, 
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}

.user-info-header {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 30px;
}

.user-avatar-large {
  width: 80px;
  height: 80px;
  border-radius: var(--radius-lg);
  background: var(--gradient-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  font-weight: 800;
  color: white;
  box-shadow: 0 12px 32px rgba(102, 126, 234, 0.4);
  position: relative;
  overflow: hidden;
}

.user-avatar-large::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(45deg, transparent, rgba(255,255,255,0.2), transparent);
  animation: shine 3s ease-in-out infinite;
}

@keyframes shine {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

.user-info-text h2 {
  font-size: 28px;
  font-weight: 800;
  margin-bottom: 8px;
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.user-info-text p {
  color: #64748b;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.user-stat-item {
  text-align: center;
  padding: 20px;
  background: var(--color-light);
  border-radius: var(--radius-md);
  transition: var(--transition);
  position: relative;
  overflow: hidden;
}

.user-stat-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: var(--gradient-primary);
  opacity: 0;
  transition: var(--transition);
}

.user-stat-item:hover::before {
  opacity: 1;
}

.user-stat-item:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-glow);
}

.user-stat-value {
  font-size: 32px;
  font-weight: 800;
  margin-bottom: 8px;
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.user-stat-label {
  font-size: 12px;
  color: #64748b;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* ===== DASHBOARD GRID ===== */
.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 28px;
  margin-bottom: 50px;
}

/* ===== DASHBOARD CARD ===== */
.dashboard-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: var(--radius-lg);
  padding: 28px;
  box-shadow: var(--shadow-soft);
  border: 1px solid var(--color-border);
  transition: var(--transition);
  position: relative;
  overflow: hidden;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.dashboard-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, 
    rgba(102, 126, 234, 0.05), 
    rgba(118, 75, 162, 0.05)
  );
  opacity: 0;
  transition: var(--transition);
}

.dashboard-card:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow: var(--shadow-hard);
  border-color: transparent;
}

.dashboard-card:hover::before {
  opacity: 1;
}

.dashboard-card-header {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  align-items: flex-start;
}

.dashboard-card-icon {
  width: 60px;
  height: 60px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  color: white;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  flex-shrink: 0;
  position: relative;
  overflow: hidden;
}

.dashboard-card-icon::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(45deg, transparent, rgba(255,255,255,0.3), transparent);
  animation: shine 3s ease-in-out infinite;
}

.sales { background: var(--gradient-success); }
.products { background: var(--gradient-info); }
.history { background: var(--gradient-warning); }
.orders { background: var(--gradient-purple); }

.dashboard-card-title {
  font-size: 20px;
  font-weight: 800;
  margin-bottom: 6px;
  color: var(--color-dark);
}

.dashboard-card-subtitle {
  font-size: 13px;
  color: #64748b;
  font-weight: 500;
  line-height: 1.4;
}

/* ===== CARD LIST ===== */
.dashboard-card-list {
  list-style: none;
  padding: 0;
  margin: 0 0 24px;
  flex: 1;
}

.dashboard-card-list li {
  font-size: 14px;
  margin-bottom: 10px;
  color: #475569;
  padding-left: 24px;
  position: relative;
  line-height: 1.5;
}

.dashboard-card-list li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #22c55e;
  font-weight: bold;
}

/* ===== CARD BUTTON ===== */
.dashboard-card-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: var(--gradient-primary);
  color: white;
  padding: 14px 24px;
  border-radius: var(--radius-md);
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  transition: var(--transition);
  border: none;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  z-index: 1;
}

.dashboard-card-btn::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #5a6fd8, #6b48a2);
  opacity: 0;
  transition: var(--transition);
  z-index: -1;
}

.dashboard-card-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 28px rgba(102, 126, 234, 0.4);
}

.dashboard-card-btn:hover::before {
  opacity: 1;
}

.dashboard-card-btn span {
  font-size: 18px;
  transition: transform 0.3s ease;
}

.dashboard-card-btn:hover span {
  transform: scale(1.2) rotate(10deg);
}

/* ===== QUICK ACTIONS ===== */
.quick-actions {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
  margin-bottom: 50px;
}

.btn-action {
  padding: 20px;
  border-radius: var(--radius-lg);
  font-size: 16px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  transition: var(--transition);
  position: relative;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
}

.btn-action::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(45deg, transparent, rgba(255,255,255,0.2), transparent);
  transform: translateX(-100%);
  transition: transform 0.6s ease;
}

.btn-action:hover::before {
  transform: translateX(100%);
}

.btn-action:hover {
  transform: translateY(-5px);
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.3);
}

.btn-action span {
  font-size: 24px;
  transition: transform 0.3s ease;
}

.btn-action:hover span {
  transform: scale(1.3);
}

.primary { background: var(--gradient-success); }
.secondary { background: var(--gradient-info); }
.danger { background: var(--gradient-danger); }

/* ===== TODAY'S TASKS ===== */
.today-tasks {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: var(--radius-lg);
  padding: 32px;
  box-shadow: var(--shadow-soft);
  border: 1px solid var(--color-border);
}

.today-tasks-title {
  font-size: 24px;
  font-weight: 800;
  margin-bottom: 24px;
  color: var(--color-dark);
  display: flex;
  align-items: center;
  gap: 12px;
}

.today-tasks-title span {
  background: var(--gradient-warning);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
}

.tasks-list {
  display: grid;
  gap: 16px;
}

.task-item {
  background: var(--color-light);
  border-radius: var(--radius-md);
  padding: 20px;
  display: flex;
  gap: 20px;
  align-items: center;
  transition: var(--transition);
  cursor: pointer;
  position: relative;
  overflow: hidden;
  border: 2px solid transparent;
}

.task-item::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: var(--gradient-warning);
  opacity: 0;
  transition: var(--transition);
}

.task-item:hover::before {
  opacity: 1;
}

.task-item:hover {
  transform: translateX(10px);
  box-shadow: var(--shadow-soft);
  border-color: rgba(245, 158, 11, 0.2);
}

.task-item.completed {
  opacity: 0.7;
  background: linear-gradient(135deg, #f8fafc, #f1f5f9);
}

.task-checkbox {
  width: 22px;
  height: 22px;
  border: 2px solid #94a3b8;
  border-radius: 6px;
  flex-shrink: 0;
  position: relative;
  transition: var(--transition);
}

.task-item:hover .task-checkbox {
  border-color: var(--gradient-warning);
}

.task-item.completed .task-checkbox {
  background: var(--gradient-success);
  border-color: transparent;
}

.task-item.completed .task-checkbox::after {
  content: '✓';
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 14px;
}

.task-icon {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-sm);
  background: rgba(245, 158, 11, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: #f59e0b;
  flex-shrink: 0;
  transition: var(--transition);
}

.task-item:hover .task-icon {
  transform: scale(1.1) rotate(5deg);
  background: rgba(245, 158, 11, 0.2);
}

.task-content {
  flex: 1;
}

.task-content h4 {
  margin: 0 0 6px;
  font-size: 16px;
  font-weight: 700;
  color: var(--color-dark);
  transition: var(--transition);
}

.task-item.completed .task-content h4 {
  text-decoration: line-through;
  color: #94a3b8;
}

.task-content p {
  margin: 0;
  font-size: 13px;
  color: #64748b;
  line-height: 1.4;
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

.dashboard-card,
.btn-action,
.task-item {
  animation: fadeInUp 0.6s ease-out forwards;
  opacity: 0;
}

.dashboard-card:nth-child(1) { animation-delay: 0.1s; }
.dashboard-card:nth-child(2) { animation-delay: 0.2s; }
.dashboard-card:nth-child(3) { animation-delay: 0.3s; }
.dashboard-card:nth-child(4) { animation-delay: 0.4s; }
.btn-action:nth-child(1) { animation-delay: 0.5s; }
.btn-action:nth-child(2) { animation-delay: 0.6s; }
.btn-action:nth-child(3) { animation-delay: 0.7s; }
.task-item:nth-child(1) { animation-delay: 0.8s; }
.task-item:nth-child(2) { animation-delay: 0.9s; }
.task-item:nth-child(3) { animation-delay: 1s; }
.task-item:nth-child(4) { animation-delay: 1.1s; }

/* ===== RESPONSIVE ===== */
@media (max-width: 768px) {
  .dashboard-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .quick-actions {
    grid-template-columns: 1fr;
  }
  
  .user-info-card {
    padding: 20px;
    margin: -20px auto 30px;
  }
  
  .user-info-header {
    flex-direction: column;
    text-align: center;
    gap: 16px;
  }
  
  .user-stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
}

@media (max-width: 480px) {
  .user-stats-grid {
    grid-template-columns: 1fr;
  }
  
  .dashboard-card-header {
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }
  
  .dashboard-card-icon {
    margin: 0 auto;
  }
}
`;

function UserHomePage({ onLogout }) {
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

  // Mock data for employee statistics
  const [stats, setStats] = useState({
    todayOrders: 0,
    totalSales: 0,
    productsAvailable: 0,
    customerSatisfaction: 0
  });

  // Today's tasks for employee
  const [tasks, setTasks] = useState([
    { id: 1, title: "Tạo đơn hàng mới", description: "Phục vụ khách hàng và tạo đơn", completed: true },
    { id: 2, title: "Kiểm tra tồn kho", description: "Đảm bảo sản phẩm luôn có sẵn", completed: false },
    { id: 3, title: "Cập nhật trạng thái đơn hàng", description: "Theo dõi và cập nhật đơn", completed: false },
    { id: 4, title: "Xem lịch sử bán hàng", description: "Phân tích hiệu suất cá nhân", completed: false }
  ]);

  useEffect(() => {
    if (!user) {
      navigate("/login", { replace: true });
      return;
    }
    if (user.role === "admin") {
      navigate("/admin", { replace: true });
    }

    // Simulate loading stats (replace with actual API calls)
    setTimeout(() => {
      setStats({
        todayOrders: 8,
        totalSales: 24500000,
        productsAvailable: 42,
        customerSatisfaction: 95
      });
    }, 500);
  }, [user, navigate]);

  if (!user || user.role === "admin") {
    return null;
  }

  const handleLogoutClick = () => {
    if (onLogout) onLogout();
  };

  const toggleTask = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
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
    <div className="page-container user-home-page">
      <style>{userHomeStyles}</style>

      {/* HERO SECTION */}
      <div className="user-hero">
        <div className="user-hero-content">
          <h1 className="user-hero-title">Bảng Điều Khiển Nhân Viên</h1>
          <p className="user-hero-subtitle">
            Quản lý bán hàng và phục vụ khách hàng hiệu quả
          </p>
        </div>
      </div>

      {/* USER INFO CARD */}
      

      {/* DASHBOARD GRID */}
      <div className="dashboard-grid">
        {/* SALES & ORDERS */}
        <div className="dashboard-card">
          <div className="dashboard-card-header">
            <div className="dashboard-card-icon sales">🛒</div>
            <div>
              <h3 className="dashboard-card-title">Bán Hàng & Đơn Hàng</h3>
              <p className="dashboard-card-subtitle">Tạo và quản lý đơn hàng mới</p>
            </div>
          </div>
          <ul className="dashboard-card-list">
            <li>Tạo đơn hàng nhanh chóng</li>
            <li>Quét mã sản phẩm</li>
            <li>Thanh toán linh hoạt</li>
            <li>In hóa đơn điện tử</li>
          </ul>
          <div className="dashboard-card-action">
            <Link to="/user/products" className="dashboard-card-btn">
              <span>🛒</span> Bắt đầu bán hàng
            </Link>
          </div>
        </div>

        {/* PRODUCT CATALOG */}
        <div className="dashboard-card">
          <div className="dashboard-card-header">
            <div className="dashboard-card-icon products">📦</div>
            <div>
              <h3 className="dashboard-card-title">Danh mục Sản phẩm</h3>
              <p className="dashboard-card-subtitle">Xem và tìm kiếm sản phẩm</p>
            </div>
          </div>
          <ul className="dashboard-card-list">
            <li>Xem tất cả sản phẩm đang bán</li>
            <li>Kiểm tra tồn kho thời gian thực</li>
            <li>Tìm kiếm sản phẩm nhanh</li>
            <li>Xem chi tiết giá và mô tả</li>
          </ul>
          <div className="dashboard-card-action">
            <Link to="/user/products" className="dashboard-card-btn">
              <span>📦</span> Xem sản phẩm
            </Link>
          </div>
        </div>

        {/* ORDER HISTORY */}
        <div className="dashboard-card">
          <div className="dashboard-card-header">
            <div className="dashboard-card-icon history">📋</div>
            <div>
              <h3 className="dashboard-card-title">Lịch sử Đơn hàng</h3>
              <p className="dashboard-card-subtitle">Theo dõi đơn hàng đã tạo</p>
            </div>
          </div>
          <ul className="dashboard-card-list">
            <li>Xem tất cả đơn hàng của bạn</li>
            <li>Theo dõi trạng thái đơn hàng</li>
            <li>Xem chi tiết doanh thu cá nhân</li>
            <li>Xuất báo cáo cá nhân</li>
          </ul>
          <div className="dashboard-card-action">
            <button className="dashboard-card-btn" onClick={() => {
              // Navigate to products page and open history modal
              navigate('/user/products', { state: { openHistory: true } });
            }}>
              <span>📋</span> Xem lịch sử
            </button>
          </div>
        </div>

        {/* CUSTOMER SERVICE */}
        <div className="dashboard-card">
          <div className="dashboard-card-header">
            <div className="dashboard-card-icon orders">👥</div>
            <div>
              <h3 className="dashboard-card-title">Dịch vụ Khách hàng</h3>
              <p className="dashboard-card-subtitle">Quản lý thông tin khách hàng</p>
            </div>
          </div>
          <ul className="dashboard-card-list">
            <li>Thêm khách hàng mới</li>
            <li>Tìm kiếm khách hàng</li>
            <li>Xem lịch sử mua hàng</li>
            <li>Gửi thông báo/ưu đãi</li>
          </ul>
          <div className="dashboard-card-action">
            <button className="dashboard-card-btn" onClick={() => alert('Tính năng đang phát triển')}>
              <span>👥</span> Đang phát triển
            </button>
          </div>
        </div>
      </div>

      {/* QUICK ACTIONS */}
      <div className="quick-actions">
        <button className="btn-action primary" onClick={() => navigate('/user/products')}>
          <span>🛒</span> Tạo Đơn Hàng Mới
        </button>
        <button className="btn-action secondary" onClick={() => {
          // Navigate to products page and open history modal
          navigate('/user/products', { state: { openHistory: true } });
        }}>
          <span>📊</span> Xem Doanh Thu Cá Nhân
        </button>
        <button className="btn-action danger" onClick={handleLogoutClick}>
          <span>🚪</span> Đăng xuất
        </button>
      </div>

      {/* TODAY'S TASKS */}
      <div className="today-tasks">
        <h3 className="today-tasks-title">
          <span>✅</span> Công Việc Hôm Nay
        </h3>
        <div className="tasks-list">
          {tasks.map(task => (
            <div 
              key={task.id} 
              className={`task-item ${task.completed ? 'completed' : ''}`}
              onClick={() => toggleTask(task.id)}
            >
              <div className="task-checkbox"></div>
              <div className="task-icon">
                {task.id === 1 ? '🛒' : 
                 task.id === 2 ? '📦' : 
                 task.id === 3 ? '📋' : '📊'}
              </div>
              <div className="task-content">
                <h4>{task.title}</h4>
                <p>{task.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default UserHomePage;