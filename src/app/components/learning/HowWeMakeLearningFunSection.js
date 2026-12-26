"use client";
import { Card, toneAt } from "../pages/PageKit";
import { msg } from '@/app/i18n/msg';
import { GamepadIcon, PaletteIcon, TrophyIcon } from '@/app/components/ui/Drawings';

const features = [
  {
    icon: GamepadIcon,
    title: msg('Game-Like Adventures'),
    description: msg('We turn learning into a journey with visual paths and interactive challenges that feel like playing a game.')
  },
  {
    icon: TrophyIcon,
    title: msg('Rewards & Collectibles'),
    description: msg("Children earn points and unlock cool stickers for completing tasks, giving them a sense of accomplishment.")
  },
  {
    icon: PaletteIcon,
    title: msg('Avatar Customization'),
    description: msg("Kids can spend their points in the Avatar Shop to personalize their character and express their creativity.")
  }
];

export default function HowWeMakeLearningFunSection() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {features.map((feature, index) => (
        <Card key={feature.title} icon={feature.icon} tone={toneAt(index + 1)} title={feature.title}>
          {feature.description}
        </Card>
      ))}
    </div>
  );
}
