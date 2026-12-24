import confetti from 'canvas-confetti';

// A burst of confetti in the logo's colours, for finishing something.
export function celebrate() {
  confetti({ particleCount: 140, spread: 80, origin: { y: 0.6 }, colors: ['#1d5bd0', '#c5301f', '#f8b008', '#1c7a3a'], disableForReducedMotion: true });
}
