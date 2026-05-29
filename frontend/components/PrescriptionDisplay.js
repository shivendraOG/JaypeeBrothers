'use client';

import { generatePrescriptionPDF } from '@/lib/pdf-generator';

export default function PrescriptionDisplay({ prescription }) {
  const handleDownloadPDF = async () => {
    try {
      await generatePrescriptionPDF(prescription);
    } catch (error) {
      console.error('Failed to download PDF:', error);
      alert('Failed to download PDF. Please try again.');
    }
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const calculateAge = (dateOfBirth) => {
    if (!dateOfBirth) return 'N/A';
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden print:shadow-none">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8 text-center">
        <h1 className="text-3xl font-bold mb-2">JAYPEE BROTHERS</h1>
        <p className="text-blue-100 text-sm">Digital Prescription Management</p>
        <p className="text-blue-100 text-sm">Secure, easy, and professional healthcare workflows</p>
      </div>

      <div className="p-8">
        {/* Doctor and Prescription Info */}
        <div className="grid grid-cols-2 gap-8 mb-8 pb-8 border-b-2 border-blue-200">
          {/* Doctor Info */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">
              Dr. {prescription.doctor.firstName} {prescription.doctor.lastName}, M.D.
            </h3>
            <div className="text-sm text-gray-600 space-y-1">
              <p><span className="font-semibold">Specialization:</span> {prescription.doctor.specialization || 'General Medicine'}</p>
              <p><span className="font-semibold">License #:</span> {prescription.doctor.licenseNumber || 'N/A'}</p>
              <p><span className="font-semibold">Phone:</span> {prescription.doctor.phone || 'N/A'}</p>
              <p><span className="font-semibold">Email:</span> {prescription.doctor.email}</p>
            </div>
          </div>

          {/* Prescription Info */}
          <div className="text-right">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">
                <span className="font-semibold">Prescription #:</span>
              </p>
              <p className="text-xl font-bold text-blue-600 mb-4">{prescription.prescriptionNumber}</p>
              <p className="text-sm text-gray-600 mb-2">
                <span className="font-semibold">Date Issued:</span>
              </p>
              <p className="text-gray-900 mb-4">{formatDate(prescription.issueDate)}</p>
              {prescription.expiryDate && (
                <>
                  <p className="text-sm text-gray-600 mb-2">
                    <span className="font-semibold">Expires:</span>
                  </p>
                  <p className="text-gray-900 mb-4">{formatDate(prescription.expiryDate)}</p>
                </>
              )}
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                prescription.status === 'active' ? 'bg-green-100 text-green-800' :
                prescription.status === 'expired' ? 'bg-red-100 text-red-800' :
                prescription.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {prescription.status.toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        {/* Patient Information */}
        <div className="mb-8 pb-8 border-b-2 border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">PATIENT INFORMATION</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-600"><span className="font-semibold">Name:</span></p>
              <p className="text-gray-900">{prescription.patient.firstName} {prescription.patient.lastName}</p>
            </div>
            <div>
              <p className="text-gray-600"><span className="font-semibold">Age:</span></p>
              <p className="text-gray-900">{calculateAge(prescription.patient.dateOfBirth)} years</p>
            </div>
            <div>
              <p className="text-gray-600"><span className="font-semibold">Email:</span></p>
              <p className="text-gray-900">{prescription.patient.email}</p>
            </div>
            <div>
              <p className="text-gray-600"><span className="font-semibold">Contact:</span></p>
              <p className="text-gray-900">{prescription.patient.phone || 'N/A'}</p>
            </div>
          </div>
        </div>

        {/* Diagnosis */}
        <div className="mb-8 pb-8 border-b-2 border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">DIAGNOSIS</h3>
          <p className="text-gray-800 whitespace-pre-wrap bg-gray-50 p-4 rounded">{prescription.diagnosis}</p>
        </div>

        {/* Medications */}
        <div className="mb-8 pb-8 border-b-2 border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">MEDICATIONS</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-blue-50">
                <tr className="border-b-2 border-blue-200">
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">Medication Name</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">Dosage</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">Frequency</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">Duration</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">Instructions</th>
                </tr>
              </thead>
              <tbody>
                {prescription.medications.map((med, idx) => (
                  <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-900">{med.name || '-'}</td>
                    <td className="px-4 py-3 text-gray-900">{med.dosage || '-'}</td>
                    <td className="px-4 py-3 text-gray-900">{med.frequency || '-'}</td>
                    <td className="px-4 py-3 text-gray-900">{med.duration || '-'}</td>
                    <td className="px-4 py-3 text-gray-800 text-sm">{med.instructions || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tests */}
        {prescription.tests && prescription.tests.length > 0 && (
          <div className="mb-8 pb-8 border-b-2 border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4">RECOMMENDED TESTS</h3>
            <ul className="space-y-2">
              {prescription.tests.map((test, idx) => (
                <li key={idx} className="flex items-start text-gray-800">
                  <span className="text-blue-600 mr-3 mt-1">✓</span>
                  <span>{test}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Follow-up Checkups */}
        {prescription.checkups && prescription.checkups.length > 0 && (
          <div className="mb-8 pb-8 border-b-2 border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4">FOLLOW-UP CHECKUPS</h3>
            <ul className="space-y-2">
              {prescription.checkups.map((checkup, idx) => (
                <li key={idx} className="flex items-start text-gray-800">
                  <span className="text-blue-600 mr-3 mt-1">→</span>
                  <span>{checkup}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Special Instructions */}
        {prescription.instructions && (
          <div className="mb-8 pb-8 border-b-2 border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4">SPECIAL INSTRUCTIONS</h3>
            <p className="text-gray-800 whitespace-pre-wrap bg-yellow-50 p-4 rounded border-l-4 border-yellow-400">
              {prescription.instructions}
            </p>
          </div>
        )}

        {/* Additional Notes */}
        {prescription.notes && (
          <div className="mb-8 pb-8 border-b-2 border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4">ADDITIONAL NOTES</h3>
            <p className="text-gray-800 whitespace-pre-wrap bg-gray-50 p-4 rounded">{prescription.notes}</p>
          </div>
        )}

        {/* Footer */}
        <div className="bg-blue-50 p-6 rounded-lg text-center">
          <p className="text-xs text-gray-600 mb-4">
            Generated on: {formatDate(new Date())}
          </p>
          <p className="text-xs text-gray-600 mb-6">
            This is a digitally generated prescription. Please consult your doctor for any clarifications.
          </p>
          <button
            onClick={handleDownloadPDF}
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-200"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19v-6m0 0V7m0 6H5m7 0h7" />
            </svg>
            Download as PDF
          </button>
        </div>
      </div>
    </div>
  );
}
