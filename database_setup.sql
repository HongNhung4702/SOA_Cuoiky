-- Tạo database
CREATE DATABASE IF NOT EXISTS fruit_store_soa_db;
USE fruit_store_soa_db;

---------------------------------------------------------
-- 1. Bảng users (User Service)
---------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    role ENUM('admin', 'employee') DEFAULT 'employee',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

---------------------------------------------------------
-- 2. Bảng products (Product Service)
---------------------------------------------------------
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,                -- Tên trái cây
    sku VARCHAR(50) UNIQUE NULL,               -- Mã sản phẩm nội bộ (nếu cần)
    category VARCHAR(100) NOT NULL,            -- Danh mục: cam, táo, nho, trái cây nhập khẩu...
    origin VARCHAR(100) NOT NULL,              -- Xuất xứ: Việt Nam, Mỹ, Úc...
    unit VARCHAR(20) NOT NULL,                 -- Đơn vị: 'kg', 'quả', 'hộp',...
    price DECIMAL(12,2) NOT NULL,              -- Giá bán theo đơn vị
    status ENUM('active', 'inactive') DEFAULT 'active', -- Trạng thái kinh doanh
    description TEXT NULL,                     -- Mô tả thêm (chất lượng, ghi chú bảo quản...)
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

---------------------------------------------------------
-- 3. Bảng inventory (Inventory Service)
---------------------------------------------------------
CREATE TABLE IF NOT EXISTS inventory (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 0,           -- Số lượng tồn hiện tại
    min_threshold INT NOT NULL DEFAULT 0,      -- Ngưỡng tối thiểu để cảnh báo sắp hết
    last_import_at DATETIME NULL,              -- Lần nhập hàng gần nhất
    last_export_at DATETIME NULL,              -- Lần xuất hàng (bán) gần nhất
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_inventory_product
        FOREIGN KEY (product_id) REFERENCES products(id)
        ON DELETE CASCADE
);

---------------------------------------------------------
-- 4. Bảng orders (Order Service)
---------------------------------------------------------
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_code VARCHAR(50) UNIQUE NOT NULL,    -- Mã đơn hàng (vd: ORD20250101-001)
    customer_name VARCHAR(100) NULL,           -- Tên khách (nếu có)
    customer_phone VARCHAR(20) NULL,           -- SĐT khách (nếu có)
    employee_id INT NOT NULL,                  -- Nhân viên tạo đơn (users.id)
    total_amount DECIMAL(14,2) NOT NULL DEFAULT 0,
    order_date DATETIME NOT NULL,              -- Thời điểm tạo đơn
    status ENUM('pending', 'paid', 'cancelled') DEFAULT 'pending',
    notes TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_orders_employee
        FOREIGN KEY (employee_id) REFERENCES users(id)
        ON DELETE RESTRICT
);

---------------------------------------------------------
-- 5. Bảng order_items (chi tiết đơn hàng - Order Service)
---------------------------------------------------------
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity DECIMAL(12,3) NOT NULL,           -- Số lượng có thể là kg (1.5kg, 2.3kg...)
    unit_price DECIMAL(12,2) NOT NULL,         -- Giá tại thời điểm bán
    line_total DECIMAL(14,2) NOT NULL,         -- Thành tiền = quantity * unit_price
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_order_items_order
        FOREIGN KEY (order_id) REFERENCES orders(id)
        ON DELETE CASCADE,
    CONSTRAINT fk_order_items_product
        FOREIGN KEY (product_id) REFERENCES products(id)
        ON DELETE RESTRICT
);

---------------------------------------------------------
-- Dữ liệu mẫu
---------------------------------------------------------

-- User mẫu
INSERT INTO users (username, email, password, first_name, last_name, role) VALUES
('admin', 'admin@fruitstore.com', 'pbkdf2_sha256$720000$adminhash', 'Admin', 'Store', 'admin'),
('nhanvien1', 'staff1@fruitstore.com', 'pbkdf2_sha256$720000$staffhash', 'Nguyen', 'Nhanvien', 'employee');

-- Sản phẩm trái cây mẫu
INSERT INTO products (name, sku, category, origin, unit, price, status, description) VALUES
('Cam Mỹ', 'FRUIT-001', 'Cam', 'Mỹ', 'kg', 85000, 'active', 'Cam Mỹ nhập khẩu, ngọt, mọng nước'),
('Táo Fuji', 'FRUIT-002', 'Táo', 'Nhật Bản', 'kg', 95000, 'active', 'Táo Fuji giòn, ngọt, thích hợp ăn tráng miệng'),
('Nho Đen Không Hạt', 'FRUIT-003', 'Nho', 'Úc', 'kg', 150000, 'active', 'Nho đen không hạt, dùng ăn tươi hoặc làm salad');

-- Khởi tạo inventory cho từng sản phẩm
INSERT INTO inventory (product_id, quantity, min_threshold, last_import_at)
VALUES
(1, 50, 10, NOW()),
(2, 30, 8, NOW()),
(3, 20, 5, NOW());

---------------------------------------------------------
-- Indexes để tăng performance
---------------------------------------------------------
-- User
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- Product
CREATE INDEX idx_products_name ON products(name);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_status ON products(status);

-- Inventory
CREATE INDEX idx_inventory_product_id ON inventory(product_id);
CREATE INDEX idx_inventory_quantity ON inventory(quantity);

-- Orders
CREATE INDEX idx_orders_order_code ON orders(order_code);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_employee_id ON orders(employee_id);
CREATE INDEX idx_orders_order_date ON orders(order_date);

-- Order Items
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_order_items_product_id ON order_items(product_id);
