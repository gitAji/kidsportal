// Our own icon drawings, in one style: a rounded outline in the colour of the
// text around it, a soft wash of the same colour and a warm yellow detail.
// Set --accent on a parent element where yellow would not show.

const soft = { fill: "currentColor", fillOpacity: 0.18 };
const solid = { fill: "currentColor" };
const accent = "var(--accent, #f8b008)";
const sun = { fill: accent };
const line = { stroke: accent };

function drawing(shapes) {
  return function Drawing(props) {
    return (
      <svg viewBox="0 0 64 64" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
        {shapes}
      </svg>
    );
  };
}

export const HeartIcon = drawing(<>
  <path d="M32 55C13 43 6 33 6 23c0-8 6-13 13-13 6 0 11 3 13 9 2-6 7-9 13-9 7 0 13 5 13 13 0 10-7 20-26 32z" style={soft} />
  <path d="M15 24c0-4 2-6 5-7" style={line} />
</>);

export const IdeaIcon = drawing(<>
  <path d="M32 6c-11 0-18 8-18 17 0 6 3 10 6 13 2 2 3 4 3 8h18c0-4 1-6 3-8 3-3 6-7 6-13 0-9-7-17-18-17z" style={soft} />
  <path d="M25 51h14M28 58h8" />
  <path d="M26 24l6 6 6-6M32 30v14" style={line} />
</>);

export const RocketIcon = drawing(<>
  <path d="M27 50q5 14 10 0z" style={sun} />
  <path d="M22 32l-11 9v11l13-7M42 32l11 9v11l-13-7" />
  <path d="M32 5c9 7 13 17 11 31l-3 10H24l-3-10C19 22 23 12 32 5z" style={soft} />
  <circle cx="32" cy="24" r="6" style={sun} />
</>);

export const FamilyIcon = drawing(<>
  <circle cx="23" cy="19" r="10" style={soft} />
  <path d="M6 55c0-12 7-20 17-20s17 8 17 20z" style={soft} />
  <circle cx="47" cy="29" r="7" style={sun} />
  <path d="M45 41c8-1 13 5 13 14H47" />
</>);

export const EnvelopeIcon = drawing(<>
  <rect x="6" y="15" width="52" height="37" rx="7" style={soft} />
  <path d="M9 20l23 18 23-18" />
  <circle cx="52" cy="15" r="7" style={sun} />
</>);

export const OpenEnvelopeIcon = drawing(<>
  <path d="M7 27L32 8l25 19v23a6 6 0 01-6 6H13a6 6 0 01-6-6z" style={soft} />
  <path d="M22 27h20M25 35h14" style={line} />
  <path d="M7 28l25 19 25-19" />
</>);

export const TicketIcon = drawing(<>
  <path d="M6 18a4 4 0 014-4h44a4 4 0 014 4v8a6 6 0 000 12v8a4 4 0 01-4 4H10a4 4 0 01-4-4v-8a6 6 0 000-12z" style={soft} />
  <path d="M42 15v4M42 29v6M42 45v4" />
  <path d="M16 27h17M16 37h11" style={line} />
</>);

export const ClockIcon = drawing(<>
  <circle cx="32" cy="32" r="26" style={soft} />
  <path d="M32 16v16" />
  <path d="M32 32l11 8" style={line} strokeWidth="5" />
  <circle cx="32" cy="32" r="2" style={solid} />
</>);

export const CookieIcon = drawing(<>
  <path d="M32 6a26 26 0 1026 26c-7 1-11-3-10-8-6 1-10-3-8-9-5-1-8-4-8-9z" style={soft} />
  <circle cx="21" cy="25" r="4" style={sun} />
  <circle cx="25" cy="43" r="4" style={sun} />
  <circle cx="42" cy="40" r="4" style={sun} />
</>);

export const LinkOutIcon = drawing(<>
  <path d="M28 14H14a6 6 0 00-6 6v30a6 6 0 006 6h30a6 6 0 006-6V36" style={soft} />
  <path d="M38 8h18v18M55 9L30 34" style={line} strokeWidth="5" />
</>);

export const RefreshIcon = drawing(<>
  <circle cx="32" cy="32" r="8" style={sun} />
  <path d="M53 26C50 16 42 10 32 10S14 16 11 25M11 12v13h13" />
  <path d="M11 38c3 10 11 16 21 16s18-6 21-15M53 52V39H40" />
</>);

export const GiftIcon = drawing(<>
  <rect x="10" y="29" width="44" height="28" rx="5" style={soft} />
  <rect x="6" y="19" width="52" height="11" rx="4" style={soft} />
  <path d="M32 20v36" style={line} strokeWidth="7" />
  <path d="M32 19c-4-10-17-13-16-4 1 5 10 4 16 4zm0 0c4-10 17-13 16-4-1 5-10 4-16 4z" style={sun} />
</>);

export const FamilySettingsIcon = drawing(<>
  <circle cx="24" cy="19" r="10" style={soft} />
  <path d="M7 55c0-12 7-20 17-20 4 0 8 1 11 4v16z" style={soft} />
  <path d="M47 34v5M47 54v5M35 47h5M54 47h5M39 39l3 3M52 52l3 3M55 39l-3 3M42 52l-3 3" />
  <circle cx="47" cy="47" r="7" style={sun} />
</>);

export const CardIcon = drawing(<>
  <rect x="5" y="13" width="54" height="39" rx="7" style={soft} />
  <path d="M6 25h52" strokeWidth="7" />
  <rect x="13" y="36" width="12" height="8" rx="2" style={sun} />
  <path d="M35 41h15" />
</>);

export const ShieldIcon = drawing(<>
  <path d="M32 6l22 8c0 22-8 36-22 44C18 50 10 36 10 14z" style={soft} />
  <path d="M21 31l8 8 14-15" style={line} strokeWidth="6" />
</>);

export const QuestionIcon = drawing(<>
  <path d="M32 7C18 7 7 17 7 30c0 6 2 11 6 15l-3 12 14-5c3 1 5 1 8 1 14 0 25-10 25-23S46 7 32 7z" style={soft} />
  <path d="M24 23c0-5 4-8 8-8s8 3 8 7c0 6-8 6-8 13M32 43v1" style={line} strokeWidth="5.5" />
</>);

export const BookIcon = drawing(<>
  <path d="M32 17C26 11 15 10 6 14v36c9-4 20-3 26 3z" style={soft} />
  <path d="M32 17c6-6 17-7 26-3v36c-9-4-20-3-26 3z" style={soft} />
  <path d="M14 25l10 1.5M14 35l10 1.5M50 25l-10 1.5M50 35l-10 1.5" style={line} />
</>);

export const PdfIcon = drawing(<>
  <path d="M14 6h24l14 14v34a4 4 0 01-4 4H14a4 4 0 01-4-4V10a4 4 0 014-4z" style={soft} />
  <path d="M38 6v14h14" />
  <path d="M31 27v20M23 40l8 8 8-8" style={line} strokeWidth="5" />
</>);

export const RobotIcon = drawing(<>
  <path d="M32 11v6" />
  <circle cx="32" cy="8" r="4" style={sun} />
  <path d="M5 29v10M59 29v10M23 50l-4 9 14-9" />
  <rect x="11" y="17" width="42" height="33" rx="13" style={soft} />
  <circle cx="23" cy="30" r="2" style={solid} />
  <circle cx="41" cy="30" r="2" style={solid} />
  <path d="M25 39q7 6 14 0" />
</>);

export const LockIcon = drawing(<>
  <path d="M19 28v-8c0-18 26-18 26 0v8" />
  <rect x="10" y="28" width="44" height="30" rx="8" style={soft} />
  <path d="M32 42v9" />
  <circle cx="32" cy="40" r="5" style={sun} />
</>);

export const DatabaseIcon = drawing(<>
  <path d="M10 14v36c0 4 10 8 22 8s22-4 22-8V14" style={soft} />
  <ellipse cx="32" cy="14" rx="22" ry="8" style={soft} />
  <path d="M10 26c0 4 10 8 22 8s22-4 22-8M10 38c0 4 10 8 22 8s22-4 22-8" />
  <path d="M19 43v1M19 31v1M19 55v1" style={line} strokeWidth="5" />
</>);

export const ScaleIcon = drawing(<>
  <path d="M32 9v47M20 57h24M12 18h40M12 18L4 37M12 18l8 19M52 18l-8 19M52 18l8 19" />
  <path d="M4 37c1 11 15 11 16 0z" style={soft} />
  <path d="M44 37c1 11 15 11 16 0z" style={soft} />
  <circle cx="32" cy="13" r="5" style={sun} />
</>);

export const EyeIcon = drawing(<>
  <path d="M4 32c8-13 17-19 28-19s20 6 28 19c-8 13-17 19-28 19S12 45 4 32z" style={soft} />
  <circle cx="32" cy="32" r="11" style={sun} />
  <circle cx="32" cy="32" r="3" style={solid} />
</>);

export const GlobeIcon = drawing(<>
  <circle cx="30" cy="34" r="24" style={soft} />
  <ellipse cx="30" cy="34" rx="11" ry="24" />
  <path d="M6 34h48M11 20h38M11 48h38" />
  <circle cx="49" cy="15" r="9" style={sun} />
</>);

export const ChildSafeIcon = drawing(<>
  <path d="M32 6l22 8c0 22-8 36-22 44C18 50 10 36 10 14z" style={soft} />
  <circle cx="32" cy="29" r="12" style={sun} />
  <path d="M28 27v1M36 27v1M27 33q5 4 10 0" strokeWidth="3" />
</>);

export const PersonLockIcon = drawing(<>
  <circle cx="24" cy="19" r="10" style={soft} />
  <path d="M7 55c0-12 7-20 17-20 4 0 7 1 9 3v17z" style={soft} />
  <path d="M41 43v-5c0-8 12-8 12 0v5" />
  <rect x="37" y="42" width="20" height="16" rx="4" style={sun} />
</>);

export const PencilIcon = drawing(<>
  <path d="M42 7l13 13-33 33-17 4 4-17z" style={soft} />
  <path d="M35 14l13 13M9 40l13 13" />
  <path d="M34 57h24" style={line} strokeWidth="5" />
</>);

export const GavelIcon = drawing(<>
  <path d="M31 27L9 49" strokeWidth="7" />
  <rect x="28" y="7" width="17" height="30" rx="5" transform="rotate(-45 36.5 22)" style={soft} />
  <path d="M31 57h27" style={line} strokeWidth="6" />
</>);

export const DocumentIcon = drawing(<>
  <rect x="10" y="6" width="44" height="52" rx="6" style={soft} />
  <path d="M20 19h24M20 29h24M20 39h12" />
  <path d="M29 49c4-6 6 4 10-2 3-4 4 1 7 0" style={line} />
</>);

export const PersonCheckIcon = drawing(<>
  <circle cx="24" cy="19" r="10" style={soft} />
  <path d="M7 55c0-12 7-20 17-20 4 0 8 1 11 4v16z" style={soft} />
  <circle cx="46" cy="46" r="12" style={sun} />
  <path d="M40 46l4 4 8-8" />
</>);

export const CopyrightIcon = drawing(<>
  <circle cx="32" cy="32" r="26" style={soft} />
  <path d="M41 24c-7-8-20-4-20 8s13 16 20 8" style={line} strokeWidth="6" />
</>);

export const BanIcon = drawing(<>
  <circle cx="32" cy="32" r="26" style={soft} />
  <path d="M14 14l36 36" style={line} strokeWidth="7" />
</>);

export const DoneIcon = drawing(<>
  <circle cx="32" cy="32" r="26" style={soft} />
  <path d="M19 33l9 9 17-19" style={line} strokeWidth="7" />
</>);

export const CalculatorIcon = drawing(<>
  <rect x="11" y="5" width="42" height="54" rx="8" style={soft} />
  <rect x="19" y="13" width="26" height="12" rx="3" style={sun} />
  <path d="M22 36v1M32 36v1M42 36v1M22 48v1M32 48v1M42 48v1" strokeWidth="7" />
</>);

export const CapIcon = drawing(<>
  <path d="M15 30v15c5 5 11 7 17 7s12-2 17-7V30" style={soft} />
  <path d="M32 11l29 13-29 13L3 24z" style={soft} />
  <path d="M55 27v17" style={line} />
  <circle cx="55" cy="47" r="4" style={sun} />
</>);

export const KeyIcon = drawing(<>
  <circle cx="21" cy="32" r="15" style={soft} />
  <circle cx="17" cy="32" r="4" style={sun} />
  <path d="M36 32h23M48 32v11M57 32v8" />
</>);

export const TagIcon = drawing(<>
  <path d="M7 11a4 4 0 014-4h21l25 25a4 4 0 010 6L38 57a4 4 0 01-6 0L7 32z" style={soft} />
  <circle cx="19" cy="19" r="5" style={sun} />
  <path d="M27 38l11 11M36 29l11 11" />
</>);

export const ChildIcon = drawing(<>
  <circle cx="32" cy="34" r="23" style={soft} />
  <path d="M31 11c-3-7 6-9 8-4" />
  <path d="M24 31v1M40 31v1" strokeWidth="5" />
  <path d="M23 41q9 9 18 0" />
  <path d="M17 39h2M45 39h2" style={line} strokeWidth="6" />
</>);

export const TeacherIcon = drawing(<>
  <rect x="5" y="8" width="54" height="38" rx="6" style={soft} />
  <path d="M15 21h22M15 31h13" />
  <circle cx="45" cy="31" r="6" style={sun} />
  <path d="M20 46l-5 12M44 46l5 12" />
</>);

export const AdminIcon = drawing(<>
  <path d="M32 6l22 8c0 22-8 36-22 44C18 50 10 36 10 14z" style={soft} />
  <circle cx="32" cy="24" r="7" style={sun} />
  <path d="M20 44c1-8 6-11 12-11s11 3 12 11" />
</>);

export const FlaskIcon = drawing(<>
  <path d="M27 7v17L11 50c-2 4 0 8 5 8h32c5 0 7-4 5-8L37 24V7z" style={soft} />
  <path d="M19 42h26l5 9c1 2 0 3-3 3H17c-3 0-4-1-3-3z" style={sun} stroke="none" />
  <path d="M23 7h18" />
  <circle cx="30" cy="47" r="2" style={solid} />
</>);

export const LaptopIcon = drawing(<>
  <rect x="11" y="11" width="42" height="33" rx="5" style={soft} />
  <path d="M5 51h54l-4 6H9z" />
  <path d="M27 20l14 9-7 2-3 6z" style={sun} />
</>);

export const CodeIcon = drawing(<>
  <rect x="5" y="9" width="54" height="46" rx="8" style={soft} />
  <path d="M6 21h52M23 30l-8 7 8 7M41 30l8 7-8 7" />
  <path d="M35 29l-6 17" style={line} />
</>);

export const LanguageIcon = drawing(<>
  <path d="M7 8h29a4 4 0 014 4v21a4 4 0 01-4 4H21l-10 8v-8H7a4 4 0 01-4-4V12a4 4 0 014-4z" style={soft} />
  <path d="M14 30l8-15 8 15M17 25h10" />
  <path d="M32 27h25a4 4 0 014 4v15a4 4 0 01-4 4h-4v9l-10-9H32a4 4 0 01-4-4V31a4 4 0 014-4z" style={sun} />
  <path d="M37 35h16M37 42h10" />
</>);

export const MicroscopeIcon = drawing(<>
  <path d="M24 10l11-4 9 24-11 4z" style={soft} />
  <path d="M42 28c12 6 12 24-4 29M9 57h46M16 46h20" />
  <path d="M39 35l2 5" style={line} strokeWidth="6" />
</>);

export const GamepadIcon = drawing(<>
  <path d="M20 16h24c10 0 17 13 17 25 0 10-9 12-14 5l-4-5H21l-4 5c-5 7-14 5-14-5 0-12 7-25 17-25z" style={soft} />
  <path d="M19 23v12M13 29h12" />
  <circle cx="42" cy="25" r="3.5" style={sun} />
  <circle cx="49" cy="33" r="3.5" style={sun} />
</>);

export const TrophyIcon = drawing(<>
  <path d="M19 15H9c0 10 5 15 12 15M45 15h10c0 10-5 15-12 15M32 40v10M26 50h12M20 58h24" />
  <path d="M19 8h26v17c0 9-6 15-13 15s-13-6-13-15z" style={soft} />
  <circle cx="32" cy="22" r="6" style={sun} />
</>);

export const PaletteIcon = drawing(<>
  <path d="M32 7C17 7 6 18 6 32s11 25 25 25c6 0 8-4 6-8-2-5 1-9 7-9h5c6 0 9-4 9-9C58 17 47 7 32 7z" style={soft} />
  <circle cx="18" cy="28" r="4" style={sun} />
  <circle cx="31" cy="18" r="4" style={solid} />
  <circle cx="45" cy="24" r="4" style={sun} />
  <circle cx="20" cy="42" r="4" style={solid} />
</>);

export const SproutIcon = drawing(<>
  <path d="M32 37C18 39 8 31 9 18c14-2 23 6 23 19z" style={soft} />
  <path d="M32 31c0-14 9-23 23-22 1 14-9 23-23 22z" style={sun} />
  <path d="M32 57V31M18 57h28" />
</>);

export const CompassIcon = drawing(<>
  <circle cx="32" cy="32" r="26" style={soft} />
  <path d="M44 20l-8 16-16 8 8-16z" />
  <path d="M44 20l-8 16-8-8z" style={sun} />
  <circle cx="32" cy="32" r="1.5" style={solid} />
</>);

export const MedalIcon = drawing(<>
  <path d="M17 6l11 20M47 6L36 26M27 6l7 13" />
  <circle cx="32" cy="41" r="18" style={soft} />
  <path d="M23 42l6 6 12-13" strokeWidth="5" />
</>);

export const BackpackIcon = drawing(<>
  <path d="M22 15v-3c0-9 20-9 20 0v3" />
  <rect x="11" y="15" width="42" height="43" rx="14" style={soft} />
  <rect x="20" y="36" width="24" height="15" rx="5" style={sun} />
  <path d="M22 27h20" />
</>);
