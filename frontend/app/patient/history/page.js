'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated, isPatient, getUser } from '@/utils/auth';
import { patientAPI } from '@/lib/api';
import { formatDate } from '@/utils/helpers';

export default function MedicalHistory() {
  const router = useRouter();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!isAuthenticated() || !isPatient()) {
      router.push('/auth/login');
      return;
    }

    const currentUser = getUser();
    setUser(currentUser);
    fetchHistory(currentUser.id);
  }, [router]);

  const fetchHistory = async (patientId) => {
    try {
      const response = await patientAPI.getHistory(patientId);
      setRecords(response.data);
    } catch (error) {
      console.error('Failed to fetch history:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => router.back()}
        className="mb-6 text-blue-600 hover:text-blue-800"
      >
        ← Back
      </button>

      <h1 className="text-3xl font-bold text-gray-900 mb-8">Medical History</h1>

      <div className="bg-white rounded-lg shadow-lg">
        {records.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            No medical records available
          </div>
        ) : (
          <div className="divide-y">
            {records.map((record) => (
              <div key={record._id} className="p-6 hover:bg-gray-50">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{record.title}</h3>
                  <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                    {record.recordType}
                  </span>
                </div>
                <p className="text-gray-600 mb-2">{record.description}</p>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                  <div>
                    <strong>Date:</strong> {formatDate(record.recordDate)}
                  </div>
                  <div>
                    <strong>Doctor:</strong> {record.doctor ? `${record.doctor.firstName} ${record.doctor.lastName}` : 'N/A'}
                  </div>
                </div>
                {record.findings && (
                  <div className="mt-3 p-3 bg-gray-50 rounded">
                    <strong className="text-sm text-gray-900">Findings:</strong>
                    <p className="text-sm text-gray-600 mt-1">{record.findings}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
