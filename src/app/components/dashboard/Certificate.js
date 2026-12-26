import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import { FaLock } from 'react-icons/fa';
import { AwardArt, CertificateArt } from '@/app/components/ui/icons';
import { useT, translate, dateLocale, gradeLabel } from '@/app/i18n';
import { activities } from '@/app/utils/weekActivity';
import { msg } from '@/app/i18n/msg';

// The PDF's built-in fonts only cover Latin text.
const latin = (text) => text.replace(/[\u2013\u2014]/g, '-').replace(/\u00d7/g, 'x');
const printable = (text, fallback) => (/[^\x20-\xff]/.test(latin(text)) ? fallback : latin(text));

// Only what the child has really finished can be picked.
function certificateOptions(childData, subjectReports) {
  const started = subjectReports.filter((s) => s.completedTasks > 0);
  if (!started.length) return [];
  const total = started.reduce((n, s) => n + s.completedTasks, 0);
  const grade = childData.grade;

  return [
    { id: 'overall', label: translate('All subjects ({activities})', { activities: activities(total) }), line: translate('For completing {activities} in {grade}', { activities: activities(total), grade: gradeLabel(translate, grade) }), count: total, points: childData.points || 0 },
    ...started.map((s) => ({
      id: `subject:${s.subjectId}`, group: msg('Subjects'), count: s.completedTasks,
      label: `${translate(s.subjectName)} (${activities(s.completedTasks)})`,
      line: translate('For completing {activities} in {grade} {subject}', { activities: activities(s.completedTasks), grade: gradeLabel(translate, grade), subject: translate(s.subjectName) }),
    })),
    ...started.flatMap((s) => s.levels.map((level, i) => level.isCompleted && {
      id: `level:${level.levelId}`, group: msg('Completed levels'), isLevel: true,
      label: `${translate(s.subjectName)}: ${level.levelName}`,
      line: translate('For completing "{level}" in {grade} {subject}', { level: printable(level.levelName, translate('Level {number}', { number: i + 1 })), grade: gradeLabel(translate, grade), subject: translate(s.subjectName) }),
    }).filter(Boolean)),
  ];
}

function awardFor({ isLevel, count, points = 0 }) {
  if (isLevel) return { name: msg('Level Complete'), title: msg('LEVEL COMPLETE'), color: [30, 64, 175] };
  if (points >= 150 || count >= 15) return { name: msg('Gold'), title: msg('GOLD AWARD'), color: [184, 134, 11] };
  if (points >= 50 || count >= 5) return { name: msg('Silver'), title: msg('SILVER AWARD'), color: [128, 128, 128] };
  return { name: msg('Bronze'), title: msg('BRONZE AWARD'), color: [205, 127, 50] };
}

// The logo as in the site header: the pupil beside the two-tone name.
async function drawLogo(doc) {
  const mark = new Image();
  mark.src = '/logo-mark.png';
  // Without the picture the certificate still has the name.
  const loaded = await mark.decode().then(() => true, () => false);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  const size = loaded ? 17 : 0;
  const gap = loaded ? 3 : 0;
  const first = doc.getTextWidth('Wonder');
  const x = 148.5 - (size + gap + first + doc.getTextWidth('Pupil')) / 2;
  if (loaded) doc.addImage(mark, 'PNG', x, 17, size, size, undefined, 'FAST');
  doc.setTextColor(20, 36, 92);
  doc.text('Wonder', x + size + gap, 28.5);
  doc.setTextColor(37, 99, 235);
  doc.text('Pupil', x + size + gap + first, 28.5);
}

async function download(childData, option) {
  const doc = new jsPDF('landscape');
  const award = awardFor(option);
  const centre = (text, y) => doc.text(text, 148, y, { align: 'center', maxWidth: 240 });

  doc.setDrawColor(30, 64, 175);
  doc.setLineWidth(4);
  doc.rect(10, 10, 277, 190);
  doc.setDrawColor(59, 130, 246);
  doc.setLineWidth(1);
  doc.rect(14, 14, 269, 182);

  await drawLogo(doc);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(40);
  doc.setTextColor(30, 64, 175);
  centre(translate('CERTIFICATE OF COMPLETION'), 52);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(16);
  doc.setTextColor(100, 116, 139);
  centre(translate('This certificate is proudly presented to'), 70);

  doc.setFont('times', 'italic');
  doc.setFontSize(50);
  doc.setTextColor(15, 23, 42);
  centre(childData.name, 98);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(16);
  doc.setTextColor(100, 116, 139);
  centre(option.line, 118);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...award.color);
  centre(translate(award.title), 145);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.setTextColor(100, 116, 139);
  doc.line(40, 175, 100, 175);
  doc.text(translate('Date'), 70, 182, { align: 'center' });
  doc.text(new Date().toLocaleDateString(dateLocale()), 70, 170, { align: 'center' });
  doc.line(196, 175, 256, 175);
  doc.text(translate('Authorized Signature'), 226, 182, { align: 'center' });
  doc.text(translate('WonderPupil Team'), 226, 170, { align: 'center' });

  doc.save(`${childData.name}-${translate(award.name).replace(' ', '-')}-${translate('Certificate')}.pdf`);
}

const Certificate = ({ childData, subjectReports }) => {
  const tr = useT();
  const [chosen, setChosen] = useState('overall');
  const options = certificateOptions(childData, subjectReports);
  const option = options.find((o) => o.id === chosen) || options[0];
  const groups = [msg('Subjects'), msg('Completed levels')];

  return (
    <section className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-5">
      <h3 className="mb-3 flex items-center gap-2 text-base font-black text-slate-800">
        <AwardArt aria-hidden className="text-amber-500" />{' '}{tr("Certificates")}
      </h3>
      {option ? (
        <>
          <label htmlFor="certificate-for" className="mb-1.5 block text-xs font-bold text-slate-600">{tr("Certificate for")}</label>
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
                <optgroup key={group} label={tr(group)}>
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
            <CertificateArt aria-hidden />{' '}{tr("Download certificate")}
          </button>
        </>
      ) : (
        <p className="flex items-start gap-3 text-sm font-medium text-slate-600">
          <FaLock aria-hidden className="mt-1 shrink-0 text-amber-400" />
          {childData.name}{' '}{tr("can get a certificate after finishing a first activity.")}
        </p>
      )}
    </section>
  );
};

export default Certificate;
