const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');
const Product = require('./models/Product');

const sampleProducts = [
  {
    name: 'AeroPulse Wireless ANC Headphones',
    description: 'Studio-grade hybrid active noise-cancelling over-ear headphones with 40-hour battery life and spatial audio.',
    price: 199.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    stock: 25
  },
  {
    name: 'ChronoFit Pro Smartwatch',
    description: 'AMOLED display fitness tracker with heart-rate telemetry, GPS navigation, and 10-day battery endurance.',
    price: 149.50,
    category: 'Wearables',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    stock: 18
  },
  {
    name: 'KeyCraft Mechanical RGB Keyboard',
    description: 'Hot-swappable 75% aluminum wireless mechanical keyboard with tactile switches and PBT keycaps.',
    price: 119.00,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600&q=80',
    stock: 30
  },
  {
    name: 'Nomad Weatherproof Tech Backpack',
    description: '24L ballistic nylon commuter backpack with padded 16-inch laptop vault and hidden anti-theft pocket.',
    price: 89.99,
    category: 'Lifestyle',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
    stock: 40
  },
  {
    name: 'Lumina Desk Ambient Light Bar',
    description: 'Asymmetric optical monitor light bar with stepless color temperature control and zero screen glare.',
    price: 59.00,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80',
    stock: 22
  },
  {
    name: 'SonicCore Portable Bluetooth Speaker',
    description: 'IP67 waterproof 360-degree stereo speaker with deep bass radiators and USB-C fast charging.',
    price: 79.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80',
    stock: 15
  }
];

async function seedDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await User.deleteMany({});
    await Product.deleteMany({});

    await User.create({
      name: 'Admin User',
      email: 'admin@shopsphere.com',
      password: 'password123',
      role: 'admin'
    });

    await User.create({
      name: 'Pranabesh Basu',
      email: 'user@shopsphere.com',
      password: 'password123',
      role: 'user'
    });

    await Product.insertMany(sampleProducts);
    console.log('Database seeded successfully!');
    console.log('Admin Login: admin@shopsphere.com / password123');
    console.log('User Login:  user@shopsphere.com / password123');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seedDB();
