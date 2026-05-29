# 🚀 Digital Prescription Management Platform - Setup Guide

Welcome! This guide will help you get the platform running locally.

## ✅ Prerequisites

- **Node.js** v18+ ([Download](https://nodejs.org))
- **npm** (comes with Node.js)
- **MongoDB** (local or [Atlas](https://www.mongodb.com/cloud/atlas))

## 📁 Project Structure

```
JaypeeBrothers/
├── backend/              # Node.js/Express API server
├── frontend/             # Next.js React application
└── README.md
```

## 🔧 Quick Start (2 Minutes)

### Step 1: Start MongoDB

**Option A: Local MongoDB**
```bash
mongod
```

**Option B: MongoDB Atlas (Cloud)**
- Update `.env` in backend with your MongoDB Atlas connection string

### Step 2: Start Backend Server

```bash
cd backend
npm run dev
```

Backend will be available at: `http://localhost:5000`

### Step 3: Start Frontend Server (New Terminal)

```bash
cd frontend
npm run dev
```

Frontend will be available at: `http://localhost:3000`

### Step 4: Access Application

Open your browser and navigate to: **http://localhost:3000**

## 📝 Test Credentials

### Register New Account
1. Go to http://localhost:3000
2. Click "Register"
3. Choose "Patient" or "Doctor"
4. Fill in the form and submit

### Or Use Demo Accounts (After Creating)
- Create accounts through the registration page

## 🎯 Features to Test

### As a Patient
- ✅ Login/Register
- ✅ View personal prescriptions
- ✅ View prescription details
- ✅ Access medical history
- ✅ View doctor information

### As a Doctor
- ✅ Login/Register (select Doctor role)
- ✅ View dashboard
- ✅ Create new prescriptions
- ✅ Manage patient list
- ✅ Edit prescription details

## 🗄️ Database Setup

### MongoDB Collections (Auto-created)

The application will automatically create these collections:

1. **users** - Stores patient and doctor accounts
2. **prescriptions** - Stores all prescriptions
3. **medicalrecords** - Stores patient medical history

### Sample Data Structure

```javascript
// User Document
{
  firstName: "John",
  lastName: "Doe",
  email: "john@example.com",
  password: "hashed_password",
  role: "patient",
  phone: "123-456-7890",
  dateOfBirth: "1990-01-15",
  createdAt: "2026-05-27"
}

// Prescription Document
{
  prescriptionNumber: "RX-1716816617000",
  doctor: ObjectId("..."),
  patient: ObjectId("..."),
  medications: [
    {
      name: "Aspirin",
      dosage: "500mg",
      frequency: "Twice daily",
      duration: "7 days"
    }
  ],
  diagnosis: "Mild fever and pain",
  status: "active",
  issueDate: "2026-05-27",
  expiryDate: "2026-06-27"
}
```

## 📱 API Endpoints Reference

### Auth
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login

### Prescriptions
- `POST /api/prescriptions` - Create
- `GET /api/prescriptions/patient/:id` - Get by patient
- `GET /api/prescriptions/:id` - Get details
- `PUT /api/prescriptions/:id` - Update
- `GET /api/prescriptions` - Search

### Patient
- `GET /api/patients/:id` - Get profile
- `PUT /api/patients/:id` - Update profile
- `GET /api/patients/:id/history` - Medical history

### Doctor
- `GET /api/doctors/:id` - Get profile
- `PUT /api/doctors/:id` - Update profile
- `GET /api/doctors/patients` - List patients
- `POST /api/doctors/medical-record` - Add record

## 🐛 Troubleshooting

### Backend won't start
```bash
# Clear node_modules and reinstall
cd backend
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
npm run dev
```

### Frontend won't load
```bash
# Clear node_modules and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
npm run dev
```

### MongoDB connection error
- Ensure MongoDB service is running
- Check MONGODB_URI in backend/.env
- For Atlas: Update connection string with correct credentials

### Port already in use
- Backend (5000): Kill process or use different port
- Frontend (3000): Kill process or use different port

## 🔒 Environment Files

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/prescription_db
JWT_SECRET=prescription_platform_secret_key_2026
JWT_EXPIRE=7d
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_API_TIMEOUT=30000
```

## 📚 Development Commands

### Backend
```bash
npm run dev      # Start development server
npm start        # Start production server
npm test         # Run tests
```

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production build
npm run lint     # Run ESLint
```

## 🚀 Production Deployment

### Backend
```bash
cd backend
npm install --production
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm start
```

## 📖 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [JWT Guide](https://jwt.io/)

## ✨ Key Features Implemented

✅ **Authentication** - JWT-based login/register
✅ **Role-Based Access** - Patient & Doctor roles
✅ **Prescriptions** - Create, read, update operations
✅ **Medical History** - Track patient records
✅ **Search & Filter** - Find prescriptions easily
✅ **Responsive UI** - Works on all devices
✅ **Secure** - Password hashing & token validation

## 🎓 Next Steps

1. **Test the platform** - Create accounts and test features
2. **Explore the code** - Check backend/frontend structure
3. **Customize** - Add your own features and modifications
4. **Deploy** - Follow production deployment steps

---

**Happy coding! 🎉**

For issues or questions, refer to the README.md files in backend/ and frontend/ directories.
