// The picture on each achievement sticker, by the id in utils/achievements.js.
import { WpStar, WpAward, WpBolt, WpMagic, WpTrophy, WpMedal, WpRocket, WpCrown, WpMapMarkedAlt, WpHeart, WpBookOpen, WpBrain, WpFire, WpBullseye, WpLanguage, WpCalculator, WpFlask, WpFeatherAlt, WpSun, WpMoon, WpCalendarCheck } from './glyphs';

const ICONS = {
  first_star: WpStar, perfect_score: WpAward, speed_demon: WpBolt, hat_trick: WpMagic,
  gold_medal: WpTrophy, silver_medal: WpMedal, bronze_medal: WpMedal, level_5: WpRocket, level_10: WpCrown,
  multi_subject: WpMapMarkedAlt, never_give_up: WpHeart, bookworm: WpBookOpen, quiz_master: WpBrain,
  daily_streak: WpFire, top_scorer: WpBullseye, english_whiz: WpLanguage, math_master: WpCalculator,
  science_star: WpFlask, tamil_talent: WpFeatherAlt, early_bird: WpSun, night_owl: WpMoon, weekend_warrior: WpCalendarCheck,
};

// Saved records carry achievementId; the definitions carry id.
export default function AchievementIcon({ achievement, ...props }) {
  const Icon = ICONS[achievement.achievementId || achievement.id] || WpMedal;
  return <Icon {...props} />;
}
