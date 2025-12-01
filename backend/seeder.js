const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();

const User = require('./models/User');
const Restaurant = require('./models/Restaurant');
const SystemConfig = require('./models/SystemConfig');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ MongoDB Connected for seeding');
    } catch (err) {
        console.error('❌ MongoDB connection error:', err.message);
        process.exit(1);
    }
};

// Sample users
const users = [
    { email: 'patron@example.com', firstName: 'Patron', mobileNumber: '1234567890', password: 'test1234', userRole: 'Patron' },
    { email: 'manager@example.com', firstName: 'Manager', mobileNumber: '1234567891', password: 'test1234', userRole: 'Manager' },
    { email: 'admin@example.com', firstName: 'Admin', mobileNumber: '1234567892', password: 'test1234', userRole: 'Admin' },
];

const systemConfigs = [

    // -------------------------
    // FLAVOURS
    // -------------------------
    { type: 'Flavour', configKey: 'Vanilla', configValue: '50' },
    { type: 'Flavour', configKey: 'Chocolate', configValue: '60' },
    { type: 'Flavour', configKey: 'Strawberry', configValue: '55' },
    { type: 'Flavour', configKey: 'Coffee', configValue: '65' },
    { type: 'Flavour', configKey: 'Banana', configValue: '50' },
    { type: 'Flavour', configKey: 'Oreo', configValue: '70' },
    { type: 'Flavour', configKey: 'Bar one', configValue: '75' },

    // -------------------------
    // CONSISTENCIES
    // -------------------------
    { type: 'Consistency', configKey: 'Double thick', configValue: '15' },
    { type: 'Consistency', configKey: 'Thick', configValue: '5' },
    { type: 'Consistency', configKey: 'Milky', configValue: '0' },
    { type: 'Consistency', configKey: 'Icy', configValue: '-5' },

    // -------------------------
    // TOPPINGS
    // -------------------------
    { type: 'Topping', configKey: 'Frozen Strawberries', configValue: '20' },
    { type: 'Topping', configKey: 'Freeze-dried banana', configValue: '15' },
    { type: 'Topping', configKey: 'Oreo crumbs', configValue: '25' },
    { type: 'Topping', configKey: 'Bar one syrup', configValue: '30' },
    { type: 'Topping', configKey: 'Coffee powder with chocolate', configValue: '10' },
    { type: 'Topping', configKey: 'Chocolate vermicelli', configValue: '15' },

    // -------------------------
    // OTHER SYSTEM SETTINGS
    // -------------------------
    { type: 'MaxDrinks', configKey: 'MaxDrinksPerOrder', configValue: '10' },

    { type: 'Other', configKey: 'VATPercentage', configValue: '10' },
    { type: 'Other', configKey: 'MinOrdersForDiscount1', configValue: '3' },
    { type: 'Other', configKey: 'MinDrinksForDiscount1', configValue: '5' },
    { type: 'Other', configKey: 'DiscountPercentage1', configValue: '5' },
    { type: 'Other', configKey: 'MinOrdersForDiscount2', configValue: '5' },
    { type: 'Other', configKey: 'MinDrinksForDiscount2', configValue: '10' },
    { type: 'Other', configKey: 'DiscountPercentage2', configValue: '10' },
    { type: 'Other', configKey: 'MinOrdersForDiscount3', configValue: '10' },
    { type: 'Other', configKey: 'MinDrinksForDiscount3', configValue: '20' },
    { type: 'Other', configKey: 'DiscountPercentage3', configValue: '15' },
];

const restaurants = [
    { restaurantName: 'Milkshake Heaven' },
    { restaurantName: 'The Sweet Spot' },
];

const seedDB = async () => {
    try {
        // Clear existing data
        await User.deleteMany();
        await Restaurant.deleteMany();
        await SystemConfig.deleteMany();

        // Hash passwords
        for (let user of users) {
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(user.password, salt);
        }

        // Insert data
        await User.insertMany(users);
        await Restaurant.insertMany(restaurants);
        await SystemConfig.insertMany(systemConfigs);

        console.log('✅ Database seeded successfully!');
        process.exit();
    } catch (err) {
        console.error('❌ Seeding error:', err);
        process.exit(1);
    }
};

connectDB().then(seedDB);
