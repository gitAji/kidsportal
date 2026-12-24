import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import { FaAward, FaCertificate, FaLock } from 'react-icons/fa';

// The PDF's built-in fonts only cover Latin text.
const latin = (text) => text.replace(/[\u2013\u2014]/g, '-').replace(/\u00d7/g, 'x');
const printable = (text, fallback) => (/[^\x20-\xff]/.test(latin(text)) ? fallback : latin(text));
const activities = (n) => `${n} ${n === 1 ? 'activity' : 'activities'}`;

// Only what the child has really finished can be picked.
function certificateOptions(childData, subjectReports) {
  const started = subjectReports.filter((s) => s.completedTasks > 0);
  if (!started.length) return [];
  const total = started.reduce((n, s) => n + s.completedTasks, 0);
  const grade = childData.grade;

  return [
    { id: 'overall', label: `All subjects (${activities(total)})`, line: `For completing ${activities(total)} in ${grade}`, count: total, points: childData.points || 0 },
    ...started.map((s) => ({
      id: `subject:${s.subjectId}`, group: 'Subjects', count: s.completedTasks,
      label: `${s.subjectName} (${activities(s.completedTasks)})`,
      line: `For completing ${activities(s.completedTasks)} in ${grade} ${s.subjectName}`,
    })),
    ...started.flatMap((s) => s.levels.map((level, i) => level.isCompleted && {
      id: `level:${level.levelId}`, group: 'Completed levels', isLevel: true,
      label: `${s.subjectName}: ${level.levelName}`,
      line: `For completing "${printable(level.levelName, `Level ${i + 1}`)}" in ${grade} ${s.subjectName}`,
    }).filter(Boolean)),
  ];
}

function awardFor({ isLevel, count, points = 0 }) {
  if (isLevel) return { name: 'Level Complete', title: 'LEVEL COMPLETE', color: [30, 64, 175] };
  if (points >= 150 || count >= 15) return { name: 'Gold', title: 'GOLD AWARD', color: [184, 134, 11] };
  if (points >= 50 || count >= 5) return { name: 'Silver', title: 'SILVER AWARD', color: [128, 128, 128] };
  return { name: 'Bronze', title: 'BRONZE AWARD', color: [205, 127, 50] };
}

function download(childData, option) {
  const doc = new jsPDF('landscape');
  const award = awardFor(option);
  const centre = (text, y) => doc.text(text, 148, y, { align: 'center', maxWidth: 240 });

  doc.setDrawColor(30, 64, 175);
  doc.setLineWidth(4);
  doc.rect(10, 10, 277, 190);
  doc.setDrawColor(59, 130, 246);
  doc.setLineWidth(1);
  doc.rect(14, 14, 269, 182);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(40);
  doc.setTextColor(30, 64, 175);
  centre('CERTIFICATE OF COMPLETION', 45);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(16);
  doc.setTextColor(100, 116, 139);
  centre('This certificate is proudly presented to', 65);

  doc.setFont('times', 'italic');
  doc.setFontSize(50);
  doc.setTextColor(15, 23, 42);
  centre(childData.name, 95);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(16);
  doc.setTextColor(100, 116, 139);
  centre(option.line, 115);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...award.color);
  centre(award.title, 145);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.setTextColor(100, 116, 139);
  doc.line(40, 175, 100, 175);
  doc.text('Date', 70, 182, { align: 'center' });
  doc.text(new Date().toLocaleDateString('en-GB'), 70, 170, { align: 'center' });
  doc.line(196, 175, 256, 175);
  doc.text('Authorized Signature', 226, 182, { align: 'center' });
  doc.text('WonderPupil Team', 226, 170, { align: 'center' });

  doc.save(`${childData.name}-${award.name.replace(' ', '-')}-Certificate.pdf`);
}

const Certificate = ({ childData, subjectReports }) => {
  const [chosen, setChosen] = useState('overall');
  const options = certificateOptions(childData, subjectReports);
  const option = options.find((o) => o.id === chosen) || options[0];
  const groups = ['Subjects', 'Completed levels'];

  return (
    <section className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-5">
      <h3 className="mb-3 flex items-center gap-2 text-base font-black text-slate-800">
        <FaAward aria-hidden className="text-amber-500" /> Certificates
      </h3>
      {option ? (
        <>
          <label htmlFor="certificate-for" className="mb-1.5 block text-xs font-bold text-slate-600">Certificate for</label>
          <select
            id="certificate-for"
            value={option.id}
            onChange={(e) => setChosen(e.target.value)}
            className="w-full min-h-11 rounded-xl border-2 border-amber-200 bg-white px-3 text-sm font-bold text-slate-800 outline-none focus:ring-4 focus:ring-amber-200"
          >
            <option value="overall">{options[0].label}</option>
            {groups.map((group) => {
              const inGroup = options.filter((o) => o.group === group);
              return inGroup.length > 0 && (
                <optgroup key={group} label={group}>
                  {inGroup.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
                </optgroup>
              );
            })}
          </select>
          <button
            type="button"
            onClick={() => download(childData, option)}
            className="mt-3 flex w-full min-h-12 items-center justify-center gap-2 rounded-xl bg-amber-500 text-sm font-black text-white hover:bg-amber-600"
          >
            <FaCertificate aria-hidden /> Download certificate
          </button>
        </>
      ) : (
        <p className="flex items-start gap-3 text-sm font-medium text-slate-600">
          <FaLock aria-hidden className="mt-1 shrink-0 text-amber-400" />
          {childData.name} can get a certificate after finishing a first activity.
        </p>
      )}
    </section>
  );
};

export default Certificate;
