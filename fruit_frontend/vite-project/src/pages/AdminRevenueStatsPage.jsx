// src/pages/AdminRevenueStatsPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { fetchRevenueStats } from "../api/order";

// Import Chart.js
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  Filler
} from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  Filler
);

const revenueStyles = `
/* ===== PAGE LAYOUT ===== */
.page-container.revenue-page {
  padding: 0;
  background: #f8fafc;
  font-family: 'Inter', sans-serif;
  color: #1e293b;
  min-height: 100vh;
}

/* ===== ENHANCED HEADER ===== */
.revenue-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 32px 32px 64px 32px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  position: relative;
  overflow: hidden;
}

.revenue-header::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E");
  opacity: 0.1;
}

.header-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 32px;
  position: relative;
  z-index: 2;
}

.header-left {
  flex: 1;
}

.header-actions {
  display: flex;
  gap: 12px;
}

.revenue-title {
  font-size: 32px;
  font-weight: 800;
  margin-bottom: 8px;
  color: white;
  letter-spacing: -0.5px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.revenue-subtitle {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 0;
  line-height: 1.5;
  max-width: 600px;
}

/* Header Stats */
.header-stats {
  display: flex;
  gap: 32px;
  margin-top: 24px;
  position: relative;
  z-index: 2;
}

.header-stat-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.header-stat-label {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
  font-weight: 500;
}

.header-stat-value {
  font-size: 20px;
  font-weight: 700;
  color: white;
  display: flex;
  align-items: center;
  gap: 6px;
}

/* ===== FILTERS IN HEADER ===== */
.revenue-filters {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 20px;
  margin-top: 24px;
  position: relative;
  z-index: 2;
  border: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: flex-end;
}

.filter-dates {
  display: flex;
  gap: 16px;
  flex: 1;
  min-width: 300px;
}

.filter-group {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.filter-label {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 8px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
}

.filter-input {
  padding: 12px 16px;
  border-radius: 12px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  font-size: 14px;
  background: rgba(255, 255, 255, 0.95);
  transition: all 0.2s ease;
  font-family: 'Inter', sans-serif;
  color: #1e293b;
}

.filter-input:focus {
  outline: none;
  border-color: white;
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.2);
  background: white;
}

.filter-quick-buttons {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.btn-filter {
  padding: 8px 16px;
  font-size: 13px;
  border-radius: 10px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.1);
  color: white;
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 6px;
  backdrop-filter: blur(10px);
}

.btn-filter:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.4);
}

.btn-filter.active {
  background: white;
  color: #667eea;
  border-color: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

/* ===== APPLY BUTTON ===== */
.btn-apply {
  padding: 12px 24px;
  font-size: 14px;
  border-radius: 12px;
  border: none;
  background: white;
  color: #667eea;
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 120px;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.btn-apply:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
  background: #f8fafc;
}

.btn-apply:active {
  transform: translateY(0);
}

.btn-apply:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

/* Header Action Buttons */
.btn-header-action {
  padding: 10px 20px;
  border-radius: 12px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.1);
  color: white;
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
  backdrop-filter: blur(10px);
}

.btn-header-action:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.3);
}

/* ===== CONTENT CONTAINER ===== */
.content-container {
  padding: 32px;
  padding-top: 32px;
  margin-top: -32px;
  position: relative;
  z-index: 1;
}

/* ===== SUMMARY CARDS ===== */
.revenue-summary {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  margin-bottom: 32px;
}

.summary-card {
  flex: 1;
  min-width: 240px;
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  gap: 12px;
  border: 1px solid #f1f5f9;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.summary-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 32px rgba(0,0,0,0.1);
}

.summary-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #8b5cf6, #a78bfa);
}

.summary-card-icon {
  font-size: 32px;
  margin-bottom: 8px;
}

.summary-card-title {
  font-size: 14px;
  color: #64748b;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.summary-card-value {
  font-size: 28px;
  font-weight: 800;
  color: #1e293b;
  line-height: 1.2;
}

.summary-card-growth {
  font-size: 13px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
}

.summary-card-growth.positive { 
  color: #10b981;
  background: rgba(16, 185, 129, 0.1);
  padding: 4px 8px;
  border-radius: 6px;
  display: inline-flex;
}

.summary-card-growth.negative { 
  color: #ef4444;
  background: rgba(239, 68, 68, 0.1);
  padding: 4px 8px;
  border-radius: 6px;
  display: inline-flex;
}

.summary-card-subtitle {
  font-size: 12px;
  color: #94a3b8;
  margin-top: 4px;
}

/* ===== CHARTS ===== */
.charts-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  margin-bottom: 32px;
}

.chart-container {
  flex: 1;
  min-width: 400px;
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
  border: 1px solid #f1f5f9;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.chart-title {
  font-size: 18px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 10px;
}

.btn-chart-action {
  font-size: 13px;
  padding: 8px 16px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  color: #475569;
  cursor: pointer;
  transition: all 0.2s;
  font-weight: 500;
}

.btn-chart-action:hover {
  background: #f1f5f9;
  border-color: #cbd5e1;
}

/* ===== TABLE ===== */
.revenue-table-container {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
  border: 1px solid #f1f5f9;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.table-title {
  font-size: 18px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 4px;
}

.table-subtitle {
  font-size: 14px;
  color: #64748b;
}

.table-wrapper {
  overflow-x: auto;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
}

.revenue-table {
  width: 100%;
  border-collapse: collapse;
}

.revenue-table thead {
  background: #f8fafc;
}

.revenue-table th {
  padding: 16px 20px;
  text-align: left;
  font-size: 13px;
  font-weight: 600;
  color: #475569;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border-bottom: 2px solid #e2e8f0;
}

.revenue-table td {
  padding: 16px 20px;
  font-size: 14px;
  color: #1e293b;
  border-bottom: 1px solid #f1f5f9;
}

.revenue-table tbody tr {
  transition: background 0.2s;
}

.revenue-table tbody tr:hover {
  background: #f8fafc;
}

.revenue-bar {
  display: flex;
  align-items: center;
  gap: 12px;
}

.revenue-bar-fill {
  flex: 1;
  background: #e2e8f0;
  border-radius: 999px;
  height: 8px;
  overflow: hidden;
  min-width: 100px;
}

.revenue-bar-progress {
  height: 8px;
  border-radius: 999px;
  background: linear-gradient(90deg, #8b5cf6, #a78bfa);
  transition: width 0.3s ease;
}

.revenue-bar-percent {
  font-size: 13px;
  font-weight: 600;
  color: #475569;
  min-width: 40px;
  text-align: right;
}

/* ===== LOADING & ERROR STATES ===== */
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(4px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.loading-spinner {
  width: 50px;
  height: 50px;
  border: 3px solid #f1f5f9;
  border-top-color: #8b5cf6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.loading-text {
  margin-top: 16px;
  color: #475569;
  font-size: 14px;
  font-weight: 500;
}

.error-state {
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 12px;
  padding: 32px;
  text-align: center;
  margin: 32px;
}

.error-state-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.error-state-title {
  color: #dc2626;
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 8px;
}

.error-state-description {
  color: #991b1b;
  font-size: 14px;
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
}

.empty-state-icon {
  font-size: 48px;
  margin-bottom: 16px;
  opacity: 0.5;
}

.empty-state-title {
  color: #64748b;
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 8px;
}

.empty-state-description {
  color: #94a3b8;
  font-size: 14px;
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

function calculateGrowth(current, previous) {
  if (previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
}

function AdminRevenueStatsPage() {
  const navigate = useNavigate();

  const [user] = useState(() => {
    const raw = localStorage.getItem("user");
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  });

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

  // Data state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [byDate, setByDate] = useState([]);
  const [previousPeriodRevenue, setPreviousPeriodRevenue] = useState(0);
  const [averageDailyRevenue, setAverageDailyRevenue] = useState(0);

  useEffect(() => {
    if (!user) {
      navigate("/login", { replace: true });
      return;
    }
    if (user.role === "employee") {
      navigate("/user", { replace: true });
    }
  }, [user, navigate]);

  const loadStats = async (filters) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetchRevenueStats(filters);
      const payload = res.data?.data ?? res.data;

      setTotalRevenue(payload?.total_revenue || 0);
      setByDate(payload?.by_date || []);
      
      // Calculate additional metrics
      const dates = payload?.by_date || [];
      const avgRevenue = dates.length > 0 
        ? dates.reduce((sum, item) => sum + (item.total || 0), 0) / dates.length 
        : 0;
      setAverageDailyRevenue(avgRevenue);

      // For previous period comparison
      // In a real app, you would fetch previous period data here
      setPreviousPeriodRevenue(totalRevenue * 0.85); // Mock data for demo

    } catch (err) {
      setError(err.message || "Không tải được thống kê doanh thu");
      setTotalRevenue(0);
      setByDate([]);
      setAverageDailyRevenue(0);
      setPreviousPeriodRevenue(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats({ date_from: dateFrom, date_to: dateTo });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleApplyFilter = () => {
    loadStats({ date_from: dateFrom || undefined, date_to: dateTo || undefined });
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
  const totalOrders = byDate.reduce((sum, item) => sum + (item.order_count || 0), 0);
  const growthRate = calculateGrowth(totalRevenue, previousPeriodRevenue);
  const maxRevenue = byDate.length > 0 
    ? Math.max(...byDate.map(item => item.total || 0))
    : 0;

  // Chart data for Bar chart
  const barChartData = {
    labels: byDate.map(item => {
      const date = new Date(item.date);
      return date.toLocaleDateString("vi-VN", { day: '2-digit', month: 'short' });
    }),
    datasets: [
      {
        label: 'Doanh thu (VNĐ)',
        data: byDate.map(item => item.total || 0),
        backgroundColor: byDate.map(() => 'rgba(139, 92, 246, 0.8)'),
        borderColor: byDate.map(() => 'rgba(139, 92, 246, 1)'),
        borderWidth: 2,
        borderRadius: 6,
        borderSkipped: false,
      }
    ]
  };

  // Chart data for Pie chart (top 5 days)
  const topDays = [...byDate]
    .sort((a, b) => (b.total || 0) - (a.total || 0))
    .slice(0, 5);
  
  const pieChartData = {
    labels: topDays.map(item => {
      const date = new Date(item.date);
      return date.toLocaleDateString("vi-VN", { day: '2-digit', month: 'short' });
    }),
    datasets: [
      {
        data: topDays.map(item => item.total || 0),
        backgroundColor: [
          'rgba(139, 92, 246, 0.8)',
          'rgba(124, 58, 237, 0.8)',
          'rgba(109, 40, 217, 0.8)',
          'rgba(91, 33, 182, 0.8)',
          'rgba(76, 29, 149, 0.8)',
        ],
        borderColor: [
          'rgba(139, 92, 246, 1)',
          'rgba(124, 58, 237, 1)',
          'rgba(109, 40, 217, 1)',
          'rgba(91, 33, 182, 1)',
          'rgba(76, 29, 149, 1)',
        ],
        borderWidth: 2,
      }
    ]
  };

  // Chart options
  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#e2e8f0',
          font: {
            size: 14,
            weight: '600'
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        titleColor: '#f8fafc',
        bodyColor: '#cbd5e1',
        borderColor: 'rgba(139, 92, 246, 0.5)',
        borderWidth: 1,
        callbacks: {
          label: function(context) {
            return formatCurrency(context.parsed.y);
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(148, 163, 184, 0.1)',
          borderColor: 'rgba(148, 163, 184, 0.2)'
        },
        ticks: {
          color: '#94a3b8',
          font: {
            size: 12
          }
        }
      },
      y: {
        grid: {
          color: 'rgba(148, 163, 184, 0.1)',
          borderColor: 'rgba(148, 163, 184, 0.2)'
        },
        ticks: {
          color: '#94a3b8',
          font: {
            size: 12
          },
          callback: function(value) {
            return formatCompactCurrency(value);
          }
        }
      }
    }
  };

  const pieChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: '#e2e8f0',
          font: {
            size: 12
          },
          padding: 20
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        titleColor: '#f8fafc',
        bodyColor: '#cbd5e1',
        borderColor: 'rgba(139, 92, 246, 0.5)',
        borderWidth: 1,
        callbacks: {
          label: function(context) {
            const value = context.parsed;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = Math.round((value / total) * 100);
            return `${formatCurrency(value)} (${percentage}%)`;
          }
        }
      }
    }
  };

  if (!user || user.role === "employee") return null;

  return (
    <div className="page-container revenue-page">
      <style>{revenueStyles}</style>

      {loading && (
        <div className="loading-overlay">
          <div className="loading-spinner"></div>
          <div className="loading-text">Đang tải thống kê doanh thu...</div>
        </div>
      )}

      <div className="revenue-header">
        <div className="header-top">
          <div>
            <h2 className="revenue-title">📊 Thống kê doanh thu</h2>
            <p className="revenue-subtitle">
              Phân tích toàn diện doanh thu của cửa hàng với biểu đồ trực quan và báo cáo chi tiết.
            </p>
          </div>
        </div>

        <div className="revenue-filters">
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
          <div className="revenue-summary">
            <div className="summary-card">
              <div className="summary-card-icon">💰</div>
              <div className="summary-card-title">Tổng doanh thu</div>
              <div className="summary-card-value">{formatCompactCurrency(totalRevenue)}</div>
              <div className={`summary-card-growth ${growthRate >= 0 ? "positive" : "negative"}`}>
                {growthRate >= 0 ? "↗" : "↘"} {Math.abs(growthRate).toFixed(1)}%
                <span className="summary-card-subtitle">so với kỳ trước</span>
              </div>
              <div className="summary-card-subtitle">{rangeLabel}</div>
            </div>

            <div className="summary-card">
              <div className="summary-card-icon">📈</div>
              <div className="summary-card-title">Doanh thu trung bình / ngày</div>
              <div className="summary-card-value">{formatCompactCurrency(averageDailyRevenue)}</div>
              <div className="summary-card-subtitle">
                Tính trên {byDate.length} ngày có dữ liệu
              </div>
            </div>

          

            <div className="summary-card">
              <div className="summary-card-icon">📅</div>
              <div className="summary-card-title">Ngày có doanh thu cao nhất</div>
              <div className="summary-card-value">
                {maxRevenue > 0 ? formatCompactCurrency(maxRevenue) : "-"}
              </div>
              <div className="summary-card-subtitle">
                {maxRevenue > 0 && byDate.find(d => d.total === maxRevenue)?.date}
              </div>
            </div>
          </div>

          {/* CHARTS SECTION */}
          <div className="charts-grid">
            {/* Bar Chart */}
            <div className="chart-container">
              <div className="chart-header">
                <h3 className="chart-title">
                  <span className="chart-title-icon">📊</span>
                  Doanh thu theo ngày
                </h3>
                <div className="chart-actions">
                  <button className="btn-chart-action">Xuất CSV</button>
                  <button className="btn-chart-action">In báo cáo</button>
                </div>
              </div>
              <div style={{ height: '400px' }}>
                {byDate.length > 0 ? (
                  <Bar data={barChartData} options={barChartOptions} />
                ) : (
                  <div className="empty-state" style={{ padding: '40px 20px' }}>
                    <div className="empty-state-icon">📊</div>
                    <h3 className="empty-state-title">Chưa có dữ liệu</h3>
                    <p className="empty-state-description">
                      Chọn khoảng thời gian khác để xem biểu đồ doanh thu.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Pie Chart */}
            <div className="chart-container">
              <div className="chart-header">
                <h3 className="chart-title">
                  <span className="chart-title-icon">🥧</span>
                  Top 5 ngày doanh thu cao nhất
                </h3>
              </div>
              <div style={{ height: '400px' }}>
                {topDays.length > 0 ? (
                  <Pie data={pieChartData} options={pieChartOptions} />
                ) : (
                  <div className="empty-state" style={{ padding: '40px 20px' }}>
                    <div className="empty-state-icon">🥧</div>
                    <h3 className="empty-state-title">Chưa có dữ liệu</h3>
                    <p className="empty-state-description">
                      Không đủ dữ liệu để hiển thị biểu đồ.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          
        </>
      )}
    </div>
  );
}

export default AdminRevenueStatsPage;