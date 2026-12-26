// The picture for each subject, used wherever a subject is shown. The art is in
// public/images/subjects/; each file follows the subject's colours in
// utils/subjectStyles.js. They size like a react-icons glyph: by font size.
const subjectIcon = (file) => {
  function SubjectIcon({ className = '', ...props }) {
    // A small local SVG: next/image would add nothing.
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={`/images/subjects/${file}.svg`} alt="" aria-hidden="true" draggable="false" className={`h-[1.25em] w-[1.25em] shrink-0 ${className}`} {...props} />;
  }
  return SubjectIcon;
};

export const EnglishIcon = subjectIcon('english');
export const MathIcon = subjectIcon('math');
export const TamilIcon = subjectIcon('tamil');
export const ScienceIcon = subjectIcon('science');
export const CodingIcon = subjectIcon('coding');
export const ComputerScienceIcon = subjectIcon('computer-science');
export const LifeSkillsIcon = subjectIcon('life-skills');
export const EarlyLearningIcon = subjectIcon('early-learning');
export const DefaultSubjectIcon = subjectIcon('default');
