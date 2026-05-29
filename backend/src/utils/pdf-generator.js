const PDFDocument = require('pdfkit');

const generatePrescriptionDocument = (prescription, res) => {
  const doc = new PDFDocument({
    size: 'A4',
    margin: 40,
    bufferPages: true,
  });

  // Set response headers
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="prescription-${prescription.prescriptionNumber}.pdf"`);

  // Pipe to response
  doc.pipe(res);

  // Header with clinic details
  doc
    .fontSize(20)
    .font('Helvetica-Bold')
    .text('JAYPEE BROTHERS', { align: 'center' })
    .fontSize(10)
    .font('Helvetica')
    .text('Digital Prescription Management', { align: 'center' })
    .text('Secure, professional healthcare documentation', { align: 'center' });

  // Blue header box effect
  doc.moveTo(40, 76).lineTo(555, 76).stroke('#1e40af');
  doc.moveTo(40, 78).lineTo(555, 78).stroke('#1e40af');

  doc.moveDown(0.5);

  // Doctor information section
  const doctorX = 50;
  const doctorY = 100;
  doc
    .fontSize(12)
    .font('Helvetica-Bold')
    .text(`Dr. ${prescription.doctor.firstName} ${prescription.doctor.lastName}, M.D.`, doctorX, doctorY);

  doc
    .fontSize(9)
    .font('Helvetica')
    .text(`Specialization: ${prescription.doctor.specialization || 'General Medicine'}`, doctorX, doctorY + 18)
    .text(`License #: ${prescription.doctor.licenseNumber || 'N/A'}`, doctorX, doctorY + 33)
    .text(`Phone: ${prescription.doctor.phone || 'N/A'}`, doctorX, doctorY + 48)
    .text(`Email: ${prescription.doctor.email}`, doctorX, doctorY + 63);

  // Prescription header info on right
  const rightX = 350;
  doc
    .fontSize(10)
    .font('Helvetica')
    .text(`Prescription #: ${prescription.prescriptionNumber}`, rightX, doctorY)
    .text(`Date: ${formatDate(prescription.issueDate)}`, rightX, doctorY + 20);

  if (prescription.expiryDate) {
    doc.text(`Expiry Date: ${formatDate(prescription.expiryDate)}`, rightX, doctorY + 40);
  }

  doc.text(`Status: ${prescription.status.toUpperCase()}`, rightX, doctorY + 60);

  // Divider line
  doc.moveTo(50, 180).lineTo(545, 180).stroke('#cccccc');
  doc.moveDown(0.5);

  // Patient Information
  doc
    .fontSize(11)
    .font('Helvetica-Bold')
    .text('PATIENT INFORMATION', 50, 195);

  doc
    .fontSize(10)
    .font('Helvetica')
    .text(`Name: ${prescription.patient.firstName} ${prescription.patient.lastName}`, 50, 215)
    .text(`Age: ${calculateAge(prescription.patient.dateOfBirth)} years`, 50, 232)
    .text(`Address: ${prescription.patient.email || 'N/A'}`, 50, 249)
    .text(`Contact: ${prescription.patient.phone || 'N/A'}`, 50, 266);

  doc.moveDown(1.5);

  // Diagnosis
  doc
    .fontSize(11)
    .font('Helvetica-Bold')
    .text('DIAGNOSIS', 50);

  doc
    .fontSize(10)
    .font('Helvetica')
    .text(prescription.diagnosis, 50, doc.y, {
      align: 'left',
      width: 495,
    });

  doc.moveDown(1);

  // Medications
  doc
    .fontSize(11)
    .font('Helvetica-Bold')
    .text('MEDICATIONS', 50);

  doc.moveDown(0.4);

  const medTableTop = doc.y;
  const medStartX = 50;
  const medCols = [110, 70, 90, 90, 120];

  // Table headers
  doc
    .fontSize(9)
    .font('Helvetica-Bold')
    .text('Medication Name', medStartX, medTableTop)
    .text('Dosage', medStartX + medCols[0], medTableTop)
    .text('Frequency', medStartX + medCols[0] + medCols[1], medTableTop)
    .text('Duration', medStartX + medCols[0] + medCols[1] + medCols[2], medTableTop)
    .text('Instructions', medStartX + medCols[0] + medCols[1] + medCols[2] + medCols[3], medTableTop);

  doc.moveTo(medStartX, medTableTop + 15).lineTo(545, medTableTop + 15).stroke('#cccccc');

  let medY = medTableTop + 25;

  // Table rows
  prescription.medications.forEach((med) => {
    const rowValues = [med.name || '-', med.dosage || '-', med.frequency || '-', med.duration || '-', med.instructions || '-'];
    const rowHeights = [
      doc.heightOfString(rowValues[0], { width: medCols[0], align: 'left' }),
      doc.heightOfString(rowValues[1], { width: medCols[1], align: 'left' }),
      doc.heightOfString(rowValues[2], { width: medCols[2], align: 'left' }),
      doc.heightOfString(rowValues[3], { width: medCols[3], align: 'left' }),
      doc.heightOfString(rowValues[4], { width: medCols[4], align: 'left' }),
    ];

    const rowHeight = Math.max(...rowHeights) + 8;

    if (medY + rowHeight > 720) {
      doc.addPage();
      medY = 50;
    }

    doc.fontSize(9).font('Helvetica');
    doc.text(rowValues[0], medStartX, medY, { width: medCols[0], lineGap: 2 });
    doc.text(rowValues[1], medStartX + medCols[0], medY, { width: medCols[1], lineGap: 2 });
    doc.text(rowValues[2], medStartX + medCols[0] + medCols[1], medY, { width: medCols[2], lineGap: 2 });
    doc.text(rowValues[3], medStartX + medCols[0] + medCols[1] + medCols[2], medY, { width: medCols[3], lineGap: 2 });
    doc.text(rowValues[4], medStartX + medCols[0] + medCols[1] + medCols[2] + medCols[3], medY, { width: medCols[4], lineGap: 2 });

    doc.moveTo(medStartX, medY + rowHeight).lineTo(545, medY + rowHeight).stroke('#e5e7eb');
    medY += rowHeight + 6;
  });

  doc.moveDown(1);

  // Tests/Checkups
  if (prescription.tests && prescription.tests.length > 0) {
    doc
      .fontSize(11)
      .font('Helvetica-Bold')
      .text('RECOMMENDED TESTS', 50);

    doc.fontSize(10).font('Helvetica');
    prescription.tests.forEach((test) => {
      doc.text(`• ${test}`, 60);
    });

    doc.moveDown(0.5);
  }

  if (prescription.checkups && prescription.checkups.length > 0) {
    doc
      .fontSize(11)
      .font('Helvetica-Bold')
      .text('FOLLOW-UP CHECKUPS', 50);

    doc.fontSize(10).font('Helvetica');
    prescription.checkups.forEach((checkup) => {
      doc.text(`• ${checkup}`, 60);
    });

    doc.moveDown(0.5);
  }

  // Special Instructions
  if (prescription.instructions) {
    doc
      .fontSize(11)
      .font('Helvetica-Bold')
      .text('SPECIAL INSTRUCTIONS', 50);

    doc
      .fontSize(10)
      .font('Helvetica')
      .text(prescription.instructions, 50, doc.y, {
        align: 'left',
        width: 495,
      });

    doc.moveDown(1);
  }

  // Notes
  if (prescription.notes) {
    doc
      .fontSize(11)
      .font('Helvetica-Bold')
      .text('ADDITIONAL NOTES', 50);

    doc
      .fontSize(10)
      .font('Helvetica')
      .text(prescription.notes, 50, doc.y, {
        align: 'left',
        width: 495,
      });
  }

  // Footer
  doc.moveDown(2);
  doc.moveTo(50, 730).lineTo(545, 730).stroke('#1e40af');
  doc
    .fontSize(8)
    .font('Helvetica')
    .text(`Generated on: ${new Date().toLocaleString()}`, 50, 740, { align: 'left' })
    .text('This is a digitally generated prescription', 50, 752, { align: 'center' });

  // End and finalize PDF
  doc.end();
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

module.exports = { generatePrescriptionDocument };
