const User = require('../models/User');
const Prescription = require('../models/Prescription');
const MedicalRecord = require('../models/MedicalRecord');

const getDoctorProfile = async (req, res) => {
  try {
    const { doctorId } = req.params;

    const doctor = await User.findById(doctorId).select('-password');

    if (!doctor || doctor.role !== 'doctor') {
      return res.status(404).json({ error: 'Doctor not found' });
    }

    res.status(200).json(doctor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateDoctorProfile = async (req, res) => {
  try {
    const { doctorId } = req.params;
    const updateData = req.body;

    delete updateData.password;
    delete updateData.role;

    const doctor = await User.findByIdAndUpdate(doctorId, updateData, {
      new: true,
      runValidators: true,
    }).select('-password');

    res.status(200).json({
      message: 'Doctor profile updated',
      doctor,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getPatientsByDoctor = async (req, res) => {
  try {
    const doctorId = req.user.id;

    // Get all patients who have prescriptions from this doctor
    const prescriptions = await Prescription.distinct('patient', { doctor: doctorId });

    let patients = await User.find({ _id: { $in: prescriptions } }).select('-password');

    // If doctor has no prescriptions, return all patients (fallback)
    if (patients.length === 0) {
      patients = await User.find({ role: 'patient' }).select('-password');
    }

    res.status(200).json(patients);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const addMedicalRecord = async (req, res) => {
  try {
    const { patientId, recordType, title, description, findings, recommendations } = req.body;
    const doctorId = req.user.id;

    if (!patientId || !recordType || !title) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const medicalRecord = new MedicalRecord({
      patient: patientId,
      doctor: doctorId,
      recordType,
      title,
      description,
      findings,
      recommendations,
    });

    await medicalRecord.save();

    res.status(201).json({
      message: 'Medical record added successfully',
      medicalRecord,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getDoctorProfile,
  updateDoctorProfile,
  getPatientsByDoctor,
  addMedicalRecord,
};
