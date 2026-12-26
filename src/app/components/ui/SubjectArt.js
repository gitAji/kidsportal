// A subject's picture by its id.
import { SUBJECT_ICON_MAP } from '@/app/utils/subjectStyles';

export default function SubjectArt({ subject, ...props }) {
  const Art = SUBJECT_ICON_MAP[subject] || SUBJECT_ICON_MAP.default;
  return <Art {...props} />;
}
