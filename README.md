# 🚀 Employee Management System with Attrition Prediction

AI-powered Employee Management System with predictive analytics for employee attrition.

## 🌟 Features

- **Employee Management** - Complete CRUD operations
- **Department Management** - Organize employees by departments
- **Attendance Tracking** - Mark and monitor daily attendance
- **Leave Management** - Apply, approve, and track leaves
- **Salary Processing** - Manage employee salaries
- **🎯 Attrition Prediction** - AI-powered prediction of employee turnover risk
- **Real-time Notifications** - Stay updated on system activities
- **Analytics Dashboard** - Visual insights and reports

## 🛠️ Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- Framer Motion
- Recharts
- Axios

### Backend
- Node.js & Express
- MongoDB & Mongoose
- JWT Authentication
- bcryptjs

## 📦 Deployment on Render

### Prerequisites
1. GitHub account
2. Render account (https://render.com)
3. MongoDB Atlas account

### Step-by-Step Deployment

#### 1. Setup MongoDB Atlas
1. Create account at https://mongodb.com/cloud/atlas
2. Create free cluster (M0)
3. Create database user
4. Whitelist all IPs: `0.0.0.0/0`
5. Get connection string

#### 2. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_REPO_URL
git push -u origin main
```

#### 3. Deploy Backend on Render
1. New → Web Service
2. Connect GitHub repo
3. Configure:
   - Name: `ems-backend`
   - Root Directory: `server`
   - Build Command: `npm install`
   - Start Command: `npm start`
4. Add Environment Variables:
   ```
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=min_32_char_secret
   JWT_REFRESH_SECRET=min_32_char_secret
   JWT_EXPIRE=1d
   JWT_REFRESH_EXPIRE=7d
   NODE_ENV=production
   CLIENT_URL=(add after frontend deployment)
   ```
5. Deploy

#### 4. Deploy Frontend on Render
1. New → Static Site
2. Connect GitHub repo
3. Configure:
   - Name: `ems-frontend`
   - Root Directory: `client`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
4. Add Environment Variable:
   ```
   VITE_API_URL=https://your-backend-url.onrender.com/api
   ```
5. Deploy

#### 5. Connect Services
1. Update backend `CLIENT_URL` with frontend URL
2. Backend will auto-redeploy

## 🧪 Testing

1. Visit frontend URL
2. Login with default credentials:
   - Email: `admin@ems.com`
   - Password: `admin123`
3. Test all features

## 📱 Local Development

### Backend
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your values
npm run dev
```

### Frontend
```bash
cd client
npm install
cp .env.example .env
# Edit .env with backend URL
npm run dev
```

## 🔐 Security Notes

- Never commit `.env` files
- Use strong JWT secrets (32+ characters)
- Change default admin password
- Enable MongoDB IP whitelist in production

## 📄 License

MIT License

## 👨‍💻 Author

**Zaid Khan**  
Parul University  
Computer Science & Engineering

## 🐛 Known Issues

- Free tier on Render spins down after 15 minutes
- First request after sleep takes ~30 seconds
- Consider upgrading to paid tier for production

## 📞 Support

For issues, check:
1. Render logs (Services → Logs)
2. Browser console for frontend errors
3. MongoDB Atlas connection