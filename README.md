# 💰 SpendSmart - Expense Tracker Application

A modern, full-stack expense tracking application with real-time dashboard, budget management, savings goals, AI-powered financial insights, and comprehensive reporting.

![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![Node](https://img.shields.io/badge/Node.js-14%2B-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)

---

## 🌟 Features

### 💸 Expense Management
- ✅ Add, edit, delete expenses with detailed information
- ✅ Categorize expenses (Food, Transport, Shopping, Utilities, Entertainment, Health, Other)
- ✅ Track payment modes (Cash, Card, UPI, Online)
- ✅ Add optional notes to transactions
- ✅ Real-time expense list with filtering

### 📊 Dashboard & Analytics
- ✅ Visual dashboard with spending overview
- ✅ Category-wise spending breakdown with charts
- ✅ Payment mode analysis
- ✅ Budget tracking with percentage used
- ✅ Remaining budget calculation
- ✅ Average transaction amount

### 🎯 Savings & Goals
- ✅ Set monthly income targets
- ✅ Define savings goals
- ✅ Calculate savings rate
- ✅ Track progress towards goals
- ✅ Category-wise spending breakdown for savings planning

### 📈 Reports & Export
- ✅ Generate monthly expense reports
- ✅ Download as CSV for Excel analysis
- ✅ Export as PDF for printing/sharing
- ✅ Category and payment mode summaries
- ✅ Daily average calculation

### 🤖 AI Financial Advisor
- ✅ Get spending insights powered by Claude AI
- ✅ Personalized savings tips
- ✅ Budget forecast and recommendations
- ✅ Financial risk analysis
- ✅ Actionable money-saving strategies

### 🔐 User Management
- ✅ Secure user registration & login
- ✅ JWT-based authentication
- ✅ Password encryption with bcryptjs
- ✅ Profile customization
- ✅ Session persistence

### 🎨 User Interface
- ✅ Dark mode optimized design
- ✅ Responsive layout (desktop & mobile)
- ✅ Smooth animations and transitions
- ✅ Intuitive navigation
- ✅ Real-time notifications

---

## 🏗️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT + bcryptjs
- **Validation**: Mongoose schemas
- **CORS**: Enabled for cross-origin requests

### Frontend
- **HTML5, CSS3, Vanilla JavaScript**
- **Chart.js** - Data visualization
- **jsPDF** - PDF export
- **Anthropic Claude API** - AI insights

---

## 📁 Project Structure

```
spendsmart/
├── server.js                 # Main Express server
├── package.json              # Dependencies
├── .env.example              # Environment template
├── init-db.js               # Database initialization
├── expense-tracker-updated.html # Frontend application
├── SETUP_GUIDE.md           # Complete setup instructions
└── README.md                # This file
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- Modern web browser

### Installation (3 minutes)

```bash
# 1. Install dependencies
npm install

# 2. Create .env file
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret

# 3. Initialize database (optional but recommended)
node init-db.js

# 4. Start server
npm run dev    # Development with auto-reload
# OR
npm start      # Production mode
```

### Frontend Setup

1. Open `expense-tracker-updated.html` in your browser
2. Update `API_BASE` URL if needed (line ~830)
3. Create account or login
4. Start tracking expenses!

---

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| [SETUP_GUIDE.md](./SETUP_GUIDE.md) | Complete installation & deployment guide |
| [API_DOCS.md](./API_DOCS.md) | Detailed API endpoint documentation |
| [DATABASE.md](./DATABASE.md) | MongoDB schema and queries |

---

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login user

### Expenses
- `GET /api/expenses` - Get all expenses
- `GET /api/expenses/month/:month` - Get by month
- `POST /api/expenses` - Add expense
- `PUT /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense

### User
- `GET /api/user` - Get profile
- `PUT /api/user` - Update profile

### Analytics
- `GET /api/stats` - Get dashboard stats
- `GET /api/report/:month` - Get monthly report

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed API documentation.

---

## 🔐 Security

✅ Passwords hashed with bcryptjs  
✅ JWT token-based authentication  
✅ Protected API endpoints  
✅ CORS configured  
✅ Environment variables for secrets  
✅ MongoDB indexes for performance  

**Production checklist:**
- [ ] Change JWT_SECRET to strong random string
- [ ] Use MongoDB Atlas (not local)
- [ ] Enable HTTPS
- [ ] Set NODE_ENV=production
- [ ] Add rate limiting
- [ ] Update CORS origin
- [ ] Enable database backups

---

## 📊 Database Schema

### Users
```
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  budget: Number,
  savingsGoal: Number,
  income: Number,
  createdAt: Date
}
```

### Expenses
```
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  description: String,
  amount: Number,
  category: String,
  date: String (YYYY-MM-DD),
  mode: String,
  notes: String,
  createdAt: Date
}
```

---

## 🚀 Deployment

### Heroku
```bash
git push heroku main
```

### Railway.app
Connect GitHub repo and deploy automatically

### DigitalOcean / AWS
1. Set up Node.js server
2. Install MongoDB
3. Run `npm install && npm start`
4. Use PM2 for process management

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed deployment instructions.

---

## 🧪 Testing

### Using cURL
```bash
# Signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"test123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"test123"}'
```

### Using Postman
Import the API endpoints and test each one with proper headers.

---

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Start MongoDB or use MongoDB Atlas connection string

### CORS Error
**Solution**: Update `API_BASE` in HTML to match server URL

### Token Expired
**Solution**: User needs to login again (token valid for 30 days)

### Port Already in Use
```bash
lsof -i :5000  # Find process
kill -9 <PID>  # Kill it
```

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for more troubleshooting.

---

## 💡 Usage Examples

### Adding an Expense
1. Go to "Expenses" page
2. Fill in date, amount, description, category, mode
3. Click "Add Expense"
4. View in real-time list

### Viewing Analytics
1. Dashboard shows summary cards
2. Charts show category and mode breakdown
3. Savings page shows goals and progress
4. Reports page generates detailed monthly reports

### Getting AI Insights
1. Go to "AI Advisor" page
2. Click "Get Insights" for spending analysis
3. Click "Get Tips" for savings recommendations
4. Click "Get Forecast" for budget prediction

---

## 🤝 Contributing

This is a personal finance application. Feel free to:
- Report bugs
- Suggest features
- Improve documentation
- Optimize code

---

## 📄 License

This project is open source and available under the MIT License.

---

## 📞 Support

- **Documentation**: Check [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- **Issues**: Review troubleshooting section
- **Database Help**: See [Database Docs](https://docs.mongodb.com)
- **API Help**: See [Express Docs](https://expressjs.com)

---

## 🎯 Future Enhancements

- [ ] Mobile app (React Native)
- [ ] Multi-currency support
- [ ] Bill reminders & alerts
- [ ] Recurring expenses
- [ ] Budget categories with limits
- [ ] Receipt image upload
- [ ] OCR for receipt parsing
- [ ] Sharing with family members
- [ ] Real-time collaboration
- [ ] Advanced analytics & ML predictions

---

## 📈 Project Stats

- **Lines of Code**: 2000+
- **API Endpoints**: 13
- **Database Collections**: 2
- **Frontend Pages**: 6
- **Security Features**: 5+

---

**Made with ❤️ for better financial management**

---

## ⭐ Show Your Support

If you find this project helpful, please star it! ⭐

```
npm install
npm run dev
# Happy budgeting! 💰
```

---

**Last Updated**: 2024  
**Version**: 1.0.0  
**Status**: ✅ Production Ready
