const express = require('express');
const router = express.Router();
const { authenticateToken, authorizeRole } = require('../middleware/auth');
const {
  createPrescription,
  getPrescriptionsByPatient,
  getPrescriptionById,
  updatePrescription,
  searchPrescriptions,
  generatePrescriptionPDF,
} = require('../controllers/prescriptionController');

router.post(
  '/',
  authenticateToken,
  authorizeRole('doctor'),
  createPrescription
);

router.get(
  '/patient/:patientId',
  authenticateToken,
  getPrescriptionsByPatient
);

router.get(
  '/:prescriptionId',
  authenticateToken,
  getPrescriptionById
);

router.put(
  '/:prescriptionId',
  authenticateToken,
  authorizeRole('doctor'),
  updatePrescription
);

router.post(
  '/generate-pdf',
  authenticateToken,
  generatePrescriptionPDF
);

router.get('/', authenticateToken, searchPrescriptions);

module.exports = router;
