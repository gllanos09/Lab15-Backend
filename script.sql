-- Script de datos de prueba - Mini Marketplace
-- Ejecutar despues de levantar el backend (sequelize.sync crea las tablas)

INSERT INTO roles (nombre, createdAt, updatedAt) VALUES
('ADMIN', NOW(), NOW()),
('CUSTOMER', NOW(), NOW());

INSERT INTO categories (nombre, descripcion, createdAt, updatedAt) VALUES
('Laptops', 'Computadoras portatiles', NOW(), NOW()),
('Smartphones', 'Telefonos inteligentes', NOW(), NOW()),
('Audio', 'Audifonos y parlantes', NOW(), NOW()),
('Accesorios', 'Perifericos y complementos', NOW(), NOW());

INSERT INTO products (nombre, precio, descripcion, imageUrl, CategoryId, createdAt, updatedAt) VALUES
('Laptop Lenovo IdeaPad 3', 2199.00, 'Laptop de 15.6 pulgadas con procesador Ryzen 5 y 16GB de RAM', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80', 1, NOW(), NOW()),
('MacBook Air M2', 5499.00, 'Ultraligera con chip M2 y hasta 18 horas de bateria', 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80', 1, NOW(), NOW()),
('Samsung Galaxy A55', 1499.90, 'Pantalla Super AMOLED de 6.6 pulgadas y camara de 50MP', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80', 2, NOW(), NOW()),
('iPhone 15', 4299.00, 'Chip A16 Bionic, Dynamic Island y puerto USB-C', 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&q=80', 2, NOW(), NOW()),
('Audifonos Sony WH-1000XM5', 1299.00, 'Cancelacion de ruido lider y 30 horas de autonomia', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80', 3, NOW(), NOW()),
('Parlante JBL Flip 6', 499.00, 'Parlante bluetooth portatil resistente al agua IP67', 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80', 3, NOW(), NOW()),
('Teclado mecanico Logitech G413', 329.90, 'Switches tactiles con retroiluminacion y estructura de aluminio', 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80', 4, NOW(), NOW()),
('Smartwatch Xiaomi Mi Band 9', 199.90, 'Pulsera inteligente con monitoreo de salud', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80', 4, NOW(), NOW());
