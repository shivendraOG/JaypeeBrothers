# Prescription Management Backend

REST API for the Digital Prescription Management Platform.

## Setup

1. Install dependencies:
\`\`\`
npm install
\`\`\`

2. Create `.env` file with required variables (see `.env.example`)

3. Start MongoDB service:
\`\`\`
mongod
\`\`\`

4. Run development server:
\`\`\`
npm run dev
\`\`\`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Prescriptions
- `POST /api/prescriptions` - Create prescription (Doctor only)
- `GET /api/prescriptions/patient/:patientId` - Get patient prescriptions
- `GET /api/prescriptions/:prescriptionId` - Get prescription details
- `PUT /api/prescriptions/:prescriptionId` - Update prescription (Doctor only)
- `GET /api/prescriptions` - Search prescriptions

### Patients
- `GET /api/patients/:patientId` - Get patient profile
- `PUT /api/patients/:patientId` - Update patient profile
- `GET /api/patients/:patientId/history` - Get patient medical history

### Doctors
- `GET /api/doctors/:doctorId` - Get doctor profile
- `PUT /api/doctors/:doctorId` - Update doctor profile
- `GET /api/doctors/:doctorId/patients` - Get doctor's patients
- `POST /api/doctors/medical-record` - Add medical record
