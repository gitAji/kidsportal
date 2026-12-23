// Grade 3 English activities. The data is generated: edit
// scripts/grade3_english/units_*.py and run build.py there.
import SortingBins from '@/app/components/ui/concept-visuals/SortingBins';
import SentenceBuilder from '@/app/components/ui/concept-visuals/SentenceBuilder';
import PunctuationPicker from '@/app/components/ui/concept-visuals/PunctuationPicker';
import activities from './englishGrade3.json';

const COMPONENTS = { sort: SortingBins, build: SentenceBuilder, pick: PunctuationPicker };

export default Object.fromEntries(Object.entries(activities).map(
  ([taskId, { kind, rounds }]) => [taskId, { Component: COMPONENTS[kind], props: { rounds } }],
));
