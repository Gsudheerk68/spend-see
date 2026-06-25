# ⚡ SpendSmart - Quick Start Cheat Sheet

## 🚀 Get Running in 5 Minutes

### 1️⃣ Install Dependencies
```bash
npm install
```

### 2️⃣ Setup Environment
Create `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/spendsmart
PORT=5000
JWT_SECRET=your-secret-key-123
NODE_ENV=development
```

### 3️⃣ Start Server
```bash
npm run dev
```

Server starts at: **http://localhost:5000**

### 4️⃣ Open Frontend
```
Open: expense-tracker-updated.html in browser
```

### 5️⃣ Create Account
- Signup with email/password
- Start tracking expenses!

---

## 📋 File Reference

| File | Purpose |
|------|---------|
| `server.js` | Backend API server |
| `package.json` | Dependencies |
| `.env.example` | Environment template |
| `expense-tracker-updated.html` | Frontend application |
| `init-db.js` | Database setup script |
| `SETUP_GUIDE.md` | Full setup guide |
| `README.md` | Project overview |

---

## 🔑 Environment Variables

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/spendsmart

# Server
PORT=5000
NODE_ENV=development

# Security
JWT_SECRET=change-this-to-random-string-in-production
```

### Get Strong Random Secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 📦 NPM Commands

```bash
# Install dependencies
npm install

# Start server (production)
npm start

# Start server (development with auto-reload)
npm run dev

# Initialize database
node init-db.js
```

---

## 🗄️ MongoDB Setup

### Option 1: Local MongoDB
```bash
# macOS
brew services start mongodb-community

# Windows - use MongoDB installer
# Linux
sudo systemctl start mongod
```

### Option 2: MongoDB Atlas (Free Cloud)
1. Create account: https://www.mongodb.com/cloud/atlas
2. Create cluster
3. Create user & get connection string
4. Add to `.env`: `MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/spendsmart`

---

## 🔌 Test API Endpoints

### Signup
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John",
    "email": "john@example.com",
    "password": "test123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "test123"
  }'
```
Copy the `token` from response.

### Get Expenses (use token from login)
```bash
curl -X GET http://localhost:5000/api/expenses \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Add Expense
```bash
curl -X POST http://localhost:5000/api/expenses \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "date": "2024-01-15",
    "amount": 500,
    "description": "Lunch",
    "category": "Food",
    "mode": "Cash"
  }'
```

---

## 🎨 Frontend Configuration

In `expense-tracker-updated.html`, find line ~830:
```javascript
const API_BASE = 'http://localhost:5000/api';
```

### Change for different environments:
```javascript
// Local development
const API_BASE = 'http://localhost:5000/api';

// Production
const API_BASE = 'https://your-domain.com/api';

// Remote server
const API_BASE = 'https://api.yourdomain.com/v1';
```

---

## 🐛 Common Issues & Fixes

### MongoDB Not Connected
```
Error: connect ECONNREFUSED
```
**Fix:**
```bash
# Check if MongoDB is running
mongod
# OR use MongoDB Atlas connection string
```

### Port 5000 Already in Use
```bash
# Find process
lsof -i :5000

# Kill it
kill -9 <PID>

# OR use different port
PORT=3000 npm start
```

### CORS Error in Console
**Fix:** Update `API_BASE` URL to match your server

### Token Invalid / Expired
**Fix:** User needs to login again

### Cannot Load Frontend
**Fix:** Open HTML file with http:// not file:// protocol
```bash
# Use Python server
python -m http.server 8000
# Then visit: http://localhost:8000/expense-tracker-updated.html
```

---

## 📊 API Quick Reference

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | `/auth/signup` | ❌ | Create account |
| POST | `/auth/login` | ❌ | Login |
| GET | `/expenses` | ✅ | Get all expenses |
| POST | `/expenses` | ✅ | Add expense |
| PUT | `/expenses/:id` | ✅ | Update expense |
| DELETE | `/expenses/:id` | ✅ | Delete expense |
| GET | `/stats` | ✅ | Get dashboard stats |
| GET | `/user` | ✅ | Get profile |
| PUT | `/user` | ✅ | Update profile |
| GET | `/report/:month` | ✅ | Monthly report |

---

## 🚀 Deploy Quick Commands

### Heroku
```bash
heroku login
heroku create your-app-name
git push heroku main
heroku addons:create mongolab
heroku logs --tail
```

### Railway
1. Push to GitHub
2. Connect to Railway.app
3. Add MongoDB plugin
4. Deploy!

### DigitalOcean
```bash
# SSH into server
ssh root@your_ip

# Install Node
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MongoDB
sudo apt-get install -y mongodb

# Clone and run
git clone your-repo
cd your-repo
npm install
npm start
```

---

## 🔐 Production Checklist

- [ ] Change `JWT_SECRET` to random string
- [ ] Use `NODE_ENV=production`
- [ ] Use MongoDB Atlas (not local)
- [ ] Enable HTTPS
- [ ] Update `API_BASE` to production URL
- [ ] Set proper CORS origin
- [ ] Add rate limiting
- [ ] Setup monitoring
- [ ] Enable database backups
- [ ] Use strong passwords

---

## 📈 Database Indexes Created

Auto-created for performance:
- `users.email` (unique)
- `expenses.userId`
- `expenses.date`
- `expenses.userId + date` (compound)
- `expenses.category`

---

## 💡 Tips & Tricks

### Backup Database
```bash
# MongoDB local backup
mongodump --db spendsmart

# MongoDB Atlas - automatic backups enabled
```

### View Database
```bash
# Connect to local MongoDB
mongosh

# Select database
use spendsmart

# View users
db.users.find()

# View expenses
db.expenses.find()
```

### Reset Database
```bash
# DANGER - deletes all data!
node -e "
const mongoose = require('mongoose');
const uri = 'mongodb://localhost:27017/spendsmart';
mongoose.connect(uri).then(() => {
  mongoose.connection.dropDatabase();
  console.log('Database deleted');
  process.exit();
});
"
```

### Monitor Requests
Add this to `server.js`:
```javascript
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.path}`);
  next();
});
```

---

## 📚 Resources

- [Express.js](https://expressjs.com/) - Web framework
- [Mongoose](https://mongoosejs.com/) - MongoDB ODM
- [MongoDB](https://docs.mongodb.com/) - Database
- [JWT](https://jwt.io/) - Authentication
- [bcryptjs](https://www.npmjs.com/package/bcryptjs) - Password hashing

---

## 🎯 Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Create `.env` file
3. ✅ Start MongoDB
4. ✅ Start server: `npm run dev`
5. ✅ Open `expense-tracker-updated.html`
6. ✅ Create account & start tracking!

---

## 🆘 Need Help?

1. Check [SETUP_GUIDE.md](./SETUP_GUIDE.md)
2. Review error messages in console
3. Check troubleshooting section above
4. Verify MongoDB is running
5. Clear browser cache
6. Restart server

---

**Keep it simple. Track your spending. Save more money! 💰**

---

### Quick Link Reference
```
Frontend: expense-tracker-updated.html
Backend: http://localhost:5000
API Docs: http://localhost:5000/api
MongoDB: localhost:27017/spendsmart
```

**Version 1.0.0** | **Ready to Deploy** ✅
