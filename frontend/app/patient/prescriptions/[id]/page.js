'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { isAuthenticated, isPatient } from '@/utils/auth';
import { prescriptionAPI } from '@/lib/api';
import { formatDate, formatDateTime } from '@/utils/helpers';

export default function PrescriptionDetail() {
  const router = useRouter();
  const params = useParams();
  const [prescription, setPrescription] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated() || !isPatient()) {
      router.push('/auth/login');
      return;
    }

    if (params.id) {
      fetchPrescription();
    }
  }, [params.id, router]);

  const fetchPrescription = async () => {
    try {
      const response = await prescriptionAPI.getById(params.id);
      setPrescription(response.data);
    } catch (error) {
      console.error('Failed to fetch prescription:', error);
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = async () => {
    try {
      const blob = await prescriptionAPI.downloadPDF(prescription._id);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `prescription-${prescription.prescriptionNumber}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      alert('Failed to download PDF');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!prescription) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center text-red-600">Prescription not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={() => router.back()}
          className="mb-6 inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
        >
          ← Back
        </button>

        <div className="bg-white rounded-xl shadow-lg border-t-4 border-blue-600 overflow-hidden">
          <div className="p-8 border-b-2 border-gray-100">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  Prescription {prescription.prescriptionNumber}
                </h1>
                <p className="text-gray-600 mt-3">
                  Issued on {formatDate(prescription.issueDate)}
                </p>
              </div>
              <button
                onClick={downloadPDF}
                className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center space-x-2"
              >
                <span>📥</span>
                <span>Download PDF</span>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 space-y-8">
            {/* Doctor and Prescription Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">👨‍⚕️ Doctor Information</h3>
                <div className="space-y-3">
                  <p className="text-gray-700">
                    <span className="font-semibold">Name:</span> Dr. {prescription.doctor.firstName} {prescription.doctor.lastName}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-semibold">Email:</span> {prescription.doctor.email}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-semibold">Specialization:</span> {prescription.doctor.specialization || 'N/A'}
                  </p>
                  {prescription.doctor.phone && (
                    <p className="text-gray-700">
                      <span className="font-semibold">Phone:</span> {prescription.doctor.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border border-purple-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">📋 Prescription Details</h3>
                <div className="space-y-3">
                  <p className="text-gray-700">
                    <span className="font-semibold">Status:</span>
                    <span
                      className={`ml-2 inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                        prescription.status === 'active'
                          ? 'bg-green-100 text-green-800'
                          : prescription.status === 'expired'
                          ? 'bg-red-100 text-red-800'
                          : prescription.status === 'completed'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {prescription.status}
                    </span>
                  </p>
                  {prescription.expiryDate && (
                    <p className="text-gray-700">
                      <span className="font-semibold">Expiry Date:</span> {formatDate(prescription.expiryDate)}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Diagnosis */}
            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="text-xl font-bold text-gray-900 mb-3">🔍 Diagnosis</h3>
              <p className="text-gray-700 leading-relaxed">{prescription.diagnosis}</p>
            </div>

            {/* Medications */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">💊 Medications</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {prescription.medications.map((med, index) => (
                  <div key={index} className="bg-gradient-to-br from-orange-50 to-orange-100 p-5 rounded-lg border border-orange-200">
                    <p className="font-bold text-gray-900 text-lg mb-3">{med.name}</p>
                    <div className="space-y-2 text-sm text-gray-700">
                      <p><span className="font-semibold">Dosage:</span> {med.dosage}</p>
                      <p><span className="font-semibold">Frequency:</span> {med.frequency}</p>
                      <p><span className="font-semibold">Duration:</span> {med.duration}</p>
                      {med.instructions && (
                        <p><span className="font-semibold">Instructions:</span> {med.instructions}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tests and Checkups */}
            {(prescription.tests?.length > 0 || prescription.checkups?.length > 0) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {prescription.tests?.length > 0 && (
                  <div className="bg-gradient-to-br from-red-50 to-red-100 p-5 rounded-lg border border-red-200">
                    <h4 className="font-bold text-gray-900 mb-3">🧪 Recommended Tests</h4>
                    <ul className="space-y-2 text-gray-700">
                      {prescription.tests.map((test, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className="text-red-600 mt-1">•</span>
                          <span>{test}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {prescription.checkups?.length > 0 && (
                  <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-5 rounded-lg border border-yellow-200">
                    <h4 className="font-bold text-gray-900 mb-3">📅 Follow-up Checkups</h4>
                    <ul className="space-y-2 text-gray-700">
                      {prescription.checkups.map((checkup, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className="text-yellow-600 mt-1">•</span>
                          <span>{checkup}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Special Instructions */}
            {prescription.instructions && (
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border border-purple-200">
                <h4 className="font-bold text-gray-900 mb-3">📌 Special Instructions</h4>
                <p className="text-gray-700 leading-relaxed">{prescription.instructions}</p>
              </div>
            )}

            {/* Additional Notes */}
            {prescription.notes && (
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-6 rounded-lg border border-slate-200">
                <h4 className="font-bold text-gray-900 mb-3">📝 Additional Notes</h4>
                <p className="text-gray-700 leading-relaxed">{prescription.notes}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
