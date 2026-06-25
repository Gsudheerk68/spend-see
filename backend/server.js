const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/spendsmart';
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect(MONGODB_URI)
  .then(() => console.log('✓ MongoDB connected'))
  .catch(err => console.error('MongoDB error:', err));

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
  date: { type: String, required: true }, // Format: YYYY-MM-DD
  mode: { type: String, enum: ['Cash', 'Card', 'UPI', 'Online'], required: true },
  notes: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);
const Expense = mongoose.model('Expense', expenseSchema);

// ─── MIDDLEWARE ───────────────────────────────────
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'No token provided' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.user = user;
    next();
  });
};

// ─── AUTH ROUTES ───────────────────────────────────
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'All fields required' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      name,
      email,
      password: hashedPassword
    });

    await user.save();

    const token = jwt.sign(
      { id: user._id, email: user.email, name: user.name },
      JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        budget: user.budget,
        income: user.income,
        savingsGoal: user.savingsGoal
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, name: user.name },
      JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        budget: user.budget,
        income: user.income,
        savingsGoal: user.savingsGoal
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ─── EXPENSE ROUTES ───────────────────────────────

// Get all expenses for current user
app.get('/api/expenses', authenticateToken, async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.user.id })
      .sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get expenses by month
app.get('/api/expenses/month/:month', authenticateToken, async (req, res) => {
  try {
    const { month } = req.params;
    const expenses = await Expense.find({
      userId: req.user.id,
      date: { $regex: `^${month}` }
    }).sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add new expense
app.post('/api/expenses', authenticateToken, async (req, res) => {
  try {
    const { description, amount, category, date, mode, notes } = req.body;

    if (!description || !amount || !category || !date || !mode) {
      return res.status(400).json({ error: 'All required fields must be provided' });
    }

    const expense = new Expense({
      userId: req.user.id,
      description,
      amount: parseFloat(amount),
      category,
      date,
      mode,
      notes: notes || ''
    });

    await expense.save();
    res.status(201).json({ message: 'Expense added', expense });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update expense
app.put('/api/expenses/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { description, amount, category, date, mode, notes } = req.body;

    const expense = await Expense.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      {
        description,
        amount: parseFloat(amount),
        category,
        date,
        mode,
        notes: notes || ''
      },
      { new: true }
    );

    if (!expense) {
      return res.status(404).json({ error: 'Expense not found' });
    }

    res.json({ message: 'Expense updated', expense });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete expense
app.delete('/api/expenses/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const expense = await Expense.findOneAndDelete(
      { _id: id, userId: req.user.id }
    );

    if (!expense) {
      return res.status(404).json({ error: 'Expense not found' });
    }

    res.json({ message: 'Expense deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get expense statistics
app.get('/api/stats', authenticateToken, async (req, res) => {
  try {
    const { period = 'month' } = req.query;
    const now = new Date();
    let startDate;

    if (period === 'month') {
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    } else if (period === 'year') {
      startDate = new Date(now.getFullYear(), 0, 1);
    } else {
      startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000); // 7 days
    }

    const startDateStr = startDate.toISOString().split('T')[0];
    const currentDateStr = now.toISOString().split('T')[0];

    const expenses = await Expense.find({
      userId: req.user.id,
      date: { $gte: startDateStr, $lte: currentDateStr }
    });

    const user = await User.findById(req.user.id);

    const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const categoryBreakdown = {};
    const modeBreakdown = {};

    expenses.forEach(exp => {
      categoryBreakdown[exp.category] = (categoryBreakdown[exp.category] || 0) + exp.amount;
      modeBreakdown[exp.mode] = (modeBreakdown[exp.mode] || 0) + exp.amount;
    });

    res.json({
      totalSpent,
      budget: user.budget,
      remaining: Math.max(user.budget - totalSpent, 0),
      percentageUsed: ((totalSpent / user.budget) * 100).toFixed(1),
      transactionCount: expenses.length,
      averagePerTransaction: expenses.length > 0 ? (totalSpent / expenses.length).toFixed(2) : 0,
      categoryBreakdown,
      modeBreakdown,
      income: user.income,
      savingsGoal: user.savingsGoal
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ─── USER ROUTES ──────────────────────────────────

// Get current user
app.get('/api/user', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update user profile
app.put('/api/user', authenticateToken, async (req, res) => {
  try {
    const { name, budget, income, savingsGoal } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        name: name || undefined,
        budget: budget !== undefined ? parseFloat(budget) : undefined,
        income: income !== undefined ? parseFloat(income) : undefined,
        savingsGoal: savingsGoal !== undefined ? parseFloat(savingsGoal) : undefined
      },
      { new: true }
    ).select('-password');

    res.json({ message: 'Profile updated', user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ─── REPORT ROUTES ────────────────────────────────

// Get monthly report
app.get('/api/report/:month', authenticateToken, async (req, res) => {
  try {
    const { month } = req.params;
    const expenses = await Expense.find({
      userId: req.user.id,
      date: { $regex: `^${month}` }
    });

    const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const categoryBreakdown = {};
    const modeBreakdown = {};

    expenses.forEach(exp => {
      categoryBreakdown[exp.category] = (categoryBreakdown[exp.category] || 0) + exp.amount;
      modeBreakdown[exp.mode] = (modeBreakdown[exp.mode] || 0) + exp.amount;
    });

    res.json({
      month,
      totalSpent,
      transactionCount: expenses.length,
      averagePerDay: (totalSpent / 30).toFixed(2),
      categoryBreakdown,
      modeBreakdown,
      expenses
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ─── SERVER ───────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 SpendSmart Backend running on http://localhost:${PORT}`);
  console.log(`📚 API Base URL: http://localhost:${PORT}/api`);
  console.log(`💾 Database: ${MONGODB_URI}\n`);
});

module.exports = app;
