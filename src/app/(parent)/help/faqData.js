
import { msg } from '@/app/i18n/msg';// Shared with page.js (server, for FAQPage structured data) so the real
// Q&A content only has to be written once.
export const faqs = [
  {
    category: "getting-started",
    question: msg("How do I start my child's learning journey?"),
    answer: msg("It's easy! First, register your parent account. From your dashboard, click 'Add Child' to create a learner profile. Your child can then log in using the unique credentials you set for them.")
  },
  {
    category: "account",
    question: msg("How can I manage my child's account?"),
    answer: msg("Everything is controlled from your secure Parent Dashboard. You can update their mission credentials, customize their avatar, and see their learning progress in real-time.")
  },
  {
    category: "billing",
    question: msg("What's the difference between Free and Premium?"),
    answer: msg("The Free plan includes the first two 'Missions' of every subject. Premium unlocks the full world of learning—hundreds of lessons, advanced analytics, and deeper student insights.")
  },
  {
    category: "getting-started",
    question: msg("Which devices are supported for learning?"),
    answer: msg("WonderPupil is built for the modern world. It works beautifully on tablets (iPad/Android), laptops, and desktop computers. Progress is saved automatically regardless of the device used.")
  },
  {
    category: "safety",
    question: msg("Is the learning environment secure?"),
    answer: msg("Yes, 100%. WonderPupil is a digital safe-haven. There are no ads, no external chat, and no ad tracking. We focus entirely on providing a pure, distracted-free learning experience.")
  }
];
