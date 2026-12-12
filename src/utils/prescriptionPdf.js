
import jsPDF from 'jspdf';

const generatePrescriptionPdf = (prescription) => {
  const doc = new jsPDF('p', 'mm', 'a4');

  const W = 210;
  const M = 15;
  const CW = W - M * 2;

  const C = {
    navy: [30, 58, 95],
    blue: [65, 117, 170],
    light: [239, 246, 253],
    pale: [248, 250, 253],
    border: [215, 225, 236],
    text: [48, 59, 73],
    muted: [105, 119, 137],
    white: [255, 255, 255]
  };

  const font = (family, style, size) => {
    doc.setFont(family, style);
    doc.setFontSize(size);
  };

  const background = (x, y, w, h) => {
    doc.setFillColor(...C.light);
    doc.setDrawColor(...C.border);
    doc.roundedRect(x, y, w, h, 3, 3, 'FD');
  };

  // Hospital Header
  doc.setFillColor(...C.navy);
  doc.roundedRect(M, 10, CW, 43, 4, 4, 'F');

  font('times', 'bold', 23);
  doc.setTextColor(...C.white);
  doc.text('MEDCORE HOSPITAL', M + 7, 21);

  font('helvetica', 'bold', 9);
  doc.text('HEALTHCARE & MEDICAL SERVICES', M + 7, 28);

  font('helvetica', 'normal', 8);
  doc.text('Sector 45, Gurugram, Haryana, India', M + 7, 36);
  doc.text('Phone: +91 00000 00000', M + 7, 42);
  doc.text('Email: care@medcore.example', M + 7, 48);

  // Title
  font('times', 'bold', 21);
  doc.setTextColor(...C.navy);
  doc.text('MEDICAL PRESCRIPTION', W / 2, 65, {
    align: 'center'
  });

  doc.setDrawColor(...C.blue);
  doc.setLineWidth(0.7);
  doc.line(55, 69, 155, 69);

  // Information Cards
  let y = 77;

  const drawInfoCard = (x, label, value) => {
    background(x, y, 86, 17);

    font('helvetica', 'bold', 8);
    doc.setTextColor(...C.muted);
    doc.text(label, x + 4, y + 6);

    font('helvetica', 'bold', 10);
    doc.setTextColor(...C.text);
    doc.text(String(value || 'N/A'), x + 4, y + 12);
  };

  drawInfoCard(M, 'PRESCRIPTION ID', prescription.id);
  drawInfoCard(109, 'PRESCRIPTION DATE', prescription.prescriptionDate);

  y += 22;

  drawInfoCard(M, 'PATIENT ID', prescription.patientId);
  drawInfoCard(109, 'DOCTOR ID', prescription.doctorId);

  y += 22;

  drawInfoCard(M, 'FOLLOW-UP DATE', prescription.followUpDate || 'Not scheduled');
  drawInfoCard(109, 'STATUS', prescription.status || 'ACTIVE');

  y += 25;

  // Prescription Sections
  const sections = [
    {
      title: 'DIAGNOSIS',
      content: prescription.diagnosis || 'Not provided'
    },
    {
      title: 'PRESCRIBED MEDICINES',
      content: prescription.medicines || 'Not provided'
    },
    {
      title: 'MEDICAL INSTRUCTIONS',
      content: prescription.instructions || 'Not provided'
    }
  ];

  let fontSize = 10;
  let lineHeight = 4.5;
  let layouts = [];

  const calculateHeight = () => {
    layouts = [];
    let total = 0;

    sections.forEach((section) => {
      font('helvetica', 'normal', fontSize);

      const lines = doc.splitTextToSize(
        String(section.content),
        CW - 12
      );

      const height = Math.max(19, 13 + lines.length * lineHeight);

      layouts.push({
        ...section,
        lines,
        height
      });

      total += height + 5;
    });

    return total;
  };

  let totalHeight = calculateHeight();

  // Fit content on one A4 page
  while (y + totalHeight + 55 > 270 && fontSize > 7) {
    fontSize -= 0.5;
    lineHeight = fontSize * 0.45;
    totalHeight = calculateHeight();
  }

  layouts.forEach((section) => {
    background(M, y, CW, section.height);

    font('times', 'bold', 12);
    doc.setTextColor(...C.navy);
    doc.text(section.title, M + 5, y + 7);

    font('helvetica', 'normal', fontSize);
    doc.setTextColor(...C.text);
    doc.text(section.lines, M + 5, y + 13);

    y += section.height + 5;
  });

  // Follow-up
  background(M, y, CW, 19);

  font('times', 'bold', 12);
  doc.setTextColor(...C.navy);
  doc.text('FOLLOW-UP INFORMATION', M + 5, y + 7);

  font('helvetica', 'normal', 9);
  doc.setTextColor(...C.text);
  doc.text(
    `Next Visit: ${prescription.followUpDate || 'Not scheduled'}`,
    M + 5,
    y + 14
  );

  y += 27;

  // Doctor Signature
  font('times', 'italic', 11);
  doc.setTextColor(...C.muted);
  doc.text('Authorized Medical Practitioner', W - M, y, {
    align: 'right'
  });

  doc.setDrawColor(...C.blue);
  doc.line(W - 68, y + 3, W - M, y + 3);

  font('helvetica', 'bold', 9);
  doc.setTextColor(...C.navy);
  doc.text('Doctor Signature', W - M, y + 9, {
    align: 'right'
  });

  // Footer
  doc.setDrawColor(...C.border);
  doc.line(M, 278, W - M, 278);

  font('helvetica', 'italic', 8);
  doc.setTextColor(...C.muted);

  doc.text(
    'This is a computer-generated prescription.',
    W / 2,
    284,
    { align: 'center' }
  );

  doc.text(
    'MEDCORE HOSPITAL | Demo contact details',
    W / 2,
    289,
    { align: 'center' }
  );

  doc.save(`MedCore-Prescription-${prescription.id}.pdf`);
};

export default generatePrescriptionPdf;
