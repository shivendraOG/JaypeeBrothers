# Prescription Management Frontend

React/Next.js frontend for the Digital Prescription Management Platform.

## Setup

1. Install dependencies:
\`\`\`
npm install
\`\`\`

2. Create `.env.local` file with API URL:
\`\`\`
NEXT_PUBLIC_API_URL=http://localhost:5000
\`\`\`

3. Run development server:
\`\`\`
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Build for Production

\`\`\`
npm run build
npm start
\`\`\`

## Project Structure

- `app/` - Next.js app pages and layouts
- `components/` - Reusable React components
- `lib/` - API client and utilities
- `styles/` - Global styles
- `utils/` - Helper functions and authentication logic

## Pages

### Patient
- `/auth/login` - Login page
- `/auth/register` - Registration page
- `/patient/dashboard` - Patient dashboard
- `/patient/prescriptions/[id]` - View prescription details
- `/patient/history` - Medical history

### Doctor
- `/doctor/dashboard` - Doctor dashboard
- `/doctor/create-prescription` - Create new prescription
- `/doctor/prescriptions/[id]` - Edit prescription
