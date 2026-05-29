const Prescription = require('../models/Prescription');
const User = require('../models/User');

const generatePrescriptionNumber = async () => {
  // Generate 6-digit prescription number
  let prescriptionNumber;
  let exists = true;
  
  while (exists) {
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    prescriptionNumber = `RX${randomNum}`;
    const existingPrescription = await Prescription.findOne({ prescriptionNumber });
    exists = !!existingPrescription;
  }
  
  return prescriptionNumber;
};

const createPrescription = async (req, res) => {
  try {
    const { patientId, medications, diagnosis, notes, expiryDate, tests, checkups, instructions } = req.body;
    const doctorId = req.user.id;

    if (!patientId || !medications || !diagnosis) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Generate unique 6-digit prescription number
    const prescriptionNumber = await generatePrescriptionNumber();

    const prescription = new Prescription({
      prescriptionNumber,
      doctor: doctorId,
      patient: patientId,
      medications,
      diagnosis,
      notes,
      tests: tests || [],
      checkups: checkups || [],
      instructions: instructions || '',
      expiryDate,
    });

    await prescription.save();
    
    // Populate doctor and patient details
    await prescription.populate('doctor', 'firstName lastName email specialization phone licenseNumber');
    await prescription.populate('patient', 'firstName lastName email phone dateOfBirth');

    res.status(201).json({
      message: 'Prescription created successfully',
      prescription,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getPrescriptionsByPatient = async (req, res) => {
  try {
    const { patientId } = req.params;

    const prescriptions = await Prescription.find({ patient: patientId })
      .populate('doctor', 'firstName lastName email specialization phone licenseNumber')
      .populate('patient', 'firstName lastName email phone dateOfBirth')
      .sort({ issueDate: -1 });

    res.status(200).json(prescriptions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getPrescriptionById = async (req, res) => {
  try {
    const { prescriptionId } = req.params;

    const prescription = await Prescription.findById(prescriptionId)
      .populate('doctor', 'firstName lastName email specialization phone licenseNumber')
      .populate('patient', 'firstName lastName email phone dateOfBirth');

    if (!prescription) {
      return res.status(404).json({ error: 'Prescription not found' });
    }

    res.status(200).json(prescription);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updatePrescription = async (req, res) => {
  try {
    const { prescriptionId } = req.params;
    const { patientId, medications, diagnosis, notes, status, expiryDate, tests, checkups, instructions } = req.body;

    const prescription = await Prescription.findById(prescriptionId);

    if (!prescription) {
      return res.status(404).json({ error: 'Prescription not found' });
    }

    // Only doctor who created it can update
    if (prescription.doctor.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    if (patientId) prescription.patient = patientId;
    if (medications) prescription.medications = medications;
    if (diagnosis) prescription.diagnosis = diagnosis;
    if (notes) prescription.notes = notes;
    if (status) prescription.status = status;
    if (expiryDate) prescription.expiryDate = expiryDate;
    if (tests) prescription.tests = tests;
    if (checkups) prescription.checkups = checkups;
    if (instructions) prescription.instructions = instructions;

    await prescription.save();
    
    // Populate before returning
    await prescription.populate('doctor', 'firstName lastName email specialization phone licenseNumber');
    await prescription.populate('patient', 'firstName lastName email phone dateOfBirth');

    res.status(200).json({
      message: 'Prescription updated successfully',
      prescription,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const searchPrescriptions = async (req, res) => {
  try {
    const { query, status, startDate, endDate, phoneNumber } = req.query;
    let filter = {};

    if (query) {
      filter.$or = [
        { prescriptionNumber: { $regex: query, $options: 'i' } },
        { diagnosis: { $regex: query, $options: 'i' } },
      ];
    }

    if (phoneNumber) {
      // Search by patient phone number
      const patients = await User.find({ 
        phone: { $regex: phoneNumber, $options: 'i' },
        role: 'patient'
      });
      const patientIds = patients.map(p => p._id);
      filter.patient = { $in: patientIds };
    }

    if (status) {
      filter.status = status;
    }

    if (startDate || endDate) {
      filter.issueDate = {};
      if (startDate) filter.issueDate.$gte = new Date(startDate);
      if (endDate) filter.issueDate.$lte = new Date(endDate);
    }

    const prescriptions = await Prescription.find(filter)
      .populate('doctor', 'firstName lastName email specialization phone licenseNumber')
      .populate('patient', 'firstName lastName email phone dateOfBirth')
      .sort({ issueDate: -1 });

    res.status(200).json(prescriptions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const generatePrescriptionPDF = async (req, res) => {
  try {
    const { prescriptionId } = req.body;

    const prescription = await Prescription.findById(prescriptionId)
      .populate('doctor', 'firstName lastName email specialization phone licenseNumber')
      .populate('patient', 'firstName lastName email phone dateOfBirth');

    if (!prescription) {
      return res.status(404).json({ error: 'Prescription not found' });
    }

    // Verify user is either the doctor or the patient
    if (prescription.doctor._id.toString() !== req.user.id && prescription.patient._id.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const { generatePrescriptionDocument } = require('../utils/pdf-generator');
    generatePrescriptionDocument(prescription, res);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createPrescription,
  getPrescriptionsByPatient,
  getPrescriptionById,
  updatePrescription,
  searchPrescriptions,
  generatePrescriptionPDF,
};
