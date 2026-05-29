# ⚡ Quick Reference - Developer Cheatsheet

## 🚀 Getting Started (Copy & Paste)

### Terminal 1: Start Backend
```bash
cd ~/Desktop/JaypeeBrothers/backend
npm run dev
```

### Terminal 2: Start Frontend
```bash
cd ~/Desktop/JaypeeBrothers/frontend
npm run dev
```

### Terminal 3: MongoDB (if not running)
```bash
mongod
```

Then open: http://localhost:3000

---

## 🔑 Authentication Flow

```javascript
// Register
POST /api/auth/register
{
  firstName, lastName, email, password, role,
  phone, dateOfBirth,
  licenseNumber (doctor), specialization (doctor)
}

// Login
POST /api/auth/login
{ email, password }
→ Returns: { token, user }

// Use token in all requests
Authorization: Bearer <token>
```

---

## 👥 User Roles

| Feature | Patient | Doctor |
|---------|---------|--------|
| View own prescriptions | ✅ | ❌ |
| Create prescriptions | ❌ | ✅ |
| View medical history | ✅ | ❌ |
| Update profile | ✅ | ✅ |
| Manage patients | ❌ | ✅ |

---

## 📱 Frontend Routes

**Public:**
- `/` - Home
- `/auth/login` - Login
- `/auth/register` - Register

**Patient (Protected):**
- `/patient/dashboard` - Dashboard
- `/patient/prescriptions/[id]` - View prescription
- `/patient/history` - Medical history

**Doctor (Protected):**
- `/doctor/dashboard` - Dashboard
- `/doctor/create-prescription` - New prescription
- `/doctor/prescriptions/[id]` - Edit prescription

---

## 🔄 API Request Template

```bash
# Get request with auth
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:5000/api/prescriptions/patient/PATIENT_ID

# Post request with data
curl -X POST -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"key": "value"}' \
  http://localhost:5000/api/prescriptions
```

---

## 💾 Common Data Operations

### Create Prescription
```javascript
POST /api/prescriptions
Authorization: Bearer token
{
  patientId: "...",
  medications: [
    { name, dosage, frequency, duration, instructions }
  ],
  diagnosis: "...",
  notes: "...",
  expiryDate: "2026-06-27"
}
```

### Search Prescriptions
```
GET /api/prescriptions?query=fever&status=active
Authorization: Bearer token
```

### Update Prescription Status
```javascript
PUT /api/prescriptions/ID
Authorization: Bearer token
{ status: "completed" }
```

---

## 🎯 Frontend API Usage

```javascript
// Import API client
import { prescriptionAPI, authAPI } from '@/lib/api'

// Login
const res = await authAPI.login(credentials)
localStorage.setItem('token', res.data.token)

// Get prescriptions
const prescriptions = await prescriptionAPI.getByPatient(patientId)

// Create prescription
await prescriptionAPI.create(prescriptionData)

// Update prescription
await prescriptionAPI.update(prescriptionId, updateData)
```

---

## 🗂️ Backend File Structure

```
backend/src/
├── index.js              ← Start here
├── routes/               ← API endpoints
├── controllers/          ← Business logic
├── models/               ← Database schemas
├── middleware/           ← Auth, validation
└── config/               ← Database config
```

---

## 🛠️ Common Troubleshooting

| Issue | Solution |
|-------|----------|
| "Port already in use" | Kill process or change PORT in .env |
| "Cannot connect to MongoDB" | Start mongod or check connection string |
| "Token invalid" | Login again, token might be expired |
| "Module not found" | Run `npm install` in that directory |
| "CORS error" | Check CORS_ORIGIN in backend .env |

---

## 📝 Authentication in Frontend

```javascript
// Check if user is logged in
import { isAuthenticated, getUser, isDoctor } from '@/utils/auth'

if (!isAuthenticated()) {
  router.push('/auth/login')
}

// Get current user
const user = getUser()
console.log(user.role) // 'patient' or 'doctor'

// Logout
import { logout } from '@/utils/auth'
logout() // Clears token and user
```

---

## 🔐 Environment Variables

### .env files (DO NOT commit)
- `backend/.env` - Server configuration
- `frontend/.env.local` - Client configuration

### Template files (Safe to commit)
- `backend/.env.example`
- `frontend/.env.local.example`

---

## 📊 Database Collections

```javascript
// Users
{ firstName, lastName, email, password, role, ... }

// Prescriptions
{ prescriptionNumber, doctor, patient, medications, ... }

// Medical Records
{ patient, doctor, recordType, findings, ... }
```

---

## 🎨 Styling Guide

**Use Tailwind CSS classes:**
```jsx
<div className="max-w-7xl mx-auto px-4 py-8">
  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
    Click me
  </button>
</div>
```

---

## 🧪 Quick Test Cases

1. **Register** → Create account
2. **Login** → Get JWT token
3. **Create Prescription** → As doctor with patient
4. **View Prescription** → As patient
5. **Update Prescription** → As doctor
6. **View History** → As patient

---

## 📚 Documentation

- `README.md` - Project overview
- `SETUP_GUIDE.md` - Setup instructions
- `API_TESTING.md` - API examples
- `backend/README.md` - Backend docs
- `frontend/README.md` - Frontend docs
- `PROJECT_SUMMARY.md` - File structure

---

## 🚀 Deploy Checklist

- [ ] Update `.env` for production
- [ ] Set `NODE_ENV=production`
- [ ] Run `npm run build` (frontend)
- [ ] Configure MongoDB Atlas
- [ ] Set JWT_SECRET securely
- [ ] Enable HTTPS
- [ ] Test all features
- [ ] Set up monitoring
- [ ] Document deployment steps

---

## 💡 Pro Tips

1. **Use console.log for debugging** - Works in both frontend & backend
2. **Check browser DevTools** - Network tab shows API calls
3. **Use Postman** - Test APIs before frontend integration
4. **Save token from login** - Use for all subsequent requests
5. **Check backend logs** - See errors and request info
6. **Use .env.example** - Share configuration template, not actual secrets

---

## 🎯 Key Files to Remember

**Backend:**
- `src/index.js` - Start here
- `src/routes/` - Add new endpoints
- `src/models/` - Update database schema

**Frontend:**
- `app/` - Add new pages
- `lib/api.js` - API client
- `utils/auth.js` - Auth helpers

---

## ✅ Quick Validation

```bash
# Backend running?
curl http://localhost:5000/api/health

# Frontend running?
curl http://localhost:3000

# Can connect to DB?
# Check backend logs for MongoDB connection message
```

---

**Happy coding! 🎉** 

Save this as a bookmark for quick reference!
