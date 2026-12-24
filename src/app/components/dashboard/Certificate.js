import React from 'react';
import { jsPDF } from 'jspdf';
import { FaCertificate } from 'react-icons/fa';

const Certificate = ({ childData, completedCount }) => {
  const generateCertificate = () => {
    const doc = new jsPDF('landscape');

    // Add decorative border
    doc.setTextColor(30, 64, 175); // Use setTextColor correctly
    doc.setDrawColor(30, 64, 175); // Use setDrawColor for borders
    doc.setLineWidth(4);
    doc.rect(10, 10, 277, 190);
    doc.setDrawColor(59, 130, 246); // inner border (blue-500)
    doc.setLineWidth(1);
    doc.rect(14, 14, 269, 182);

    // Calculate Evaluation Level
    const points = childData.points || 0;
    let awardLevel = "Bronze";
    let awardColor = [205, 127, 50]; // Bronze rgb

    if (points >= 150 || completedCount >= 15) {
      awardLevel = "Gold";
      awardColor = [255, 215, 0]; // Gold rgb
    } else if (points >= 50 || completedCount >= 5) {
      awardLevel = "Silver";
      awardColor = [192, 192, 192]; // Silver rgb
    }

    // Title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(40);
    doc.setTextColor(30, 64, 175);
    doc.text("CERTIFICATE OF COMPLETION", 148, 45, { align: "center" });

    doc.setFontSize(16);
    doc.setTextColor(100, 116, 139);
    doc.text("This certificate is proudly presented to", 148, 65, { align: "center" });

    // Child Name
    doc.setFontSize(50);
    doc.setTextColor(15, 23, 42); // slate-900
    doc.setFont("times", "italic");
    doc.text(childData.name, 148, 95, { align: "center" });

    // Descriptor
    doc.setFont("helvetica", "normal");
    doc.setFontSize(16);
    doc.setTextColor(100, 116, 139);
    doc.text(`For outstanding achievement in ${childData.grade}`, 148, 115, { align: "center" });

    // Stats and Evaluation
    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...awardColor);
    doc.text(`${awardLevel.toUpperCase()} EVALUATION`, 148, 140, { align: "center" });

    doc.setFontSize(14);
    doc.setTextColor(15, 23, 42);
    doc.setFont("helvetica", "normal");
    const statsText = `Activities finished: ${completedCount}`;
    doc.text(statsText, 148, 155, { align: "center" });

    // Date & Signature lines
    doc.setFontSize(12);
    doc.setTextColor(100, 116, 139);

    doc.line(40, 175, 100, 175);
    doc.text("Date", 70, 182, { align: "center" });
    doc.text(new Date().toLocaleDateString(), 70, 170, { align: "center" });

    doc.line(196, 175, 256, 175);
    doc.text("Authorized Signature", 226, 182, { align: "center" });
    doc.text("WonderPupil Team", 226, 170, { align: "center" });

    doc.save(`${childData.name}-${awardLevel}-Certificate.pdf`);
  };

  return (
    <button onClick={generateCertificate} className="inline-flex items-center gap-2 min-h-11 px-5 rounded-xl border-2 border-amber-200 bg-amber-50 text-amber-800 text-sm font-bold hover:bg-amber-100">
      <FaCertificate aria-hidden /> Download certificate
    </button>
  );
};

export default Certificate;
