require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./src/config/db');
const Product = require('./src/models/Product');
const User = require('./src/models/User');
const bcrypt = require('bcryptjs');

const seed = async () => {
  await connectDB();
  await Product.deleteMany();
  await User.deleteMany();

  const adminPass = await bcrypt.hash('admin123', 10);
  const userPass = await bcrypt.hash('user123', 10);

  const admin = await User.create({ name: 'Admin', email: 'admin@example.com', password: adminPass, role: 'admin' });
  const user = await User.create({ name: 'User', email: 'user@example.com', password: userPass, role: 'user' });

  const products = [
    { name: 'Red T-Shirt', description: 'Comfortable cotton tee', price: 19.99, category: 'clothing', stock: 50, rating: 4.2, ratingsCount: 34, imageUrl: 'https://via.placeholder.com/400x300?text=Red+T-Shirt' },
    { name: 'Blue Jeans', description: 'Stylish denim', price: 49.99, category: 'clothing', stock: 30, rating: 4.5, ratingsCount: 87, imageUrl: 'https://via.placeholder.com/400x300?text=Blue+Jeans' },
    { name: 'Wireless Mouse', description: 'Ergonomic mouse', price: 29.99, category: 'electronics', stock: 100, rating: 4.1, ratingsCount: 212, imageUrl: 'https://via.placeholder.com/400x300?text=Wireless+Mouse' },
  ];

  await Product.insertMany(products);
  console.log('Seeded DB');
  // create default categories
  const Category = require('./src/models/Category');
  await Category.deleteMany();
  await Category.insertMany([{ name: 'clothing', slug: 'clothing' }, { name: 'electronics', slug: 'electronics' }, { name: 'home', slug: 'home' }]);
  process.exit();
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
