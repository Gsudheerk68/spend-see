# SpendSmart Expense Tracker - Backend Setup Guide

## 📋 Project Overview

This is a full-stack expense tracking application with:
- **Frontend**: Modern HTML/CSS/JS with real-time UI
- **Backend**: Node.js + Express API
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **AI Features**: Integration with Anthropic Claude API

---

## 🚀 Quick Start (30 minutes)

### 1. Prerequisites

Ensure you have installed:
- [Node.js](https://nodejs.org/) (v14+ recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) OR [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free cloud)
- Git (optional)

---

## 📦 Installation

### Step 1: Install Dependencies

```bash
# Navigate to your project directory
cd your-project-folder

# Install dependencies
npm install
```

This will install:
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT auth
- `cors` - Cross-origin requests
- `dotenv` - Environment variables
- `nodemon` - Auto-restart (dev)

---

### Step 2: Setup Environment Variables

Create a `.env` file in your project root:

```bash
# MongoDB Connection String
# Option A: Local MongoDB
MONGODB_URI=mongodb://localhost:27017/spendsmart

# Option B: MongoDB Atlas (Cloud - Recommended)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/spendsmart?retryWrites=true&w=majority

# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Secret (Change to a strong random string!)
JWT_SECRET=your-super-secret-key-change-this-in-production-@#$%^&*!
```

**For MongoDB Atlas:**
1. Create free account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Create a database user
4. Get connection string and replace in `.env`

---

### Step 3: Start the Server

**Development Mode (with auto-reload):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

You should see:
```
✓ MongoDB connected
🚀 SpendSmart Backend running on http://localhost:5000
📚 API Base URL: http://localhost:5000/api
💾 Database: mongodb://localhost:27017/spendsmart
```

---

## 🗄️ Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  budget: Number (default: 10000),
  savingsGoal: Number (default: 0),
  income: Number (default: 0),
  createdAt: Date
}
```

### Expenses Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference to User),
  description: String,
  amount: Number,
  category: String (Food, Transport, Shopping, etc),
  date: String (YYYY-MM-DD format),
  mode: String (Cash, Card, UPI, Online),
  notes: String,
  createdAt: Date
}
```

---

## 🔌 API Endpoints

### Authentication

**POST** `/api/auth/signup`
```json
Request:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secure123"
}

Response:
{
  "token": "eyJhbGc...",
  "user": { "id": "...", "name": "John Doe", "email": "john@example.com" }
}
```

**POST** `/api/auth/login`
```json
Request:
{
  "email": "john@example.com",
  "password": "secure123"
}

Response:
{
  "token": "eyJhbGc...",
  "user": { "id": "...", "name": "John Doe", "email": "john@example.com" }
}
```

### Expenses

**GET** `/api/expenses` - Get all expenses
```
Headers: Authorization: Bearer <token>
```

**GET** `/api/expenses/month/2024-01` - Get expenses by month
```
Headers: Authorization: Bearer <token>
```

**POST** `/api/expenses` - Add new expense
```json
Headers: Authorization: Bearer <token>

Request:
{
  "date": "2024-01-15",
  "amount": 500,
  "description": "Lunch at restaurant",
  "category": "Food",
  "mode": "Card",
  "notes": "Team lunch"
}
```

**PUT** `/api/expenses/:id` - Update expense
```
Headers: Authorization: Bearer <token>
```

**DELETE** `/api/expenses/:id` - Delete expense
```
Headers: Authorization: Bearer <token>
```

### Statistics

**GET** `/api/stats?period=month` - Get dashboard stats
```
Headers: Authorization: Bearer <token>

Response:
{
  "totalSpent": 5000,
  "budget": 10000,
  "remaining": 5000,
  "percentageUsed": "50.0",
  "transactionCount": 12,
  "categoryBreakdown": { "Food": 2000, "Transport": 1500, ... },
  "modeBreakdown": { "Cash": 2000, "Card": 3000, ... }
}
```

### User Profile

**GET** `/api/user` - Get user profile
```
Headers: Authorization: Bearer <token>
```

**PUT** `/api/user` - Update user profile
```json
Headers: Authorization: Bearer <token>

Request:
{
  "name": "John Doe",
  "budget": 15000,
  "income": 50000,
  "savingsGoal": 10000
}
```

### Reports

**GET** `/api/report/:month` - Get monthly report
```
Headers: Authorization: Bearer <token>

Response:
{
  "month": "2024-01",
  "totalSpent": 5000,
  "transactionCount": 12,
  "categoryBreakdown": { ... },
  "modeBreakdown": { ... },
  "expenses": [ ... ]
}
```

---

## 🎨 Frontend Setup

### 1. Update API Base URL

In `expense-tracker-updated.html`, find this line (around line 830):
```javascript
const API_BASE = 'http://localhost:5000/api';
```

Change to your server URL:
- **Local**: `http://localhost:5000/api`
- **Production**: `https://your-domain.com/api`

### 2. Serve Frontend

Option A: Simple HTTP Server
```bash
# Python 3
python -m http.server 8000

# Node.js
npx http-server
```

Then open: `http://localhost:8000/expense-tracker-updated.html`

Option B: Use Express (in your server.js)
```javascript
app.use(express.static('public'));
// Place HTML file in ./public folder
```

---

## 🔐 Security Best Practices

### In Production:

1. **Change JWT Secret**
   ```bash
   # Generate a strong secret
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

2. **Use HTTPS**
   ```javascript
   // Add to server.js
   const https = require('https');
   const fs = require('fs');
   
   https.createServer({
     key: fs.readFileSync('key.pem'),
     cert: fs.readFileSync('cert.pem')
   }, app).listen(443);
   ```

3. **Set Environment Variables**
   - Never commit `.env` file
   - Use production database
   - Set `NODE_ENV=production`

4. **Add Rate Limiting**
   ```bash
   npm install express-rate-limit
   ```
   ```javascript
   const rateLimit = require('express-rate-limit');
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000,
     max: 100
   });
   app.use(limiter);
   ```

5. **Enable CORS Properly**
   ```javascript
   app.use(cors({
     origin: ['https://yourdomain.com'],
     credentials: true
   }));
   ```

---

## 🧪 Testing the API

### Using cURL

```bash
# Sign up
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "test123"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "test123"
  }'

# Get expenses (use token from login response)
curl -X GET http://localhost:5000/api/expenses \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Using Postman

1. Download [Postman](https://www.postman.com/)
2. Create requests for each endpoint
3. Use `Authorization` tab → Bearer Token
4. Paste token from login response

---

## 🚀 Deployment

### Option 1: Heroku

```bash
# Install Heroku CLI
brew install heroku

# Login
heroku login

# Create app
heroku create your-app-name

# Add MongoDB addon
heroku addons:create mongolab

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### Option 2: Railway.app

1. Push code to GitHub
2. Connect GitHub to [Railway.app](https://railway.app)
3. Add MongoDB plugin
4. Deploy automatically

### Option 3: DigitalOcean / AWS

1. Set up Node.js server
2. Install MongoDB
3. Clone repository
4. Run `npm install && npm start`
5. Use PM2 for process management:
   ```bash
   npm install -g pm2
   pm2 start server.js
   pm2 save
   pm2 startup
   ```

---

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
- Start MongoDB service: `mongod` (local)
- Or use MongoDB Atlas connection string

### CORS Error
- Frontend and backend URLs must match
- Check `API_BASE` in HTML file
- Verify CORS is enabled in server.js

### Token Invalid
- Token may have expired (30 days)
- User needs to login again
- Check JWT_SECRET matches

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000

# Kill it
kill -9 <PID>
```

---

## 📞 Support & Resources

- [Express.js Docs](https://expressjs.com/)
- [Mongoose Docs](https://mongoosejs.com/)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [JWT Info](https://jwt.io/)
- [CORS Explained](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)

---

## 📝 Next Steps

1. ✅ Install dependencies
2. ✅ Setup MongoDB
3. ✅ Configure .env
4. ✅ Start server
5. ✅ Update frontend API_BASE
6. ✅ Serve frontend
7. Test signup/login
8. Test expense CRUD operations
9. Deploy to production

---

**Happy budgeting! 💰**
