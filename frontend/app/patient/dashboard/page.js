'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { isAuthenticated, isPatient, getUser } from '@/utils/auth';
import { prescriptionAPI } from '@/lib/api';
import { formatDate } from '@/utils/helpers';

export default function PatientDashboard() {
  const router = useRouter();
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    if (!isAuthenticated() || !isPatient()) {
      router.push('/auth/login');
      return;
    }

    const currentUser = getUser();
    setUser(currentUser);

    fetchPrescriptions(currentUser.id);
  }, [router]);

  const fetchPrescriptions = async (patientId) => {
    try {
      const response = await prescriptionAPI.getByPatient(patientId);
      setPrescriptions(response.data);
    } catch (error) {
      console.error('Failed to fetch prescriptions:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPrescriptions = prescriptions.filter(p => {
    const query = searchTerm.toLowerCase();
    const matchesSearch =
      p.prescriptionNumber.toLowerCase().includes(query) ||
      p.doctor.firstName.toLowerCase().includes(query) ||
      p.doctor.lastName.toLowerCase().includes(query) ||
      p.diagnosis.toLowerCase().includes(query) ||
      (p.doctor.phone || '').toLowerCase().includes(query);
    const matchesStatus = filterStatus === 'all' || p.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const activePrescriptions = prescriptions.filter(p => p.status === 'active').length;
  const expiredPrescriptions = prescriptions.filter(p => p.status === 'expired').length;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
            Welcome, {user?.firstName}
          </h1>
          <p className="text-gray-600 mt-3 text-lg">View and manage your prescriptions</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border-l-4 border-blue-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Total Prescriptions</p>
                <p className="text-4xl font-bold text-gray-900 mt-2">{prescriptions.length}</p>
              </div>
              <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">📋</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border-l-4 border-green-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Active Prescriptions</p>
                <p className="text-4xl font-bold text-gray-900 mt-2">{activePrescriptions}</p>
              </div>
              <div className="w-14 h-14 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">✅</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border-l-4 border-red-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Expired Prescriptions</p>
                <p className="text-4xl font-bold text-gray-900 mt-2">{expiredPrescriptions}</p>
              </div>
              <div className="w-14 h-14 bg-red-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">⏰</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border-l-4 border-purple-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Completed</p>
                <p className="text-4xl font-bold text-gray-900 mt-2">{prescriptions.filter(p => p.status === 'completed').length}</p>
              </div>
              <div className="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">📝</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions & Prescriptions Table */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Quick Links */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-8 border-t-4 border-blue-600 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Links</h2>
              <div className="space-y-3">
                <Link
                  href="/patient/history"
                  className="block bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-medium hover:shadow-lg transition-all text-center"
                >
                  📚 Medical History
                </Link>
                <a
                  href="#"
                  className="block bg-slate-100 text-gray-900 py-3 rounded-lg font-medium hover:bg-slate-200 transition-colors text-center"
                >
                  📞 Contact Support
                </a>
              </div>
            </div>

            {/* Health Tips */}
            <div className="bg-white rounded-xl shadow-sm p-6 border-t-4 border-amber-600">
              <h3 className="text-lg font-bold text-gray-900 mb-4">💡 Health Tips</h3>
              <div className="space-y-3 text-sm text-gray-600">
                <p>• Always take medications as prescribed</p>
                <p>• Keep track of your prescription dates</p>
                <p>• Contact your doctor for any concerns</p>
                <p>• Download and save your prescriptions</p>
              </div>
            </div>
          </div>

          {/* Prescriptions Table */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-sm border-t-4 border-blue-600 overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                  <h2 className="text-xl font-bold text-gray-900">My Prescriptions</h2>
                  <div className="flex gap-2 w-full sm:w-auto">
                    <input
                      type="text"
                      placeholder="Search prescriptions..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                    />
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                    >
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="completed">Completed</option>
                      <option value="expired">Expired</option>
                    </select>
                  </div>
                </div>
              </div>

              {filteredPrescriptions.length === 0 ? (
                <div className="p-12 text-center">
                  <div className="text-4xl mb-3">📋</div>
                  <p className="text-gray-500 font-medium">No prescriptions found</p>
                  <p className="text-gray-400 text-sm mt-1">Your prescriptions will appear here</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gradient-to-r from-slate-50 to-slate-100 border-b">
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700">Rx #</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700">Doctor</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700">Diagnosis</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700">Issue Date</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700">Status</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {filteredPrescriptions.map((prescription) => (
                        <tr key={prescription._id} className="hover:bg-blue-50 transition-colors">
                          <td className="px-6 py-4 text-sm font-mono text-blue-600">{prescription.prescriptionNumber}</td>
                          <td className="px-6 py-4 text-sm text-gray-900">
                            Dr. {prescription.doctor.firstName} {prescription.doctor.lastName}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600">{prescription.diagnosis.substring(0, 25)}...</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{formatDate(prescription.issueDate)}</td>
                          <td className="px-6 py-4 text-sm">
                            <span
                              className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                                prescription.status === 'active'
                                  ? 'bg-green-100 text-green-800'
                                  : prescription.status === 'completed'
                                  ? 'bg-blue-100 text-blue-800'
                                  : prescription.status === 'expired'
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-gray-100 text-gray-800'
                              }`}
                            >
                              {prescription.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm">
                            <Link
                              href={`/patient/prescriptions/${prescription._id}`}
                              className="text-blue-600 hover:text-blue-800 font-medium"
                            >
                              View
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
