# 🍎 FRUIT STORE SYSTEM  
## HỆ THỐNG QUẢN LÝ CỬA HÀNG TRÁI CÂY  
### Kiến trúc hướng dịch vụ (Service-Oriented Architecture – SOA)

---

## 👥 Thông tin nhóm thực hiện

| Họ và tên | MSSV | Vai trò |
|----------|------|--------|
| Nguyễn Văn Dũng | 4551190009 | Nhóm trưởng |
| Lê Thị Hồng Nhung | 4551190041 | Thành viên |

---

## 1. Giới thiệu chung

### 1.1. Bối cảnh

Trong hoạt động kinh doanh cửa hàng trái cây, các nghiệp vụ như:

- Quản lý sản phẩm  
- Theo dõi tồn kho  
- Xử lý đơn hàng  
- Quản lý người dùng  
- Thống kê doanh thu  

thường được thực hiện **thủ công** hoặc bằng các hệ thống **đơn khối (Monolithic)**, gây ra nhiều hạn chế:

- Khó mở rộng khi số lượng sản phẩm và đơn hàng tăng  
- Khó bảo trì và nâng cấp  
- Dữ liệu dễ sai sót và thất lạc  
- Khó tích hợp với các hệ thống khác  

Vì vậy, dự án **Fruit Store System** được xây dựng nhằm áp dụng **kiến trúc hướng dịch vụ (SOA)** để tạo ra một hệ thống:

- Linh hoạt  
- Dễ mở rộng  
- Dễ bảo trì  
- Phù hợp với hệ thống phân tán hiện đại  

---

### 1.2. Mục tiêu dự án

- Xây dựng hệ thống quản lý cửa hàng trái cây theo kiến trúc SOA  
- Tách các chức năng nghiệp vụ thành **các service độc lập**  
- Nâng cao khả năng:
  - Mở rộng (Scalability)
  - Tái sử dụng (Reusability)
  - Bảo trì (Maintainability)
- Triển khai độc lập từng service  
- Áp dụng các kiến thức:
  - REST API  
  - Service Discovery (Consul)  
  - API Gateway  
  - Authentication & Authorization (JWT)  

---

## 2. Phạm vi hệ thống

### 2.1. Đối tượng sử dụng

- **Admin (Chủ cửa hàng)**
  - Quản lý sản phẩm
  - Quản lý tồn kho
  - Quản lý người dùng
  - Xem báo cáo – thống kê

- **Nhân viên**
  - Tạo và xử lý đơn hàng
  - Thực hiện bán hàng hằng ngày

---

### 2.2. Các chức năng chính

| Nhóm chức năng | Mô tả |
|---------------|------|
| Quản lý sản phẩm | Thêm / sửa / xóa / xem sản phẩm |
| Quản lý tồn kho | Nhập kho, xuất kho, kiểm tra số lượng |
| Quản lý đơn hàng | Tạo đơn, tính tiền, cập nhật trạng thái |
| Quản lý người dùng | Đăng nhập, phân quyền |
| Báo cáo – thống kê | Doanh thu, sản phẩm bán chạy |

---

## 3. Kiến trúc tổng thể (SOA)

### 3.1. Mô hình kiến trúc

Hệ thống được xây dựng theo mô hình **SOA kết hợp API Gateway**, trong đó:

- Frontend **không gọi trực tiếp** các service
- Mọi request đều đi qua **API Gateway**
- Các service **đăng ký vào Consul** để được phát hiện tự động

