# Jaypee Brothers Prescription Management System

## Overview

This repository contains a full-stack digital prescription management system built for clinics, doctors, and patients. The platform supports role-based workflows, secure authentication, prescription creation, PDF generation, and patient history management.

## Architecture

```mermaid
flowchart LR
  Browser[Browser Client]
  Frontend[Next.js Frontend]
  Backend[Express Backend]
  Database[MongoDB Database]
  PDF[PDF Generator]

  Browser -->|HTTP| Frontend
  Frontend -->|REST API| Backend
  Backend -->|MongoDB Driver| Database
  Backend -->|PDFKit| PDF
```

The frontend is built with Next.js and uses client-side authentication state. The backend is an Express server that exposes REST API routes, handles JWT authorization, and produces PDF prescriptions using PDFKit.

## Feature Summary

### Authentication and Access Control
- Doctor and patient user roles
- JWT-based login and session management
- Password hashing with bcryptjs
- Authorization middleware to protect API routes

### Doctor Workflow
- Doctor dashboard with summaries and quick actions
- Create new prescriptions for patients
- Edit existing prescriptions and update status
- Download prescriptions as PDF
- Add medical records for patients
- Search prescriptions by number, diagnosis, or patient phone

### Patient Workflow
- Patient dashboard with prescriptions and status details
- View prescription details and medical history
- Download prescriptions as PDF
- Search and filter prescriptions by status or keywords
- View doctor contact information and follow-up instructions

### Prescription Management
- Unique six-digit prescription numbers prefixed with RX
- Medication information with dosage, frequency, duration, and instructions
- Prescription notes, tests, follow-ups, and expiry dates
- Status tracking for active, completed, expired, and cancelled prescriptions

## Project Structure

```text
JaypeeBrothers/
├── backend/
│   ├── package.json
│   ├── .env.example
│   └── src/
│       ├── config/
│       │   └── database.js
│       ├── controllers/
│       │   ├── authController.js
│       │   ├── doctorController.js
│       │   ├── patientController.js
│       │   └── prescriptionController.js
│       ├── middleware/
│       │   └── auth.js
│       ├── models/
│       │   ├── MedicalRecord.js
│       │   ├── Prescription.js
│       │   └── User.js
│       ├── routes/
│       │   ├── auth.js
│       │   ├── doctors.js
│       │   ├── patients.js
│       │   └── prescriptions.js
│       ├── utils/
│       │   └── pdf-generator.js
│       └── index.js
├── frontend/
│   ├── package.json
│   ├── .env.local.example
│   ├── app/
│   │   ├── layout.js
│   │   ├── page.js
│   │   ├── auth/
│   │   │   ├── login/page.js
│   │   │   └── register/page.js
│   │   ├── doctor/
│   │   │   ├── create-prescription/page.js
│   │   │   ├── dashboard/page.js
│   │   │   └── prescriptions/[id]/page.js
│   │   ├── patient/
│   │   │   ├── dashboard/page.js
│   │   │   ├── history/page.js
│   │   │   └── prescriptions/[id]/page.js
│   ├── components/
│   │   └── PrescriptionDisplay.js
│   ├── lib/
│   │   ├── api.js
│   │   └── pdf-generator.js
│   ├── utils/
│   │   ├── auth.js
│   │   └── helpers.js
│   └── styles/
│       └── globals.css
└── README.md
```

## Setup Guide

### Prerequisites
- Node.js 18 or later
- npm or yarn
- MongoDB running locally or via Atlas

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

The backend service runs on `http://localhost:5000` by default.

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend service runs on `http://localhost:3000` by default.

## Environment Variables

### Backend
Create `backend/.env` using `backend/.env.example` and set the following values:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/prescription_db
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### Frontend
Create `frontend/.env.local` using `frontend/.env.local.example` and set the following values:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_API_TIMEOUT=30000
```

## API Reference

### Authentication
- `POST /api/auth/register`
  - Register a new user
- `POST /api/auth/login`
  - Authenticate a user and return JWT token

### Prescriptions
- `POST /api/prescriptions`
  - Create prescription (doctor role required)
- `GET /api/prescriptions/patient/:patientId`
  - Retrieve prescriptions for a patient
- `GET /api/prescriptions/:prescriptionId`
  - Get prescription details
- `PUT /api/prescriptions/:prescriptionId`
  - Update prescription (doctor role required)
- `GET /api/prescriptions`
  - Search prescriptions by query, status, dates, or patient phone number
- `POST /api/prescriptions/generate-pdf`
  - Generate a PDF version of a prescription

### Patients
- `GET /api/patients/:patientId`
  - Get patient profile
- `PUT /api/patients/:patientId`
  - Update patient profile
- `GET /api/patients/:patientId/history`
  - Get medical history for a patient

### Doctors
- `GET /api/doctors/:doctorId`
  - Get doctor profile
- `PUT /api/doctors/:doctorId`
  - Update doctor profile
- `GET /api/doctors/:doctorId/patients`
  - Get patients associated with a doctor
- `POST /api/doctors/medical-record`
  - Add a medical record for a patient

## Deployment

### Build Frontend for Production

```bash
cd frontend
npm run build
```

### Start Backend in Production

```bash
cd backend
npm start
```

### Start Frontend in Production

```bash
cd frontend
npm start
```



## Application Behavior

- Frontend stores token and user information in localStorage.
- Authentication state updates propagate across routes.
- Backend validates JWT tokens and user roles before granting access.
- Search supports patient phone numbers in addition to prescriptions and diagnosis.
- PDF exports are generated from backend data and streamed to the browser.

## Notes

- Prescription values are stored with a unique `prescriptionNumber`.
- The backend retries MongoDB connection failures.
- The frontend uses Next.js App Router and Tailwind CSS for responsive layouts.
- The system is designed for both patient and doctor workflows without emoji usage.
