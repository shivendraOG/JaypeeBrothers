const User = require('../models/User');
const MedicalRecord = require('../models/MedicalRecord');

const getPatientProfile = async (req, res) => {
  try {
    const { patientId } = req.params;

    const patient = await User.findById(patientId).select('-password');

    if (!patient || patient.role !== 'patient') {
      return res.status(404).json({ error: 'Patient not found' });
    }

    res.status(200).json(patient);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updatePatientProfile = async (req, res) => {
  try {
    const { patientId } = req.params;
    const updateData = req.body;

    // Prevent updating sensitive fields
    delete updateData.password;
    delete updateData.role;

    const patient = await User.findByIdAndUpdate(patientId, updateData, {
      new: true,
      runValidators: true,
    }).select('-password');

    res.status(200).json({
      message: 'Patient profile updated',
      patient,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getPatientHistory = async (req, res) => {
  try {
    const { patientId } = req.params;

    const records = await MedicalRecord.find({ patient: patientId })
      .populate('doctor', 'firstName lastName specialization')
      .sort({ recordDate: -1 });

    res.status(200).json(records);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getPatientProfile,
  updatePatientProfile,
  getPatientHistory,
};
