"use client";
import { FaGamepad, FaTrophy, FaPalette } from "react-icons/fa";
import { Card, toneAt } from "../pages/PageKit";
import { msg } from '@/app/i18n/msg';

const features = [
  {
    icon: FaGamepad,
    title: msg('Game-Like Adventures'),
    description: msg('We turn learning into a journey with visual paths and interactive challenges that feel like playing a game.')
  },
  {
    icon: FaTrophy,
    title: msg('Rewards & Collectibles'),
    description: msg("Children earn points and unlock cool stickers for completing tasks, giving them a sense of accomplishment.")
  },
  {
    icon: FaPalette,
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
