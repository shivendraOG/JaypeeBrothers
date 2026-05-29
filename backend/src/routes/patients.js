const express = require('express');
const router = express.Router();
const { authenticateToken, authorizeRole } = require('../middleware/auth');
const {
  getPatientProfile,
  updatePatientProfile,
  getPatientHistory,
} = require('../controllers/patientController');

router.get('/:patientId', authenticateToken, getPatientProfile);

router.put(
  '/:patientId',
  authenticateToken,
  authorizeRole('patient'),
  updatePatientProfile
);

router.get(
  '/:patientId/history',
  authenticateToken,
  getPatientHistory
);

module.exports = router;
