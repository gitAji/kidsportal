// The sticker for each achievement in utils/achievements.js. Looked up by id,
// so records already saved for a child show the same picture.
import { AwardArt, BoltArt, BrainArt, CertificateArt, CrownArt, FlameArt, HatArt, HeartArt, MapArt, MedalBronzeArt, MedalSilverArt, OpenBookArt, OwlArt, ShieldArt, StarArt, SunriseArt, TargetArt, TrophyArt } from './icons';
import { EnglishIcon, MathIcon, ScienceIcon, TamilIcon } from './SubjectIcon';

const ART = {
  first_star: StarArt,
  perfect_score: CertificateArt,
  speed_demon: BoltArt,
  hat_trick: HatArt,
  gold_medal: TrophyArt,
  silver_medal: MedalSilverArt,
  bronze_medal: MedalBronzeArt,
  level_5: AwardArt,
  level_10: CrownArt,
  multi_subject: MapArt,
  never_give_up: HeartArt,
  bookworm: OpenBookArt,
  quiz_master: BrainArt,
  daily_streak: FlameArt,
  top_scorer: TargetArt,
  english_whiz: EnglishIcon,
  math_master: MathIcon,
  science_star: ScienceIcon,
  tamil_talent: TamilIcon,
  early_bird: SunriseArt,
  night_owl: OwlArt,
  weekend_warrior: ShieldArt,
};

export default function AchievementArt({ id, className }) {
  const Art = ART[id] || AwardArt;
  return <Art className={className} />;
}
