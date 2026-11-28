const { sequelize, Role, User, Category, Product } = require('../models');

const seed = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });

    // Roles
    const [adminRole] = await Role.findOrCreate({ where: { nombre: 'ADMIN' } });
    const [customerRole] = await Role.findOrCreate({ where: { nombre: 'CUSTOMER' } });

    // Usuarios de prueba
    await User.findOrCreate({
      where: { email: 'admin@marketplace.com' },
      defaults: { nombre: 'Administrador', password: 'admin123', RoleId: adminRole.id }
    });

    await User.findOrCreate({
      where: { email: 'cliente@marketplace.com' },
      defaults: { nombre: 'Cliente Demo', password: 'cliente123', RoleId: customerRole.id }
    });

    // Categorias
    const categorias = [
      { nombre: 'Laptops', descripcion: 'Computadoras portatiles' },
      { nombre: 'Smartphones', descripcion: 'Telefonos inteligentes' },
      { nombre: 'Audio', descripcion: 'Audifonos y parlantes' },
      { nombre: 'Accesorios', descripcion: 'Perifericos y complementos' }
    ];

    const mapaCategorias = {};
    for (const c of categorias) {
      const [cat] = await Category.findOrCreate({ where: { nombre: c.nombre }, defaults: c });
      mapaCategorias[c.nombre] = cat.id;
    }

    // Productos
    const productos = [
      {
        nombre: 'Laptop Lenovo IdeaPad 3',
        precio: 2199.00,
        descripcion: 'Laptop de 15.6 pulgadas con procesador Ryzen 5 y 16GB de RAM',
        imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80',
        categoria: 'Laptops'
      },
      {
        nombre: 'MacBook Air M2',
        precio: 5499.00,
        descripcion: 'Ultraligera con chip M2 y hasta 18 horas de bateria',
        imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80',
        categoria: 'Laptops'
      },
      {
        nombre: 'Samsung Galaxy A55',
        precio: 1499.90,
        descripcion: 'Pantalla Super AMOLED de 6.6 pulgadas y camara de 50MP',
        imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80',
        categoria: 'Smartphones'
      },
      {
        nombre: 'iPhone 15',
        precio: 4299.00,
        descripcion: 'Chip A16 Bionic, Dynamic Island y puerto USB-C',
        imageUrl: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&q=80',
        categoria: 'Smartphones'
      },
      {
        nombre: 'Audifonos Sony WH-1000XM5',
        precio: 1299.00,
        descripcion: 'Cancelacion de ruido lider y 30 horas de autonomia',
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
        categoria: 'Audio'
      },
      {
        nombre: 'Parlante JBL Flip 6',
        precio: 499.00,
        descripcion: 'Parlante bluetooth portatil resistente al agua IP67',
        imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80',
        categoria: 'Audio'
      },
      {
        nombre: 'Teclado mecanico Logitech G413',
        precio: 329.90,
        descripcion: 'Switches tactiles con retroiluminacion y estructura de aluminio',
        imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80',
        categoria: 'Accesorios'
      },
      {
        nombre: 'Smartwatch Xiaomi Mi Band 9',
        precio: 199.90,
        descripcion: 'Pulsera inteligente con monitoreo de salud',
        imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
        categoria: 'Accesorios'
      }
    ];

    for (const p of productos) {
      await Product.findOrCreate({
        where: { nombre: p.nombre },
        defaults: {
          nombre: p.nombre,
          precio: p.precio,
          descripcion: p.descripcion,
          imageUrl: p.imageUrl,
          CategoryId: mapaCategorias[p.categoria]
        }
      });
    }

    console.log('Datos de prueba insertados correctamente');
    process.exit(0);
  } catch (error) {
    console.error('Error al insertar datos de prueba:', error);
    process.exit(1);
  }
};

seed();
