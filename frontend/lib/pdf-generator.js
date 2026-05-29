import { prescriptionAPI } from './api';

// PDF generation utility - uses the API client
export const generatePrescriptionPDF = async (prescription) => {
  try {
    // Call backend API to generate PDF
    const blob = await prescriptionAPI.downloadPDF(prescription._id);

    // Get PDF blob and download
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `prescription-${prescription.prescriptionNumber}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw error;
  }
};
