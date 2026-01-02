// src/App.jsx
import React, { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import UserHomePage from "./pages/UserHomePage";
import AdminHomePage from "./pages/AdminHomePage";
import UserProductListPage from "./pages/UserProductListPage";
import AdminProductListPage from "./pages/AdminProductListPage";
import AdminInventoryPage from "./pages/AdminInventoryPage";
import AdminRevenueStatsPage from "./pages/AdminRevenueStatsPage";
import AdminTopProductsPage from "./pages/AdminTopProductsPage";

function AppShell() {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("user");
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLoginSuccess = (loggedUser) => {
    setUser(loggedUser);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setMobileMenuOpen(false);
    navigate("/login", { replace: true });
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    closeMobileMenu();
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileMenuOpen && !event.target.closest(".navbar")) {
        closeMobileMenu();
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [mobileMenuOpen]);

  const isActive = (path) => location.pathname === path;

  return (
    <div className="app-root">
      {/* Global Styles */}
      <style>{`
        /* ===== GLOBAL STYLES ===== */
        :root {
          --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          --success-gradient: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
          --warning-gradient: linear-gradient(135deg, #f6d365 0%, #fda085 100%);
          --primary-color: #667eea;
          --primary-dark: #5a67d8;
          --secondary-color: #764ba2;
          --text-primary: #1f2937;
          --text-secondary: #6b7280;
          --bg-primary: #ffffff;
          --bg-secondary: #f9fafb;
          --bg-card: #ffffff;
          --border-color: #e5e7eb;
          --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1);
          --shadow-md: 0 4px 20px rgba(0, 0, 0, 0.08);
          --shadow-lg: 0 10px 40px rgba(0, 0, 0, 0.12);
          --shadow-xl: 0 20px 60px rgba(0, 0, 0, 0.15);
          --radius-sm: 8px;
          --radius-md: 12px;
          --radius-lg: 16px;
          --radius-xl: 24px;
          --glass-bg: rgba(255, 255, 255, 0.9);
          --glass-border: rgba(255, 255, 255, 0.2);
          --transition-smooth: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          min-height: 100vh;
          color: var(--text-primary);
          overflow-x: hidden;
        }

        #root {
          width: 100%;
          margin: 0 auto;
        }

        .app-root {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        /* ===== NAVBAR ===== */
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 32px;
          height: 72px;
          background: var(--glass-bg);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--glass-border);
          transition: var(--transition-smooth);
          box-shadow: var(--shadow-sm);
        }

        .navbar.scrolled {
          height: 64px;
          box-shadow: var(--shadow-md);
          background: rgba(255, 255, 255, 0.95);
        }

        /* Brand Section */
        .navbar__brand {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          font-size: 20px;
          font-weight: 800;
          color: var(--text-primary);
          transition: var(--transition-smooth);
          position: relative;
          overflow: hidden;
        }

        .navbar__brand::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--primary-gradient);
          transition: width 0.3s ease;
        }

        .navbar__brand:hover::before {
          width: 100%;
        }

        .navbar__logo {
          font-size: 28px;
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--primary-gradient);
          color: white;
          border-radius: var(--radius-md);
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
          animation: bounce 2s ease-in-out infinite;
          transition: var(--transition-smooth);
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        /* Desktop Navigation Links */
        .navbar__links {
          display: flex;
          gap: 4px;
          align-items: center;
          margin: 0 32px;
          flex: 1;
          justify-content: center;
        }

        @media (max-width: 1024px) {
          .navbar__links {
            display: none;
          }
        }

        .navbar__link {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 20px;
          text-decoration: none;
          color: var(--text-secondary);
          font-weight: 600;
          font-size: 14px;
          border-radius: var(--radius-lg);
          transition: var(--transition-smooth);
          position: relative;
          overflow: hidden;
        }

        .navbar__link::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, 
            transparent, 
            rgba(102, 126, 234, 0.1), 
            transparent);
          transition: 0.5s;
        }

        .navbar__link:hover {
          color: var(--primary-color);
          background: rgba(102, 126, 234, 0.05);
          transform: translateY(-2px);
        }

        .navbar__link:hover::before {
          left: 100%;
        }

        .navbar__link.active {
          background: var(--primary-gradient);
          color: white;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        }

        .navbar__link.active:hover {
          background: linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%);
        }

        .navbar__link-icon {
          font-size: 18px;
          transition: var(--transition-smooth);
        }

        .navbar__link:hover .navbar__link-icon {
          transform: scale(1.2);
        }

        /* User Section */
        .navbar__user-section {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        /* Auth Links */
        .navbar__link-auth {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          text-decoration: none;
          font-weight: 600;
          font-size: 14px;
          border-radius: var(--radius-lg);
          transition: var(--transition-smooth);
          position: relative;
          overflow: hidden;
          color: var(--text-primary);
          background: transparent;
          border: 2px solid transparent;
        }

        .navbar__link-auth:nth-child(1) {
          background: linear-gradient(white, white) padding-box,
                    var(--primary-gradient) border-box;
          color: var(--primary-color);
        }

        .navbar__link-auth:nth-child(2) {
          background: var(--primary-gradient);
          color: white;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        }

        .navbar__link-auth:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.3);
        }

        .navbar__link-auth:nth-child(1):hover {
          background: linear-gradient(white, white) padding-box,
                    linear-gradient(135deg, #5a67d8, #6b46c1) border-box;
          color: var(--primary-dark);
        }

        .navbar__link-auth:nth-child(2):hover {
          background: linear-gradient(135deg, #5a67d8, #6b46c1);
        }

        .navbar__auth-icon {
          font-size: 16px;
        }

        /* User Badge */
        .navbar__user-badge {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 16px;
          background: rgba(255, 255, 255, 0.8);
          border-radius: var(--radius-lg);
          border: 1px solid var(--border-color);
          transition: var(--transition-smooth);
          cursor: pointer;
        }

        .navbar__user-badge:hover {
          background: white;
          box-shadow: var(--shadow-sm);
          transform: translateY(-2px);
        }

        .navbar__user-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: var(--primary-gradient);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 16px;
          box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
        }

        .navbar__user-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .navbar__user-name {
          font-weight: 600;
          font-size: 14px;
          color: var(--text-primary);
        }

        .navbar__user-role {
          font-size: 11px;
          font-weight: 700;
          color: var(--primary-color);
          background: rgba(102, 126, 234, 0.1);
          padding: 2px 8px;
          border-radius: 10px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        /* Logout Button */
        .navbar__logout {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          background: linear-gradient(135deg, #ef4444, #dc2626);
          color: white;
          border: none;
          border-radius: var(--radius-lg);
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          transition: var(--transition-smooth);
          position: relative;
          overflow: hidden;
        }

        .navbar__logout::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, 
            transparent, 
            rgba(255, 255, 255, 0.2), 
            transparent);
          transition: 0.5s;
        }

        .navbar__logout:hover {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(239, 68, 68, 0.3);
        }

        .navbar__logout:hover::before {
          left: 100%;
        }

        .navbar__logout-icon {
          font-size: 16px;
        }

        /* Mobile Toggle */
        .navbar__mobile-toggle {
          display: none;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          background: var(--primary-gradient);
          color: white;
          border: none;
          border-radius: var(--radius-md);
          font-size: 20px;
          cursor: pointer;
          transition: var(--transition-smooth);
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        }

        .navbar__mobile-toggle:hover {
          transform: rotate(90deg);
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
        }

        @media (max-width: 1024px) {
          .navbar__mobile-toggle {
            display: flex;
          }
          
          .navbar {
            padding: 0 20px;
          }
          
          .navbar__user-section {
            gap: 12px;
          }
          
          .navbar__user-badge {
            padding: 6px 12px;
          }
          
          .navbar__user-name {
            display: none;
          }
          
          .navbar__logout span:last-child {
            display: none;
          }
          
          .navbar__logout {
            padding: 10px;
          }
          
          .navbar__link-auth span:last-child {
            display: none;
          }
        }

        @media (max-width: 640px) {
          .navbar {
            height: 64px;
            padding: 0 16px;
          }
          
          .navbar__logo {
            width: 40px;
            height: 40px;
            font-size: 24px;
          }
          
          .navbar__brand span:last-child {
            font-size: 16px;
          }
        }

        /* ===== MOBILE MENU ===== */
        .navbar__mobile-menu {
          position: fixed;
          top: 72px;
          left: 0;
          right: 0;
          z-index: 999;
          background: var(--glass-bg);
          backdrop-filter: blur(30px);
          -webkit-backdrop-filter: blur(30px);
          border-bottom: 1px solid var(--glass-border);
          padding: 20px;
          transform: translateY(-100%);
          opacity: 0;
          transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1), 
                    opacity 0.3s ease;
          box-shadow: var(--shadow-lg);
          display: none;
          flex-direction: column;
          gap: 8px;
        }

        .navbar__mobile-menu.active {
          transform: translateY(0);
          opacity: 1;
        }

        @media (max-width: 1024px) {
          .navbar__mobile-menu {
            display: flex;
          }
        }

        .navbar__mobile-user {
          padding: 20px;
          background: linear-gradient(135deg, 
            rgba(102, 126, 234, 0.1), 
            rgba(118, 75, 162, 0.05));
          border-radius: var(--radius-lg);
          margin-bottom: 16px;
          border: 1px solid var(--glass-border);
        }

        .navbar__mobile-link {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 16px 20px;
          text-decoration: none;
          color: var(--text-primary);
          font-weight: 600;
          font-size: 15px;
          border-radius: var(--radius-lg);
          transition: var(--transition-smooth);
          border: 1px solid transparent;
        }

        .navbar__mobile-link:hover {
          background: rgba(102, 126, 234, 0.05);
          border-color: var(--glass-border);
          transform: translateX(8px);
        }

        .navbar__mobile-link.active {
          background: var(--primary-gradient);
          color: white;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        }

        .navbar__mobile-link.active:hover {
          background: linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%);
        }

        /* ===== MAIN CONTENT ===== */
        main {
          flex: 1;
          padding-top: 72px;
          min-height: calc(100vh - 72px);
        }

        /* ===== ANIMATIONS ===== */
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

        .fade-in {
          animation: fadeIn 0.6s ease-out;
        }

        /* ===== SCROLLBAR ===== */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }

        ::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #667eea, #764ba2);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(135deg, #5a67d8, #6b46c1);
        }

        /* ===== RESPONSIVE UTILITIES ===== */
        @media (max-width: 640px) {
          :root {
            --radius-lg: 12px;
          }
          
          .navbar__mobile-menu {
            top: 64px;
          }
          
          main {
            padding-top: 64px;
            min-height: calc(100vh - 64px);
          }
        }

        /* ===== PAGE TRANSITIONS ===== */
        .page-transition-enter {
          opacity: 0;
          transform: translateY(10px);
        }

        .page-transition-enter-active {
          opacity: 1;
          transform: translateY(0);
          transition: opacity 300ms, transform 300ms;
        }

        .page-transition-exit {
          opacity: 1;
          transform: translateY(0);
        }

        .page-transition-exit-active {
          opacity: 0;
          transform: translateY(-10px);
          transition: opacity 300ms, transform 300ms;
        }
      `}</style>

      {/* Main Content */}
      <main className="fade-in">
        <Routes>
          <Route
            path="/login"
            element={<LoginPage onLoginSuccess={handleLoginSuccess} />}
          />
          <Route path="/register" element={<RegisterPage />} />

          {/* Employee */}
          <Route
            path="/user"
            element={<UserHomePage onLogout={handleLogout} />}
          />
          <Route path="/user/products" element={<UserProductListPage />} />

          {/* Admin */}
          <Route
            path="/admin"
            element={<AdminHomePage onLogout={handleLogout} />}
          />
          <Route path="/admin/products" element={<AdminProductListPage />} />
          <Route path="/admin/inventory" element={<AdminInventoryPage />} />
          <Route
            path="/admin/reports/revenue"
            element={<AdminRevenueStatsPage />}
          />
          <Route
            path="/admin/reports/top-products"
            element={<AdminTopProductsPage />}
          />

          {/* Root: điều hướng theo role */}
          <Route
            path="/"
            element={
              user ? (
                user.role === "admin" ? (
                  <AdminHomePage onLogout={handleLogout} />
                ) : (
                  <UserHomePage onLogout={handleLogout} />
                )
              ) : (
                <LoginPage onLoginSuccess={handleLoginSuccess} />
              )
            }
          />
        </Routes>
      </main>

      {/* Fixed Navigation */}
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        {/* Brand Section */}
        <Link to="/" className="navbar__brand">
          <span className="navbar__logo">🍊</span>
          <span>Fruit Store SOA</span>
        </Link>

        {/* Desktop Navigation Links - Center */}
        <nav className="navbar__links">
          {user && (
            <>
              {user.role === "admin" ? (
                <>
                  <Link
                    className={`navbar__link ${
                      isActive("/admin") ? "active" : ""
                    }`}
                    to="/admin"
                  >
                    <span className="navbar__link-icon">📊</span>
                    <span>Dashboard</span>
                  </Link>
                  <Link
                    className={`navbar__link ${
                      isActive("/admin/products") ? "active" : ""
                    }`}
                    to="/admin/products"
                  >
                    <span className="navbar__link-icon">📦</span>
                    <span>Sản phẩm</span>
                  </Link>
                  <Link
                    className={`navbar__link ${
                      isActive("/admin/inventory") ? "active" : ""
                    }`}
                    to="/admin/inventory"
                  >
                    <span className="navbar__link-icon">🏭</span>
                    <span>Kho</span>
                  </Link>
                  <Link
                    className={`navbar__link ${
                      isActive("/admin/reports/revenue") ? "active" : ""
                    }`}
                    to="/admin/reports/revenue"
                  >
                    <span className="navbar__link-icon">💰</span>
                    <span>Doanh thu</span>
                  </Link>
                  <Link
                    className={`navbar__link ${
                      isActive("/admin/reports/top-products") ? "active" : ""
                    }`}
                    to="/admin/reports/top-products"
                  >
                    <span className="navbar__link-icon">🔥</span>
                    <span>SP bán chạy</span>
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    className={`navbar__link ${
                      isActive("/user") ? "active" : ""
                    }`}
                    to="/user"
                  >
                    <span className="navbar__link-icon">🏠</span>
                    <span>Trang chủ</span>
                  </Link>
                  <Link
                    className={`navbar__link ${
                      isActive("/user/products") ? "active" : ""
                    }`}
                    to="/user/products"
                  >
                    <span className="navbar__link-icon">📦</span>
                    <span>Sản phẩm</span>
                  </Link>
                </>
              )}
            </>
          )}
        </nav>

        {/* User Section - Right */}
        <div className="navbar__user-section">
          {!user ? (
            <>
              <Link
                className="navbar__link-auth"
                to="/login"
              >
                <span className="navbar__auth-icon">👤</span>
                <span>Đăng nhập</span>
              </Link>
              <Link
                className="navbar__link-auth"
                to="/register"
              >
                <span className="navbar__auth-icon">📝</span>
                <span>Đăng ký</span>
              </Link>
            </>
          ) : (
            <>
              <div className="navbar__user-badge">
                <span className="navbar__user-avatar">
                  {user.username?.[0]?.toUpperCase() || "U"}
                </span>
                <div className="navbar__user-meta">
                  <span className="navbar__user-name">{user.username}</span>
                  <span className="navbar__user-role">
                    {user.role === "admin" ? "QUẢN TRỊ" : "NHÂN VIÊN"}
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="navbar__logout"
                onClick={handleLogout}
              >
                <span className="navbar__logout-icon">🚪</span>
                <span>Đăng xuất</span>
              </button>
            </>
          )}

          {/* Mobile Menu Toggle */}
          <button
            className="navbar__mobile-toggle"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`navbar__mobile-menu ${
          mobileMenuOpen ? "active" : ""
        }`}
      >
        {!user ? (
          <>
            <Link
              className={`navbar__mobile-link ${
                isActive("/login") ? "active" : ""
              }`}
              to="/login"
            >
              <span className="navbar__link-icon">👤</span>
              <span>Đăng nhập</span>
            </Link>
            <Link
              className={`navbar__mobile-link ${
                isActive("/register") ? "active" : ""
              }`}
              to="/register"
            >
              <span className="navbar__link-icon">📝</span>
              <span>Đăng ký</span>
            </Link>
          </>
        ) : (
          <>
            <div className="navbar__mobile-user">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  marginBottom: "16px",
                }}
              >
                <span
                  className="navbar__user-avatar"
                  style={{
                    width: "52px",
                    height: "52px",
                    fontSize: "20px",
                    background: "var(--primary-gradient)",
                    boxShadow: "0 8px 24px rgba(102, 126, 234, 0.4)",
                  }}
                >
                  {user.username?.[0]?.toUpperCase() || "U"}
                </span>
                <div>
                  <div
                    className="navbar__user-name"
                    style={{ fontSize: "17px", fontWeight: "700" }}
                  >
                    {user.username}
                  </div>
                  <span className="navbar__user-role">
                    {user.role === "admin" ? "QUẢN TRỊ VIÊN" : "NHÂN VIÊN"}
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="navbar__logout"
                onClick={handleLogout}
                style={{
                  width: "100%",
                  justifyContent: "center",
                  background: "linear-gradient(135deg, #ef4444, #dc2626)",
                  boxShadow: "0 8px 24px rgba(239, 68, 68, 0.3)",
                }}
              >
                <span className="navbar__logout-icon">🚪</span>
                <span>Đăng xuất</span>
              </button>
            </div>

            {user.role === "admin" ? (
              <>
                <Link
                  className={`navbar__mobile-link ${
                    isActive("/admin") ? "active" : ""
                  }`}
                  to="/admin"
                >
                  <span className="navbar__link-icon">📊</span>
                  <span>Dashboard</span>
                </Link>
                <Link
                  className={`navbar__mobile-link ${
                    isActive("/admin/products") ? "active" : ""
                  }`}
                  to="/admin/products"
                >
                  <span className="navbar__link-icon">📦</span>
                  <span>Sản phẩm</span>
                </Link>
                <Link
                  className={`navbar__mobile-link ${
                    isActive("/admin/inventory") ? "active" : ""
                  }`}
                  to="/admin/inventory"
                >
                  <span className="navbar__link-icon">🏭</span>
                  <span>Kho</span>
                </Link>
                <Link
                  className={`navbar__mobile-link ${
                    isActive("/admin/reports/revenue") ? "active" : ""
                  }`}
                  to="/admin/reports/revenue"
                >
                  <span className="navbar__link-icon">💰</span>
                  <span>Doanh thu</span>
                </Link>
                <Link
                  className={`navbar__mobile-link ${
                    isActive("/admin/reports/top-products") ? "active" : ""
                  }`}
                  to="/admin/reports/top-products"
                >
                  <span className="navbar__link-icon">🔥</span>
                  <span>SP bán chạy</span>
                </Link>
              </>
            ) : (
              <>
                <Link
                  className={`navbar__mobile-link ${
                    isActive("/user") ? "active" : ""
                  }`}
                  to="/user"
                >
                  <span className="navbar__link-icon">🏠</span>
                  <span>Trang chủ</span>
                </Link>
                <Link
                  className={`navbar__mobile-link ${
                    isActive("/user/products") ? "active" : ""
                  }`}
                  to="/user/products"
                >
                  <span className="navbar__link-icon">📦</span>
                  <span>Sản phẩm</span>
                </Link>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;