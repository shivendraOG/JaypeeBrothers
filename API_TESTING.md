# API Testing Guide

Test the Digital Prescription Management Platform API using curl or Postman.

## 🚀 Quick Test

### 1. Health Check
```bash
curl http://localhost:5000/api/health
```

Response:
```json
{"message": "Server is running"}
```

## 👤 Authentication

### Register as Patient
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "patient",
    "phone": "555-1234",
    "dateOfBirth": "1990-01-15"
  }'
```

### Register as Doctor
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Dr.",
    "lastName": "Smith",
    "email": "doctor@example.com",
    "password": "password123",
    "role": "doctor",
    "phone": "555-5678",
    "dateOfBirth": "1985-05-20",
    "licenseNumber": "MD123456",
    "specialization": "General Physician"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "doctor@example.com",
    "password": "password123"
  }'
```

Response:
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64a7c8...",
    "email": "doctor@example.com",
    "firstName": "Dr.",
    "lastName": "Smith",
    "role": "doctor"
  }
}
```

**Save the token for authenticated requests**

## 💊 Prescriptions

### Create Prescription (Doctor Only)
```bash
TOKEN="your_jwt_token_here"
PATIENT_ID="patient_id_here"

curl -X POST http://localhost:5000/api/prescriptions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "patientId": "'"$PATIENT_ID"'",
    "medications": [
      {
        "name": "Aspirin",
        "dosage": "500mg",
        "frequency": "Twice daily",
        "duration": "7 days",
        "instructions": "Take with food"
      }
    ],
    "diagnosis": "Mild fever and body pain",
    "notes": "Follow up after 3 days",
    "expiryDate": "2026-06-27"
  }'
```

### Get Patient Prescriptions
```bash
TOKEN="your_jwt_token_here"
PATIENT_ID="patient_id_here"

curl -X GET http://localhost:5000/api/prescriptions/patient/$PATIENT_ID \
  -H "Authorization: Bearer $TOKEN"
```

### Get Prescription Details
```bash
TOKEN="your_jwt_token_here"
PRESCRIPTION_ID="prescription_id_here"

curl -X GET http://localhost:5000/api/prescriptions/$PRESCRIPTION_ID \
  -H "Authorization: Bearer $TOKEN"
```

### Update Prescription (Doctor Only)
```bash
TOKEN="your_jwt_token_here"
PRESCRIPTION_ID="prescription_id_here"

curl -X PUT http://localhost:5000/api/prescriptions/$PRESCRIPTION_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "status": "completed",
    "notes": "Patient responded well to treatment"
  }'
```

### Search Prescriptions
```bash
TOKEN="your_jwt_token_here"

curl -X GET "http://localhost:5000/api/prescriptions?query=fever&status=active" \
  -H "Authorization: Bearer $TOKEN"
```

## 👥 Patient Management

### Get Patient Profile
```bash
TOKEN="your_jwt_token_here"
PATIENT_ID="patient_id_here"

curl -X GET http://localhost:5000/api/patients/$PATIENT_ID \
  -H "Authorization: Bearer $TOKEN"
```

### Update Patient Profile
```bash
TOKEN="your_jwt_token_here"
PATIENT_ID="patient_id_here"

curl -X PUT http://localhost:5000/api/patients/$PATIENT_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "phone": "555-9999",
    "address": "123 Main St",
    "city": "Springfield",
    "state": "IL",
    "zipCode": "62701"
  }'
```

### Get Patient Medical History
```bash
TOKEN="your_jwt_token_here"
PATIENT_ID="patient_id_here"

curl -X GET http://localhost:5000/api/patients/$PATIENT_ID/history \
  -H "Authorization: Bearer $TOKEN"
```

## 👨‍⚕️ Doctor Management

### Get Doctor Profile
```bash
TOKEN="your_jwt_token_here"
DOCTOR_ID="doctor_id_here"

curl -X GET http://localhost:5000/api/doctors/$DOCTOR_ID \
  -H "Authorization: Bearer $TOKEN"
```

### Get Doctor's Patients
```bash
TOKEN="your_jwt_token_here"

curl -X GET http://localhost:5000/api/doctors/patients \
  -H "Authorization: Bearer $TOKEN"
```

### Add Medical Record
```bash
TOKEN="your_jwt_token_here"

curl -X POST http://localhost:5000/api/doctors/medical-record \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "patientId": "patient_id_here",
    "recordType": "consultation",
    "title": "Fever Consultation",
    "description": "Patient came with high fever",
    "findings": "Temperature 102°F, mild cough",
    "recommendations": "Rest and hydration, monitor temperature"
  }'
```

## 🛠️ Postman Collection

Import this as Postman environment variables:

```json
{
  "token": "your_jwt_token",
  "api_url": "http://localhost:5000/api",
  "patient_id": "your_patient_id",
  "doctor_id": "your_doctor_id",
  "prescription_id": "your_prescription_id"
}
```

Then use in requests:
```
{{api_url}}/prescriptions/{{prescription_id}}
Authorization: Bearer {{token}}
```

## 📊 Test Flow

1. **Register & Login** - Get JWT token
2. **Create Patient** - Doctor registers a patient
3. **Create Prescription** - Doctor creates prescription for patient
4. **View Prescription** - Patient views their prescriptions
5. **Update Prescription** - Doctor updates prescription
6. **Check History** - Patient views medical history

## ⚠️ Common Errors

### 401 Unauthorized
- Token missing or expired
- Include `Authorization: Bearer <token>` header

### 403 Forbidden
- User doesn't have required role
- Doctor operations require doctor role
- Patient operations require patient role

### 400 Bad Request
- Missing required fields
- Invalid data format
- Check request body

### 404 Not Found
- Resource doesn't exist
- Check IDs are correct

## 💡 Tips

- Store returned JWT token for authenticated requests
- All Doctor endpoints require `Authorization` header
- Use the token immediately after login
- Tokens expire after 7 days (configurable in .env)
- Include `Content-Type: application/json` header

---

For more details, check the API documentation in backend/README.md
