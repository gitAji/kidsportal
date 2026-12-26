// The drawings for the home page's feature cards. They share one style: a 3px
// rounded outline in the card's colour, soft fills and a warm yellow accent.

function Drawing({ children, ...props }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      {children}
    </svg>
  );
}

/** A robot whose head is a speech bubble: something to ask. */
export function TutorIcon(props) {
  return (
    <Drawing {...props}>
      <path d="M32 12v6" stroke="#4F46E5" />
      <circle cx="32" cy="9" r="4" fill="#FBBF24" stroke="#4F46E5" />
      <rect x="4" y="29" width="8" height="14" rx="4" fill="#A5B4FC" stroke="#4F46E5" />
      <rect x="52" y="29" width="8" height="14" rx="4" fill="#A5B4FC" stroke="#4F46E5" />
      <path d="M26 18h12c9 0 15 6 15 15v6c0 9-6 15-15 15H30l-10 8 1.5-9C15 51 11 46 11 39v-6c0-9 6-15 15-15z" fill="#fff" stroke="#4F46E5" />
      <rect x="17" y="25" width="30" height="21" rx="9" fill="#6366F1" />
      <circle cx="26" cy="33.5" r="3" fill="#fff" />
      <circle cx="38" cy="33.5" r="3" fill="#fff" />
      <path d="M27 39.5q5 4 10 0" stroke="#fff" strokeWidth="2.5" />
    </Drawing>
  );
}

/** An alarm clock with a tick: time limits that the parent approves. */
export function TimeIcon(props) {
  return (
    <Drawing {...props}>
      <path d="M10 21C6 14 13 6 21 10z" fill="#93C5FD" stroke="#2563EB" />
      <path d="M54 21c4-7-3-15-11-11z" fill="#93C5FD" stroke="#2563EB" />
      <path d="M18 53l-5 6M46 53l5 6" stroke="#2563EB" />
      <circle cx="32" cy="34" r="23" fill="#DBEAFE" stroke="#2563EB" />
      <circle cx="32" cy="34" r="16" fill="#fff" />
      <path d="M32 21v2M19 34h2M45 34h-2M32 47v-2" stroke="#60A5FA" strokeWidth="2.5" />
      <path d="M32 34V26" stroke="#2563EB" />
      <path d="M32 34l7 4" stroke="#F59E0B" />
      <circle cx="32" cy="34" r="2.5" fill="#2563EB" />
      <circle cx="50" cy="48" r="10" fill="#2563EB" stroke="#fff" />
      <path d="M45.5 48.5l3 3 6-6.5" stroke="#fff" />
    </Drawing>
  );
}

/** A certificate with a ribbon seal. */
export function CertificateIcon(props) {
  return (
    <Drawing {...props}>
      <rect x="5" y="9" width="50" height="39" rx="7" fill="#FEF3C7" stroke="#D97706" />
      <path d="M15 20h30" stroke="#D97706" strokeWidth="3.5" />
      <path d="M15 29h18M15 37h12" stroke="#FBBF24" />
      <path d="M40 46l-4 15 6.5-3 3.5 4 2-14z" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
      <path d="M50 46l8 13-7-1-4 4-2-14z" fill="#D97706" stroke="#B45309" strokeWidth="2.5" />
      <circle cx="46" cy="41" r="12" fill="#FBBF24" stroke="#B45309" />
      <path d="M40.5 41.5l4 4 7-8" stroke="#fff" strokeWidth="3.5" />
    </Drawing>
  );
}

/** Rising bars and an arrow. */
export function ProgressIcon(props) {
  return (
    <Drawing {...props}>
      <rect x="9" y="39" width="12" height="17" rx="4" fill="#EDE9FE" stroke="#7C3AED" />
      <rect x="26" y="30" width="12" height="26" rx="4" fill="#C4B5FD" stroke="#7C3AED" />
      <rect x="43" y="20" width="12" height="36" rx="4" fill="#A78BFA" stroke="#7C3AED" />
      <path d="M6 57h52" stroke="#7C3AED" strokeWidth="4" />
      <path d="M9 29c13-2 23-8 31-19" stroke="#F59E0B" strokeWidth="4" />
      <path d="M31 9l10-1 1 10" stroke="#F59E0B" strokeWidth="4" />
    </Drawing>
  );
}

/** A shield with an advertiser's megaphone struck out. */
export function NoAdsIcon(props) {
  return (
    <Drawing {...props}>
      <path d="M32 4l23 8c0 24-8 39-23 48C17 51 9 36 9 12z" fill="#D1FAE5" stroke="#059669" />
      <path d="M22 33l2 10h6l-2-9" fill="#fff" stroke="#059669" />
      <path d="M17 23h8l21-9v28l-21-9h-8z" fill="#fff" stroke="#059669" />
      <path d="M20 17l25 27" stroke="#D1FAE5" strokeWidth="8" />
      <path d="M20 17l25 27" stroke="#F59E0B" strokeWidth="4" />
    </Drawing>
  );
}

/** A sprout growing out of an open book. */
export function CurriculumIcon(props) {
  return (
    <Drawing {...props}>
      <path d="M32 32V16" stroke="#059669" />
      <path d="M32 24C22 24 17 14 24 10c6-2 9 5 8 14z" fill="#6EE7B7" stroke="#059669" />
      <path d="M32 19c9 1 17-8 11-13-6-3-11 4-11 13z" fill="#34D399" stroke="#059669" />
      <path d="M32 33C26 27 15 26 6 31v24c9-5 20-4 26 2z" fill="#ECFEFF" stroke="#0891B2" />
      <path d="M32 33c6-6 17-7 26-2v24c-9-5-20-4-26 2z" fill="#A5F3FC" stroke="#0891B2" />
      <path d="M13 38.5l11 1M13 45.5l9 .8M51 38.5l-11 1M51 45.5l-9 .8" stroke="#06B6D4" strokeWidth="2.5" />
    </Drawing>
  );
}

/** A laughing face with a heart, like the one over the "i" in the logo. */
export function KidsIcon(props) {
  return (
    <Drawing {...props}>
      <circle cx="29" cy="36" r="23" fill="#FFE4E6" stroke="#E11D48" />
      <circle cx="29" cy="36" r="17" fill="#FB7185" />
      <path d="M19.5 34q3.5-5 7 0M31.5 34q3.5-5 7 0" stroke="#fff" />
      <path d="M21 41q8 9 16 0" stroke="#fff" strokeWidth="3.5" />
      <path d="M50 27c-13-7-10-18-4-16 2 .5 3.5 2 4 3.5.5-1.5 2-3 4-3.5 6-2 9 9-4 16z" fill="#F43F5E" stroke="#fff" />
    </Drawing>
  );
}
