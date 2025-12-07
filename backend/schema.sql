CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT,
    short_desc TEXT,
    long_desc TEXT,
    price DECIMAL(10, 2),
    image_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS enquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT INTO products (name, category, short_desc, long_desc, price, image_url) VALUES 
('Wireless Headphones', 'Electronics', 'Noise cancelling headphones', 'High quality noise cancelling headphones with 20h battery life. Perfect for travel and work.', 199.99, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80'),
('Smart Watch', 'Electronics', 'Track your fitness', 'Water resistant smart watch with heart rate monitor, GPS, and sleep tracking features.', 149.50, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80'),
('Running Shoes', 'Fashion', 'Comfortable running shoes', 'Lightweight and durable shoes for long distance running. Breathable mesh and foam sole.', 89.99, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80'),
('Laptop Backpack', 'Accessories', 'Waterproof backpack', 'Spacious backpack with laptop compartment, anti-theft pocket, and USB charging port.', 45.00, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80'),
('Gaming Mouse', 'Electronics', 'RGB Gaming Mouse', 'High precision sensor with customizable buttons and ergonomic design for long gaming sessions.', 59.99, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80'),
('Mechanical Keyboard', 'Electronics', 'Tactile switches', 'Compact mechanical keyboard with RGB lighting.', 120.00, 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80');