const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

const Customer = require('./models/Customer');
const Restaurant = require('./models/Restaurant');

dotenv.config();

const seedData = async () => {
  try {
    if (!process.env.MONGO_URI) {
      console.error('MONGO_URI is not defined in environment variables');
      process.exit(1);
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding...');

    // 1. Seed Demo Customer if missing
    const demoEmail = 'demo@quickbite.com';
    let customer = await Customer.findOne({ email: demoEmail });

    if (!customer) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('Demo12345', salt);

      customer = await Customer.create({
        name: 'Demo Customer',
        email: demoEmail,
        password: hashedPassword,
        phone: '1234567890',
        address: '123 Foodie Lane, Tech City'
      });
      console.log('Demo Customer created successfully: demo@quickbite.com / Demo12345');
    } else {
      console.log('Demo Customer already exists.');
    }

    // 2. Seed Initial Restaurants if none or fewer than 3 exist
    const count = await Restaurant.countDocuments();
    if (count === 0) {
      const initialRestaurants = [
        {
          name: 'Pizza Palace',
          cuisine: 'Italian',
          rating: 4.5,
          isOpen: true
        },
        {
          name: 'Burger Hub',
          cuisine: 'American',
          rating: 4.2,
          isOpen: false
        },
        {
          name: 'Spice Garden',
          cuisine: 'Indian',
          rating: 4.7,
          isOpen: true
        }
      ];

      await Restaurant.insertMany(initialRestaurants);
      console.log('3 Initial Restaurants seeded successfully.');
    } else {
      console.log(`Restaurants already exist (${count} found).`);
    }

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exit(1);
  }
};

seedData();
