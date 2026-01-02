// src/pages/LoginPage.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api/auth";

function LoginPage({ onLoginSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await loginUser(username, password);
      setLoading(false);

      const { token, user } = res.data;

      if (token) localStorage.setItem("token", token);
      if (user) localStorage.setItem("user", JSON.stringify(user));

      if (onLoginSuccess) {
        onLoginSuccess(user);
      }

      if (user?.role === "admin") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/user", { replace: true });
      }
    } catch (err) {
      setLoading(false);
      setError(err.message || "Đăng nhập thất bại");
    }
  };

  return (
    <div className="login-layout">
      <div className="login-container">
        <div className="login-card">
          {/* Left Side - Animated Fruits */}
          <div className="animated-side">
            {/* Animated Background */}
            <div className="fruit-background">
              {/* Floating Fruits */}
              <div className="floating-fruits">
                {[...Array(20)].map((_, i) => (
                  <div 
                    key={i} 
                    className={`fruit fruit-${i % 6}`}
                    style={{
                      left: `${10 + (i % 10) * 8}%`,
                      animationDelay: `${i * 0.5}s`,
                      animationDuration: `${15 + (i % 10)}s`
                    }}
                  >
                    {['🍎', '🍊', '🍌', '🍇', '🍓', '🥝'][i % 6]}
                  </div>
                ))}
              </div>

              {/* Sparkling Effects */}
              <div className="sparkles">
                {[...Array(8)].map((_, i) => (
                  <div 
                    key={i} 
                    className="sparkle"
                    style={{
                      left: `${15 + (i * 10)}%`,
                      top: `${10 + (i % 5) * 15}%`,
                      animationDelay: `${i * 0.3}s`
                    }}
                  />
                ))}
              </div>

              {/* Gradient Overlay */}
              <div className="gradient-overlay" />
            </div>

            {/* Content Overlay */}
            <div className="animated-content">
              <div className="welcome-text">
                <h1>
                  Chào mừng đến với
                  <br />
                  <span className="highlight">Fruit Store</span>
                </h1>
                <p className="subtitle">
                  Hệ thống quản lý hoa quả hiện đại
                  <br />
                  với công nghệ SOA tiên tiến
                </p>
              </div>

              <div className="features">
                <div className="feature-item">
                  <div className="feature-icon">📦</div>
                  <div>
                    <h4>Quản lý tồn kho thông minh</h4>
                    <p>Theo dõi trái cây theo thời gian thực</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">🚚</div>
                  <div>
                    <h4>Đặt hàng nhanh chóng</h4>
                    <p>Xử lý đơn hàng chỉ với vài cú click</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">📊</div>
                  <div>
                    <h4>Báo cáo chi tiết</h4>
                    <p>Thống kê và phân tích doanh thu</p>
                  </div>
                </div>
              </div>

              <div className="stats">
                <div className="stat-item">
                  <span className="stat-number">1000+</span>
                  <span className="stat-label">Sản phẩm</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">500+</span>
                  <span className="stat-label">Khách hàng</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">99%</span>
                  <span className="stat-label">Hài lòng</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="form-side">
            <div className="form-wrapper">
              <div className="form-header">
                <div className="logo-mini">
                  <span className="logo-icon">🍊</span>
                  <span className="logo-text">Fruit Store</span>
                </div>
                <h2>Đăng nhập tài khoản</h2>
                <p>Nhập thông tin để tiếp tục vào hệ thống</p>
              </div>

              {error && (
                <div className="error-message">
                  <span className="error-icon">⚠️</span>
                  <span>{error}</span>
                </div>
              )}

              <form className="login-form" onSubmit={handleSubmit}>
                <div className="input-group">
                  <label className="input-label">
                    <span className="label-icon">👤</span>
                    Tên đăng nhập
                  </label>
                  <div className="input-wrapper">
                    <input
                      type="text"
                      className="input-field"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Nhập tên đăng nhập"
                      required
                      autoComplete="username"
                    />
                  </div>
                </div>

                <div className="input-group">
                  <label className="input-label">
                    <span className="label-icon">🔒</span>
                    Mật khẩu
                  </label>
                  <div className="input-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      className="input-field"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Nhập mật khẩu"
                      required
                      autoComplete="current-password"
                    />
                    <button 
                      type="button" 
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? "🙈" : "👁️"}
                    </button>
                  </div>
                </div>

                <div className="form-options">
                  
                  
                </div>

                <button
                  className="login-button"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="loading">
                      <span className="spinner"></span>
                      Đang đăng nhập...
                    </span>
                  ) : (
                    "Đăng nhập"
                  )}
                </button>

                <div className="register-link">
                  <span>Chưa có tài khoản? </span>
                  <Link to="/register" className="register-cta">
                    Tạo tài khoản mới
                  </Link>
                </div>
              </form>

              <div className="footer-info">
                <p>© 2024 Fruit Store SOA</p>
                <p className="tech-info">Django + React + PostgreSQL</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CSS - CHỈ CHỈNH SỬA PHẦN NÀY */}
      <style jsx>{`
        .login-layout {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          overflow: hidden;
          /* Không đặt background ở đây vì có nền trắng sẵn */
        }

        .login-container {
          width: 100%;
          max-width: 900px;
        }

        .login-card {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          min-height: 520px;
          border: 1px solid rgba(0, 0, 0, 0.08);
        }

        /* Left Side - Animated Fruits (giữ nguyên animation, thay đổi màu sắc) */
        .animated-side {
          position: relative;
          background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
          overflow: hidden;
        }

        .fruit-background {
          position: absolute;
          inset: 0;
        }

        .floating-fruits {
          position: absolute;
          inset: 0;
        }

        .fruit {
          position: absolute;
          font-size: 28px;
          filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
          animation: floatUp linear infinite;
          opacity: 0;
        }

        @keyframes floatUp {
          0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.8;
          }
          90% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
          }
        }

        .fruit-0 { animation-timing-function: ease-in-out; }
        .fruit-1 { animation-timing-function: linear; }
        .fruit-2 { animation-timing-function: ease-in; }
        .fruit-3 { animation-timing-function: ease-out; }
        .fruit-4 { animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1); }
        .fruit-5 { animation-timing-function: ease-in-out; }

        .sparkles {
          position: absolute;
          inset: 0;
        }

        .sparkle {
          position: absolute;
          width: 3px;
          height: 3px;
          background: rgba(255, 255, 255, 0.9);
          border-radius: 50%;
          filter: blur(1px);
          animation: sparkle 2s ease-in-out infinite;
        }

        @keyframes sparkle {
          0%, 100% {
            opacity: 0;
            transform: scale(0.5);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }

        .gradient-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            45deg,
            rgba(255, 255, 255, 0.1) 0%,
            rgba(255, 255, 255, 0.2) 50%,
            rgba(255, 255, 255, 0.1) 100%
          );
        }

        .animated-content {
          position: relative;
          z-index: 1;
          padding: 32px 28px;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          color: white;
        }

        .welcome-text h1 {
          font-size: 28px;
          font-weight: 800;
          line-height: 1.2;
          margin: 0 0 12px 0;
          color: white;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .highlight {
          color: white;
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
          background: rgba(255, 255, 255, 0.2);
          padding: 0 8px;
          border-radius: 6px;
        }

        .subtitle {
          color: rgba(255, 255, 255, 0.9);
          font-size: 14px;
          line-height: 1.5;
          margin: 0;
        }

        .features {
          margin: 24px 0;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          background: rgba(255, 255, 255, 0.15);
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .feature-item:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: translateX(6px);
          border-color: rgba(255, 255, 255, 0.3);
        }

        .feature-icon {
          font-size: 20px;
          background: rgba(255, 255, 255, 0.2);
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
        }

        .feature-item h4 {
          font-size: 14px;
          font-weight: 600;
          margin: 0 0 4px 0;
          color: white;
        }

        .feature-item p {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.8);
          margin: 0;
        }

        .stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-top: auto;
        }

        .stat-item {
          text-align: center;
          padding: 12px;
          background: rgba(255, 255, 255, 0.15);
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
        }

        .stat-number {
          display: block;
          font-size: 20px;
          font-weight: 700;
          color: white;
          margin-bottom: 4px;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .stat-label {
          font-size: 11px;
          color: rgba(255, 255, 255, 0.9);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        /* Right Side - Login Form (chuyển sang màu trắng) */
        .form-side {
          padding: 32px 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: white;
        }

        .form-wrapper {
          width: 100%;
          max-width: 320px;
        }

        .form-header {
          text-align: center;
          margin-bottom: 24px;
        }

        .logo-mini {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-bottom: 16px;
        }

        .logo-icon {
          font-size: 24px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          width: 36px;
          height: 36px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .logo-text {
          font-size: 16px;
          font-weight: 700;
          color: #2d3748;
        }

        .form-header h2 {
          color: #2d3748;
          font-size: 20px;
          font-weight: 700;
          margin: 0 0 6px 0;
        }

        .form-header p {
          color: #718096;
          font-size: 13px;
          margin: 0;
        }

        .error-message {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: #dc2626;
          padding: 10px 14px;
          border-radius: 8px;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .input-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .input-label {
          color: #4a5568;
          font-size: 13px;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .label-icon {
          opacity: 0.7;
          font-size: 14px;
          color: #667eea;
        }

        .input-wrapper {
          position: relative;
        }

        .input-field {
          width: 100%;
          padding: 12px 14px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          color: #2d3748;
          font-size: 13px;
          transition: all 0.3s ease;
        }

        .input-field:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.2);
          background: white;
        }

        .input-field::placeholder {
          color: #a0aec0;
          font-size: 12px;
        }

        .password-toggle {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          font-size: 16px;
          padding: 4px;
          transition: color 0.2s ease;
        }

        .password-toggle:hover {
          color: #667eea;
        }

        .form-options {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 12px;
        }

        .checkbox {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #718096;
          cursor: pointer;
        }

        .checkbox input {
          width: 14px;
          height: 14px;
          border-radius: 3px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
        }

        .forgot-password {
          color: #667eea;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.2s ease;
          font-size: 12px;
        }

        .forgot-password:hover {
          color: #5a67d8;
          text-decoration: underline;
        }

        .login-button {
          width: 100%;
          padding: 12px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 4px;
        }

        .login-button:hover:not(:disabled) {
          background: linear-gradient(135deg, #5a67d8, #6b46c1);
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.3);
        }

        .login-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .loading {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }

        .spinner {
          width: 14px;
          height: 14px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .register-link {
          text-align: center;
          margin: 12px 0;
          color: #718096;
          font-size: 12px;
        }

        .register-cta {
          color: #667eea;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.2s ease;
          font-size: 12px;
        }

        .register-cta:hover {
          color: #5a67d8;
          text-decoration: underline;
        }

        /* Xóa phần divider và social login */
        .divider, .social-login {
          display: none;
        }

        .footer-info {
          text-align: center;
          margin-top: 20px;
          padding-top: 16px;
          border-top: 1px solid #e2e8f0;
          color: #a0aec0;
          font-size: 11px;
        }

        .tech-info {
          font-size: 10px;
          color: #cbd5e1;
          margin-top: 2px;
          color: #94a3b8;
        }

        /* Responsive */
        @media (max-width: 992px) {
          .login-card {
            grid-template-columns: 1fr;
            max-width: 450px;
            margin: 0 auto;
          }

          .animated-side {
            min-height: 280px;
            display: flex;
            flex-direction: column;
          }

          .animated-content {
            padding: 24px;
          }

          .features {
            margin: 20px 0;
          }

          .form-side {
            padding: 24px;
          }

          .stats {
            margin-top: 20px;
          }

          .welcome-text h1 {
            font-size: 24px;
          }

          .feature-item:hover {
            transform: translateY(-2px);
          }
        }

        @media (max-width: 576px) {
          .login-layout {
            padding: 16px;
          }

          .login-card {
            border-radius: 16px;
          }

          .animated-side,
          .form-side {
            padding: 20px;
          }

          .features {
            margin: 16px 0;
          }

          .stats {
            grid-template-columns: repeat(3, 1fr);
            gap: 12px;
          }

          .stat-item {
            padding: 10px;
          }

          .stat-number {
            font-size: 18px;
          }

          .fruit {
            font-size: 20px;
          }
        }
      `}</style>
    </div>
  );
}

export default LoginPage;