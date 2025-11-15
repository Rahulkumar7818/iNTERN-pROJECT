-- Additional tables for Admin Panel

-- Admin Users table
CREATE TABLE IF NOT EXISTS admin_users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(100) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(255),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Product Images table (for multiple images per product)
CREATE TABLE IF NOT EXISTS product_images (
  id INT PRIMARY KEY AUTO_INCREMENT,
  product_id INT NOT NULL,
  variant_id INT NULL,
  image_url TEXT NOT NULL,
  display_order INT DEFAULT 0,
  is_primary BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  FOREIGN KEY (variant_id) REFERENCES product_variants(id) ON DELETE CASCADE
);

-- Indexes
CREATE INDEX idx_product_images_product_id ON product_images(product_id);
CREATE INDEX idx_product_images_variant_id ON product_images(variant_id);

-- Insert default admin user
-- Username: admin
-- Password: admin123 (bcrypt hash)
INSERT INTO admin_users (username, email, password_hash, full_name, is_active)
VALUES ('admin', 'admin@emistore.com', '$2a$10$i3tcS2vN.kJkLIE6BEAtQ.pqE8jw.hJPmWKDZFFQ3YlKrCLjt.pxS', 'Admin User', TRUE)
ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash);
