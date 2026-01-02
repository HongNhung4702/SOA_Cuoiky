// src/pages/RegisterPage.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { registerUser } from "../api/auth";

function RegisterPage() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    email: "",
    first_name: "",
    last_name: "",
    role: "employee",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    setLoading(true);

    try {
      await registerUser(form);
      setLoading(false);
      setSuccessMsg(
        "Đăng ký thành công! Bạn có thể quay lại màn hình đăng nhập để sử dụng tài khoản."
      );
    } catch (err) {
      setLoading(false);
      setError(err.message || "Đăng ký thất bại");
    }
  };

  return (
    <div className="register-layout">
      <div className="register-container">
        <div className="register-card">
          {/* Left Side - Animated Fruits */}
          <div className="animated-side">
            {/* Animated Background */}
            <div className="fruit-background">
              {/* Floating Fruits */}
              <div className="floating-fruits">
                {[...Array(15)].map((_, i) => ( // Giảm từ 20 xuống 15
                  <div 
                    key={i} 
                    className={`fruit fruit-${i % 6}`}
                    style={{
                      left: `${10 + (i % 10) * 8}%`,
                      animationDelay: `${i * 0.5}s`,
                      animationDuration: `${12 + (i % 8)}s` // Giảm từ 15
                    }}
                  >
                    {['🍎', '🍊', '🍌', '🍇', '🍓', '🥝'][i % 6]}
                  </div>
                ))}
              </div>

              {/* Sparkling Effects */}
              <div className="sparkles">
                {[...Array(6)].map((_, i) => ( // Giảm từ 8 xuống 6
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
                  Bắt đầu hành trình
                  <br />
                  <span className="highlight">Fruit Store</span>
                </h1>
                <p className="subtitle">
                  Tạo tài khoản để khám phá hệ thống
                  <br />
                  quản lý hoa quả hiện đại
                </p>
              </div>

              <div className="features">
                <div className="feature-item">
                  <div className="feature-icon">👥</div>
                  <div>
                    <h4>Phân quyền linh hoạt</h4>
                    <p>Nhân viên hoặc quản trị viên tùy chọn</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">🛒</div>
                  <div>
                    <h4>Quản lý đơn hàng</h4>
                    <p>Tạo và theo dõi đơn hàng dễ dàng</p>
                  </div>
                </div>
              </div>

              <div className="tips">
                <div className="tip-item">
                  <span className="tip-icon">💡</span>
                  <span className="tip-text">
                    Tạo 1 tài khoản admin để quản lý hệ thống
                  </span>
                </div>
                <div className="tip-item">
                  <span className="tip-icon">🔒</span>
                  <span className="tip-text">
                    Mật khẩu mạnh bảo vệ tài khoản tốt hơn
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Register Form */}
          <div className="form-side">
            <div className="form-wrapper">
              <div className="form-header">
                <div className="logo-mini">
                  <span className="logo-icon">🍊</span>
                  <span className="logo-text">Fruit Store</span>
                </div>
                <h2>Tạo tài khoản</h2>
                <p>Điền thông tin bên dưới để đăng ký</p>
              </div>

              {error && (
                <div className="error-message">
                  <span className="error-icon">⚠️</span>
                  <span>{error}</span>
                </div>
              )}

              {successMsg && (
                <div className="success-message">
                  <span className="success-icon">✅</span>
                  <span>{successMsg}</span>
                </div>
              )}

              <form className="register-form" onSubmit={handleSubmit}>
                <div className="form-section">
                  <h3 className="section-title">Thông tin đăng nhập</h3>
                  <div className="input-group">
                    <label className="input-label">
                      <span className="label-icon">👤</span>
                      Tên đăng nhập *
                    </label>
                    <div className="input-wrapper">
                      <input
                        className="input-field"
                        name="username"
                        value={form.username}
                        onChange={handleChange}
                        placeholder="username"
                        required
                      />
                    </div>
                  </div>

                  <div className="input-group">
                    <label className="input-label">
                      <span className="label-icon">🔒</span>
                      Mật khẩu *
                    </label>
                    <div className="input-wrapper">
                      <input
                        className="input-field"
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="••••••••"
                        required
                      />
                    </div>
                  </div>

                  <div className="input-group">
                    <label className="input-label">
                      <span className="label-icon">📧</span>
                      Email
                    </label>
                    <div className="input-wrapper">
                      <input
                        className="input-field"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="email@example.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="form-section">
                  <h3 className="section-title">Thông tin cá nhân</h3>
                  <div className="form-row">
                    <div className="input-group">
                      <label className="input-label">Họ</label>
                      <div className="input-wrapper">
                        <input
                          className="input-field"
                          name="first_name"
                          value={form.first_name}
                          onChange={handleChange}
                          placeholder="Nguyễn"
                        />
                      </div>
                    </div>
                    <div className="input-group">
                      <label className="input-label">Tên</label>
                      <div className="input-wrapper">
                        <input
                          className="input-field"
                          name="last_name"
                          value={form.last_name}
                          onChange={handleChange}
                          placeholder="Văn A"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="input-group">
                    <label className="input-label">
                      <span className="label-icon">👑</span>
                      Vai trò
                    </label>
                    <div className="input-wrapper">
                      <select
                        className="input-field"
                        name="role"
                        value={form.role}
                        onChange={handleChange}
                      >
                        <option value="employee">Nhân viên</option>
                        <option value="admin">Quản trị viên</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="form-notes">
                  <p className="note-text">
                    <span className="note-icon">*</span>
                    Trường bắt buộc
                  </p>
                </div>

                <button
                  className="register-button"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="loading">
                      <span className="spinner"></span>
                      Đang xử lý...
                    </span>
                  ) : (
                    "Tạo tài khoản"
                  )}
                </button>

                <div className="login-link">
                  <span>Đã có tài khoản? </span>
                  <Link to="/login" className="login-cta">
                    Đăng nhập ngay
                  </Link>
                </div>
              </form>

              <div className="footer-info">
                <p>© 2024 Fruit Store SOA</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CSS */}
      <style jsx>{`
/* ===== MAIN LAYOUT ===== */
.register-layout {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  overflow: hidden;
  /* Đã có nền trắng sẵn */
}

.register-container {
  width: 100%;
  max-width: 1000px;
}

.register-card {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  background: white;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 
    0 10px 40px rgba(0, 0, 0, 0.1),
    0 0 0 1px rgba(226, 232, 240, 0.5) inset;
  min-height: 600px;
  position: relative;
  border: 1px solid rgba(226, 232, 240, 0.8);
}

/* ===== LEFT SIDE - ANIMATED FRUITS ===== */
.animated-side {
  position: relative;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
  font-size: 32px;
  filter: drop-shadow(0 6px 16px rgba(0, 0, 0, 0.3));
  animation: floatUp linear infinite;
  opacity: 0;
  z-index: 1;
}

@keyframes floatUp {
  0% {
    transform: translateY(100vh) rotate(0deg) scale(0.8);
    opacity: 0;
  }
  10% {
    opacity: 0.8;
    transform: scale(1);
  }
  90% {
    opacity: 0.8;
  }
  100% {
    transform: translateY(-100px) rotate(720deg) scale(1.2);
    opacity: 0;
  }
}

.fruit-0 { animation-timing-function: ease-in-out; }
.fruit-1 { animation-timing-function: linear; }
.fruit-2 { animation-timing-function: ease-in; }
.fruit-3 { animation-timing-function: ease-out; }
.fruit-4 { animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1); }
.fruit-5 { animation-timing-function: ease-in-out; }
.fruit-6 { animation-timing-function: linear; }
.fruit-7 { animation-timing-function: ease-in; }

.sparkles {
  position: absolute;
  inset: 0;
  z-index: 2;
}

.sparkle {
  position: absolute;
  width: 6px;
  height: 6px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  filter: blur(1px);
  animation: sparkle 3s ease-in-out infinite;
}

@keyframes sparkle {
  0%, 100% {
    opacity: 0;
    transform: scale(0.5);
  }
  50% {
    opacity: 1;
    transform: scale(1.5);
  }
}

.particles {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.particle {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  animation: floatParticle linear infinite;
  opacity: 0.6;
  filter: blur(1px);
}

@keyframes floatParticle {
  0% {
    transform: translateY(100vh) translateX(0) rotate(0deg);
    opacity: 0;
  }
  10% { opacity: 0.5; }
  90% { opacity: 0.5; }
  100% {
    transform: translateY(-100px) translateX(100px) rotate(360deg);
    opacity: 0;
  }
}

.gradient-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    45deg,
    rgba(102, 126, 234, 0.2) 0%,
    rgba(118, 75, 162, 0.3) 50%,
    rgba(240, 147, 251, 0.2) 100%
  );
  z-index: 1;
}

/* ===== ANIMATED CONTENT ===== */
.animated-content {
  position: relative;
  z-index: 3;
  padding: 40px;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: white;
}

.welcome-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 20px;
  padding: 8px 16px;
  margin-bottom: 24px;
  animation: pulseBadge 2s ease-in-out infinite;
}

@keyframes pulseBadge {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.badge-icon {
  font-size: 16px;
  animation: spin 4s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.badge-text {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.9);
}

.welcome-text h1 {
  font-size: 32px;
  font-weight: 900;
  line-height: 1.2;
  margin: 0 0 16px 0;
  color: white;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.highlight {
  display: inline-block;
  color: #FFD93D;
  text-shadow: 0 4px 20px rgba(255, 217, 61, 0.4);
  animation: glowText 3s ease-in-out infinite;
}

@keyframes glowText {
  0%, 100% { 
    text-shadow: 0 4px 20px rgba(255, 217, 61, 0.4);
  }
  50% { 
    text-shadow: 
      0 4px 30px rgba(255, 217, 61, 0.6),
      0 0 20px rgba(255, 217, 61, 0.5);
  }
}

.subtitle {
  color: rgba(255, 255, 255, 0.9);
  font-size: 15px;
  line-height: 1.6;
  margin: 0;
  font-weight: 500;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  position: relative;
  padding-left: 24px;
}

.subtitle::before {
  content: '✨';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  font-size: 16px;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(-50%) translateX(0); }
  50% { transform: translateY(-50%) translateX(5px); }
}

.features {
  margin: 32px 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(15px);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.feature-item:hover {
  transform: translateX(8px);
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.4);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}

.feature-icon {
  font-size: 24px;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.feature-item:hover .feature-icon {
  transform: rotate(10deg) scale(1.1);
}

.feature-item h4 {
  font-size: 15px;
  font-weight: 700;
  margin: 0 0 6px 0;
  color: white;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.feature-item p {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.85);
  margin: 0;
  line-height: 1.4;
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-top: auto;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(15px);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.stat-item:hover {
  transform: translateY(-4px);
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}

.stat-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, 
    #FF6B6B, #FFD93D, #6BCF7F, #4D96FF, #9D4BFF);
  background-size: 200% 100%;
  animation: gradientFlow 4s linear infinite;
}

@keyframes gradientFlow {
  0% { background-position: 0% 0%; }
  100% { background-position: 200% 0%; }
}

.stat-icon {
  font-size: 20px;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
}

.stat-content {
  flex: 1;
}

.stat-number {
  display: block;
  font-size: 20px;
  font-weight: 800;
  margin-bottom: 4px;
  color: white;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.stat-label {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.9);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600;
}

/* ===== RIGHT SIDE - REGISTER FORM ===== */
.form-side {
  padding: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
  position: relative;
}

.form-side::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, 
    #667eea, #764ba2, #f093fb, #f5576c, #4facfe);
  background-size: 200% 100%;
  animation: gradientFlow 6s linear infinite;
}

.form-wrapper {
  width: 100%;
  max-width: 380px;
}

.form-header {
  text-align: center;
  margin-bottom: 32px;
}

.logo-mini {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 20px;
}

.logo-icon {
  font-size: 28px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
  animation: bounceLogo 2s ease-in-out infinite;
}

@keyframes bounceLogo {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

.logo-text {
  font-size: 20px;
  font-weight: 800;
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.form-header h2 {
  color: #2d3748;
  font-size: 24px;
  font-weight: 800;
  margin: 0 0 8px 0;
}

.form-header p {
  color: #718096;
  font-size: 14px;
  margin: 0;
}

.error-message {
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.2);
  color: #dc2626;
  padding: 16px;
  border-radius: 12px;
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  animation: shake 0.5s ease-in-out;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}

.success-message {
  background: rgba(34, 197, 94, 0.1);
  border: 1px solid rgba(34, 197, 94, 0.2);
  color: #16a34a;
  padding: 16px;
  border-radius: 12px;
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  animation: successPop 0.5s ease-out;
}

@keyframes successPop {
  0% { transform: scale(0.9); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}

.error-icon,
.success-icon {
  font-size: 20px;
}

/* ===== FORM STYLES ===== */
.register-form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 24px;
  background: #f8fafc;
  border-radius: 16px;
  border: 1px solid #e2e8f0;
  position: relative;
  overflow: hidden;
}

.form-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #667eea, #764ba2);
}

.section-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.section-icon {
  font-size: 20px;
  color: #667eea;
}

.section-title {
  color: #2d3748;
  font-size: 16px;
  font-weight: 700;
  margin: 0;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.input-label {
  color: #4a5568;
  font-size: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
}

.label-icon {
  color: #667eea;
  font-size: 16px;
}

.required {
  color: #ef4444;
  margin-left: 4px;
}

.input-wrapper {
  position: relative;
}

.input-field {
  width: 100%;
  padding: 16px;
  background: white;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  color: #2d3748;
  font-size: 14px;
  transition: all 0.3s ease;
}

.input-field:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.15);
}

.input-field::placeholder {
  color: #a0aec0;
  font-size: 13px;
}

select.input-field {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23667eea' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 16px center;
  background-size: 18px;
  padding-right: 48px;
  cursor: pointer;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

/* ===== BUTTON STYLES ===== */
.form-footer {
  margin-top: 8px;
}

.register-button {
  width: 100%;
  padding: 18px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  border: none;
  border-radius: 16px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  position: relative;
  overflow: hidden;
}

.register-button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, 
    transparent, 
    rgba(255, 255, 255, 0.3), 
    transparent);
  transition: 0.5s;
}

.register-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
}

.register-button:hover:not(:disabled)::before {
  left: 100%;
}

.register-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.button-icon {
  font-size: 20px;
  animation: rocket 2s ease-in-out infinite;
}

@keyframes rocket {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-3px); }
}

.loading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

/* ===== FOOTER STYLES ===== */
.login-link {
  text-align: center;
  color: #718096;
  font-size: 14px;
}

.login-cta {
  color: #667eea;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.login-cta:hover {
  color: #5a67d8;
  transform: translateX(5px);
}

.cta-icon {
  font-size: 16px;
  transition: transform 0.3s ease;
}

.login-cta:hover .cta-icon {
  transform: translateX(5px);
}

.footer-info {
  text-align: center;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid #e2e8f0;
}

.tech-stack {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-bottom: 12px;
}

.tech-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #718096;
  font-weight: 600;
}

.copyright {
  color: #94a3b8;
  font-size: 11px;
  margin: 0;
}

/* ===== RESPONSIVE STYLES ===== */
@media (max-width: 992px) {
  .register-card {
    grid-template-columns: 1fr;
    max-width: 500px;
    margin: 0 auto;
  }

  .animated-side {
    min-height: 300px;
    display: flex;
    flex-direction: column;
  }

  .animated-content {
    padding: 32px;
  }

  .features {
    margin: 24px 0;
  }

  .form-side {
    padding: 32px;
  }

  .welcome-text h1 {
    font-size: 28px;
  }

  .feature-item:hover {
    transform: translateY(-4px);
  }
}

@media (max-width: 768px) {
  .register-layout {
    padding: 16px;
  }

  .register-card {
    border-radius: 20px;
  }

  .animated-side,
  .form-side {
    padding: 24px;
  }

  .form-row {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .features {
    margin: 20px 0;
  }

  .fruit {
    font-size: 24px;
  }

  .form-wrapper {
    max-width: 100%;
  }

  .stats {
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }

  .stat-item {
    padding: 12px;
    flex-direction: column;
    text-align: center;
  }

  .stat-icon {
    width: 36px;
    height: 36px;
    font-size: 18px;
  }
}

@media (max-width: 480px) {
  .register-card {
    border-radius: 16px;
  }

  .welcome-text h1 {
    font-size: 24px;
  }

  .form-header h2 {
    font-size: 20px;
  }

  .logo-mini {
    gap: 8px;
  }

  .logo-icon {
    width: 40px;
    height: 40px;
    font-size: 24px;
  }

  .logo-text {
    font-size: 18px;
  }

  .feature-item {
    flex-direction: column;
    text-align: center;
  }

  .feature-icon {
    width: 44px;
    height: 44px;
  }

  .stats {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}
`}</style>
    </div>
  );
}

export default RegisterPage;