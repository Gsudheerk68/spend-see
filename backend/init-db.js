// MongoDB Initialization Script for SpendSmart
// Run this file: node init-db.js

const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/spendsmart';

// ─── SCHEMAS ───────────────────────────────────────
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  budget: { type: Number, default: 10000 },
  savingsGoal: { type: Number, default: 0 },
  income: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

const expenseSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  description: { type: String, required: true },
  amount: { type: Number, required: true },
  category: { type: String, required: true },
  date: { type: String, required: true },
  mode: { type: String, enum: ['Cash', 'Card', 'UPI', 'Online'], required: true },
  notes: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);
const Expense = mongoose.model('Expense', expenseSchema);

// ─── INITIALIZATION ────────────────────────────────
async function initializeDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('✓ Connected to MongoDB');

    // Create indexes
    console.log('📑 Creating indexes...');

    // User indexes
    await User.collection.createIndex({ email: 1 }, { unique: true });
    console.log('  ✓ User email index created');

    // Expense indexes
    await Expense.collection.createIndex({ userId: 1 });
    console.log('  ✓ Expense userId index created');

    await Expense.collection.createIndex({ date: 1 });
    console.log('  ✓ Expense date index created');

    await Expense.collection.createIndex({ userId: 1, date: 1 });
    console.log('  ✓ Expense userId + date compound index created');

    await Expense.collection.createIndex({ category: 1 });
    console.log('  ✓ Expense category index created');

    // Display collection stats
    const userCount = await User.countDocuments();
    const expenseCount = await Expense.countDocuments();

    console.log('\n📊 Database Status:');
    console.log(`  • Users: ${userCount}`);
    console.log(`  • Expenses: ${expenseCount}`);

    console.log('\n✅ Database initialization complete!');
    console.log('\n📝 Collections Created:');
    console.log('  • users');
    console.log('  • expenses');

    console.log('\n🔑 Indexes Created:');
    console.log('  • users.email (unique)');
    console.log('  • expenses.userId');
    console.log('  • expenses.date');
    console.log('  • expenses.userId + date');
    console.log('  • expenses.category');

    process.exit(0);
  } catch (error) {
    console.error('❌ Database initialization failed:', error.message);
    process.exit(1);
  }
}

// Run initialization
initializeDatabase();
