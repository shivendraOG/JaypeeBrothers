const express = require('express');
const router = express.Router();
const { authenticateToken, authorizeRole } = require('../middleware/auth');
const {
  getDoctorProfile,
  updateDoctorProfile,
  getPatientsByDoctor,
  addMedicalRecord,
} = require('../controllers/doctorController');

// Get patients for currently authenticated doctor
router.get('/patients', authenticateToken, authorizeRole('doctor'), getPatientsByDoctor);

router.get('/:doctorId', authenticateToken, getDoctorProfile);

router.put(
  '/:doctorId',
  authenticateToken,
  authorizeRole('doctor'),
  updateDoctorProfile
);

router.get(
  '/:doctorId/patients',
  authenticateToken,
  authorizeRole('doctor'),
  getPatientsByDoctor
);

router.post(
  '/medical-record',
  authenticateToken,
  authorizeRole('doctor'),
  addMedicalRecord
);

module.exports = router;
