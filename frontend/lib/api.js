import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
const API_TIMEOUT = Number(process.env.NEXT_PUBLIC_API_TIMEOUT || 30000);

const apiClient = axios.create({
  baseURL: `${API_URL}/api`,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Request interceptor
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  console.error('Request error:', error);
  return Promise.reject(error);
});

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (typeof window !== 'undefined') {
        window.location.href = '/auth/login';
      }
    }
    console.error('Response error:', error);
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
};

export const prescriptionAPI = {
  create: (data) => apiClient.post('/prescriptions', data),
  getByPatient: (patientId) => apiClient.get(`/prescriptions/patient/${patientId}`),
  getById: (id) => apiClient.get(`/prescriptions/${id}`),
  update: (id, data) => apiClient.put(`/prescriptions/${id}`, data),
  search: (params) => apiClient.get('/prescriptions', { params }),
  downloadPDF: async (prescriptionId) => {
    try {
      const response = await apiClient.post('/prescriptions/generate-pdf', { prescriptionId }, {
        responseType: 'blob',
      });
      return response.data;
    } catch (error) {
      console.error('Failed to download PDF:', error);
      throw error;
    }
  },
};

export const patientAPI = {
  getProfile: (patientId) => apiClient.get(`/patients/${patientId}`),
  updateProfile: (patientId, data) => apiClient.put(`/patients/${patientId}`, data),
  getHistory: (patientId) => apiClient.get(`/patients/${patientId}/history`),
};

export const doctorAPI = {
  getProfile: (doctorId) => apiClient.get(`/doctors/${doctorId}`),
  updateProfile: (doctorId, data) => apiClient.put(`/doctors/${doctorId}`, data),
  getPatients: () => apiClient.get('/doctors/patients'),
  addMedicalRecord: (data) => apiClient.post('/doctors/medical-record', data),
};

export default apiClient;
