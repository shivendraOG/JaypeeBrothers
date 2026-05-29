'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated, isDoctor } from '@/utils/auth';
import { prescriptionAPI, doctorAPI } from '@/lib/api';
import PrescriptionDisplay from '@/components/PrescriptionDisplay';

export default function CreatePrescription() {
  const router = useRouter();
  const [patients, setPatients] = useState([]);
  const [medications, setMedications] = useState([{ name: '', dosage: '', frequency: '', duration: '', instructions: '' }]);
  const [tests, setTests] = useState(['']);
  const [checkups, setCheckups] = useState(['']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [createdPrescription, setCreatedPrescription] = useState(null);
  const [formData, setFormData] = useState({
    patientId: '',
    diagnosis: '',
    notes: '',
    instructions: '',
    expiryDate: '',
  });

  useEffect(() => {
    if (!isAuthenticated() || !isDoctor()) {
      router.push('/auth/login');
      return;
    }

    fetchPatients();
  }, [router]);

  const fetchPatients = async () => {
    try {
      const response = await doctorAPI.getPatients();
      console.log('Patients fetched successfully:', response.data);
      setPatients(response.data || []);
    } catch (err) {
      console.error('Failed to fetch patients:', err);
      setError('Failed to load patients. Please refresh the page.');
      setPatients([]);
    }
  };

  const handleAddMedication = () => {
    setMedications([
      ...medications,
      { name: '', dosage: '', frequency: '', duration: '', instructions: '' }
    ]);
  };

  const handleRemoveMedication = (index) => {
    if (medications.length > 1) {
      setMedications(medications.filter((_, i) => i !== index));
    }
  };

  const handleMedicationChange = (index, field, value) => {
    const newMedications = [...medications];
    newMedications[index][field] = value;
    setMedications(newMedications);
  };

  const handleAddTest = () => {
    setTests([...tests, '']);
  };

  const handleRemoveTest = (index) => {
    setTests(tests.filter((_, i) => i !== index));
  };

  const handleTestChange = (index, value) => {
    const newTests = [...tests];
    newTests[index] = value;
    setTests(newTests);
  };

  const handleAddCheckup = () => {
    setCheckups([...checkups, '']);
  };

  const handleRemoveCheckup = (index) => {
    setCheckups(checkups.filter((_, i) => i !== index));
  };

  const handleCheckupChange = (index, value) => {
    const newCheckups = [...checkups];
    newCheckups[index] = value;
    setCheckups(newCheckups);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.patientId || !formData.diagnosis || medications.some(m => !m.name)) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const data = {
        patientId: formData.patientId,
        medications: medications.filter(m => m.name),
        diagnosis: formData.diagnosis,
        notes: formData.notes,
        instructions: formData.instructions,
        tests: tests.filter(t => t),
        checkups: checkups.filter(c => c),
        expiryDate: formData.expiryDate,
      };

      const response = await prescriptionAPI.create(data);
      setCreatedPrescription(response.data.prescription);
      setShowSuccess(true);
      
      // Reset form
      setFormData({
        patientId: '',
        diagnosis: '',
        notes: '',
        instructions: '',
        expiryDate: '',
      });
      setMedications([{ name: '', dosage: '', frequency: '', duration: '', instructions: '' }]);
      setTests(['']);
      setCheckups(['']);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create prescription');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAnother = () => {
    setShowSuccess(false);
    setCreatedPrescription(null);
    setError('');
    // Form is already reset, just clear any selection
    setFormData(prev => ({ ...prev, patientId: '' }));
    fetchPatients();
  };

  if (showSuccess && createdPrescription) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex justify-between items-center flex-wrap gap-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">✅ Prescription Created Successfully!</h1>
              <p className="text-gray-600 mt-2">Prescription #{createdPrescription.prescriptionNumber}</p>
            </div>
            <div className="flex gap-3 flex-wrap">
              <button
                onClick={handleCreateAnother}
                className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
              >
                Create Another
              </button>
              <button
                onClick={() => router.push('/doctor/dashboard')}
                className="px-6 py-3 bg-gray-300 text-gray-800 font-semibold rounded-lg hover:bg-gray-400 transition"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
          <PrescriptionDisplay prescription={createdPrescription} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => router.back()}
          className="mb-6 text-blue-600 hover:text-blue-800 font-semibold flex items-center"
        >
          ← Back
        </button>

        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900">Create New Prescription</h1>
            <p className="text-gray-600 mt-2">Fill in the prescription details for your patient</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-start">
              <svg className="w-5 h-5 mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Patient Selection */}
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <label className="block text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">
                Select Patient <span className="text-red-600">*</span>
              </label>
              <select
                name="patientId"
                value={formData.patientId}
                onChange={handleFormChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-white"
              >
                <option value="">Choose a patient...</option>
                {patients.length > 0 ? (
                  patients.map((patient) => (
                    <option key={patient._id} value={patient._id}>
                      {patient.firstName} {patient.lastName} - {patient.email} {patient.phone ? `(${patient.phone})` : ''}
                    </option>
                  ))
                ) : (
                  <option disabled>Loading patients...</option>
                )}
              </select>
              {patients.length === 0 && (
                <p className="text-sm text-amber-600 mt-2 flex items-center">
                  <span className="mr-2">⚠️</span> 
                  No patients found. Make sure patients are registered in the system.
                </p>
              )}
            </div>

            {/* Diagnosis */}
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <label className="block text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">
                Diagnosis <span className="text-red-600">*</span>
              </label>
              <textarea
                name="diagnosis"
                value={formData.diagnosis}
                onChange={handleFormChange}
                required
                rows="4"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                placeholder="Enter detailed diagnosis..."
              />
            </div>

            {/* Medications */}
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <div className="flex justify-between items-center mb-4">
                <label className="block text-sm font-bold text-gray-900 uppercase tracking-wider">
                  Medications <span className="text-red-600">*</span>
                </label>
                <button
                  type="button"
                  onClick={handleAddMedication}
                  className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition"
                >
                  + Add Medication
                </button>
              </div>
              <div className="space-y-4">
                {medications.map((med, index) => (
                  <div key={index} className="p-4 bg-white border border-gray-300 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <input
                        type="text"
                        placeholder="Medication Name *"
                        value={med.name}
                        onChange={(e) => handleMedicationChange(index, 'name', e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                      <input
                        type="text"
                        placeholder="Dosage (e.g., 500mg)"
                        value={med.dosage}
                        onChange={(e) => handleMedicationChange(index, 'dosage', e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <input
                        type="text"
                        placeholder="Frequency (e.g., 3 times daily)"
                        value={med.frequency}
                        onChange={(e) => handleMedicationChange(index, 'frequency', e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                      <input
                        type="text"
                        placeholder="Duration (e.g., 7 days)"
                        value={med.duration}
                        onChange={(e) => handleMedicationChange(index, 'duration', e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                      {medications.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveMedication(index)}
                          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <textarea
                      placeholder="Special instructions for this medication"
                      value={med.instructions}
                      onChange={(e) => handleMedicationChange(index, 'instructions', e.target.value)}
                      rows="2"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Tests */}
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <div className="flex justify-between items-center mb-4">
                <label className="block text-sm font-bold text-gray-900 uppercase tracking-wider">
                  Recommended Tests
                </label>
                <button
                  type="button"
                  onClick={handleAddTest}
                  className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition"
                >
                  + Add Test
                </button>
              </div>
              <div className="space-y-3">
                {tests.map((test, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Test name (e.g., Blood test, X-ray)"
                      value={test}
                      onChange={(e) => handleTestChange(index, e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                    />
                    {tests.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveTest(index)}
                        className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Follow-up Checkups */}
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <div className="flex justify-between items-center mb-4">
                <label className="block text-sm font-bold text-gray-900 uppercase tracking-wider">
                  Follow-up Checkups
                </label>
                <button
                  type="button"
                  onClick={handleAddCheckup}
                  className="px-4 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition"
                >
                  + Add Checkup
                </button>
              </div>
              <div className="space-y-3">
                {checkups.map((checkup, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Checkup schedule (e.g., After 1 week, After 1 month)"
                      value={checkup}
                      onChange={(e) => handleCheckupChange(index, e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                    />
                    {checkups.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveCheckup(index)}
                        className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Special Instructions */}
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <label className="block text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">
                Special Instructions
              </label>
              <textarea
                name="instructions"
                value={formData.instructions}
                onChange={handleFormChange}
                rows="3"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                placeholder="Any special instructions for the patient..."
              />
            </div>

            {/* Expiry Date and Notes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <label className="block text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">
                  Expiry Date
                </label>
                <input
                  type="date"
                  name="expiryDate"
                  value={formData.expiryDate}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <label className="block text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">
                  Additional Notes
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleFormChange}
                  rows="2"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="Any additional notes..."
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-8 py-4 bg-blue-600 text-white font-bold text-lg rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition uppercase tracking-wider"
              >
                {loading ? 'Creating...' : 'Create Prescription'}
              </button>
              <button
                type="button"
                onClick={() => router.back()}
                className="px-8 py-4 bg-gray-300 text-gray-800 font-bold text-lg rounded-lg hover:bg-gray-400 transition uppercase tracking-wider"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
