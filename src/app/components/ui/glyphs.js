// WonderPupil's interface icons: a rounded outline in the colour of the text
// around it with a soft wash of the same colour, the small-size partner of the
// drawings in ./Drawings.js. They size by font size, or with `size`.

// --soft turns the wash up, for an icon that has to be a solid shape.
const soft = { fill: "currentColor", fillOpacity: "var(--soft, 0.22)" };
const full = { fill: "currentColor" };

function glyph(shapes) {
  return function Glyph({ size = "1em", color, title, style, ...props }) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        aria-hidden={title || props["aria-label"] ? undefined : true} style={color ? { color, ...style } : style} {...props}>
        {title && <title>{title}</title>}
        {shapes}
      </svg>
    );
  };
}

// Arrows, marks and controls
export const WpArrowRight = glyph(<path d="M4 12h15M13 5.5l6.5 6.5-6.5 6.5" strokeWidth="2.6" />);
export const WpArrowLeft = glyph(<path d="M20 12H5M11 5.5L4.5 12l6.5 6.5" strokeWidth="2.6" />);
export const WpArrowUp = glyph(<path d="M12 20V5M5.5 11L12 4.5l6.5 6.5" strokeWidth="2.6" />);
export const WpArrowDown = glyph(<path d="M12 4v15M5.5 13l6.5 6.5 6.5-6.5" strokeWidth="2.6" />);
export const WpChevronDown = glyph(<path d="M5 9l7 7 7-7" strokeWidth="2.8" />);
export const WpChevronRight = glyph(<path d="M9 5l7 7-7 7" strokeWidth="2.8" />);
export const WpChevronLeft = glyph(<path d="M15 5l-7 7 7 7" strokeWidth="2.8" />);
export const WpCaretDown = glyph(<path d="M6 9h12l-6 7z" style={full} />);
export const WpCheck = glyph(<path d="M4.5 12.5l5 5L19.5 7" strokeWidth="3" />);
export const WpCheckDouble = glyph(<path d="M2 12.5l4.5 4.5L15 8M11.5 16.5l.5.5 9-9.5" strokeWidth="2.4" />);
export const WpTimes = glyph(<path d="M6 6l12 12M18 6L6 18" strokeWidth="3" />);
export const WpPlus = glyph(<path d="M12 5v14M5 12h14" strokeWidth="3" />);
export const WpMinus = glyph(<path d="M5 12h14" strokeWidth="3" />);
export const WpBars = glyph(<path d="M4 6.5h16M4 12h16M4 17.5h16" strokeWidth="2.4" />);
export const WpCheckCircle = glyph(<><circle cx="12" cy="12" r="9.5" style={soft} /><path d="M7.5 12.5l3 3 6-6.5" strokeWidth="2.4" /></>);
export const WpTimesCircle = glyph(<><circle cx="12" cy="12" r="9.5" style={soft} /><path d="M9 9l6 6M15 9l-6 6" strokeWidth="2.4" /></>);
export const WpQuestionCircle = glyph(<><circle cx="12" cy="12" r="9.5" style={soft} /><path d="M9.3 9.3c.3-1.6 1.4-2.4 2.8-2.4 1.5 0 2.7.9 2.7 2.3 0 2-2.7 2.1-2.7 4M12 16.8v.2" /></>);
export const WpExclamationCircle = glyph(<><circle cx="12" cy="12" r="9.5" style={soft} /><path d="M12 7v6M12 16.6v.2" strokeWidth="2.6" /></>);
export const WpInfoCircle = glyph(<><circle cx="12" cy="12" r="9.5" style={soft} /><path d="M12 11v6M12 7.2v.2" strokeWidth="2.6" /></>);
export const WpExclamationTriangle = glyph(<><path d="M10.3 4.2L2.8 17.3c-.8 1.4.2 3.2 1.8 3.2h14.8c1.6 0 2.6-1.8 1.8-3.2L13.7 4.2c-.8-1.4-2.6-1.4-3.4 0z" style={soft} /><path d="M12 9v5M12 17.2v.2" strokeWidth="2.4" /></>);
export const WpSpinner = glyph(<><circle cx="12" cy="12" r="9" strokeOpacity="0.25" strokeWidth="3" /><path d="M12 3a9 9 0 019 9" strokeWidth="3" /></>);
export const WpCircle = glyph(<circle cx="12" cy="12" r="9" style={full} />);
export const WpSquare = glyph(<rect x="4" y="4" width="16" height="16" rx="3" style={full} />);
export const WpBan = glyph(<><circle cx="12" cy="12" r="9.5" style={soft} /><path d="M5.5 5.5l13 13" strokeWidth="2.4" /></>);

// Media
export const WpPlay = glyph(<path d="M7 4.8v14.4c0 1 1.1 1.6 2 1.1l11-7.2c.8-.5.8-1.7 0-2.2L9 3.7c-.9-.5-2 .1-2 1.1z" style={full} />);
export const WpPlayCircle = glyph(<><circle cx="12" cy="12" r="9.5" style={soft} /><path d="M10 8.3v7.4l6-3.7z" style={full} /></>);
export const WpStop = glyph(<rect x="5.5" y="5.5" width="13" height="13" rx="3" style={full} />);
export const WpVolumeUp = glyph(<><path d="M3 9.5h3.5L12 5v14l-5.5-4.5H3z" style={soft} /><path d="M15.5 9c1.6 1.6 1.6 4.4 0 6M18.5 6c3.3 3.3 3.3 8.7 0 12" /></>);
export const WpVolumeMute = glyph(<><path d="M3 9.5h3.5L12 5v14l-5.5-4.5H3z" style={soft} /><path d="M16 9.5l5 5M21 9.5l-5 5" /></>);
export const WpHeadphones = glyph(<><path d="M4 15v-3a8 8 0 0116 0v3" /><rect x="3" y="14" width="5" height="7" rx="2" style={soft} /><rect x="16" y="14" width="5" height="7" rx="2" style={soft} /></>);

// Actions
export const WpRedo = glyph(<path d="M19.5 9A8 8 0 1020 12M20 4v5h-5" strokeWidth="2.4" />);
export const WpUndo = glyph(<path d="M4.5 9A8 8 0 114 12M4 4v5h5" strokeWidth="2.4" />);
export const WpHistory = glyph(<><path d="M4.5 9A8 8 0 114 12M4 4v5h5" /><path d="M12 8v4.5l3 2" /></>);
export const WpSync = glyph(<path d="M20 10a8 8 0 00-14.5-3M5 3v4.5h4.5M4 14a8 8 0 0014.5 3M19 21v-4.5h-4.5" strokeWidth="2.4" />);
export const WpSyncAlt = glyph(<path d="M4 8.5h14M15 5l3.5 3.5L15 12M20 15.5H6M9 12l-3.5 3.5L9 19" strokeWidth="2.2" />);
export const WpRandom = glyph(<path d="M3 7h3c5 0 7 10 12 10h3M3 17h3c2 0 3.4-1.6 4.6-3.5M13.4 10.5C14.6 8.6 16 7 18 7h3M18.5 4.5L21 7l-2.5 2.5M18.5 14.5L21 17l-2.5 2.5" />);
export const WpSearch = glyph(<><circle cx="10.5" cy="10.5" r="7" style={soft} /><path d="M15.7 15.7L21 21" strokeWidth="2.6" /></>);
export const WpFilter = glyph(<path d="M3 4.5h18l-7 8.5v6.5l-4-2v-4.5z" style={soft} />);
export const WpDownload = glyph(<><path d="M4 15v3a3 3 0 003 3h10a3 3 0 003-3v-3" style={soft} /><path d="M12 3v12M7 10.5l5 5 5-5" strokeWidth="2.3" /></>);
export const WpSave = glyph(<><path d="M4 5a2 2 0 012-2h10l4 4v12a2 2 0 01-2 2H6a2 2 0 01-2-2z" style={soft} /><path d="M8 3v5h7V3M8 21v-6h8v6" /></>);
export const WpCopy = glyph(<><rect x="8.5" y="8.5" width="12" height="12" rx="2.5" style={soft} /><path d="M15.5 8.5V5.5a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2h3" /></>);
export const WpPrint = glyph(<><path d="M7 8V3h10v5" /><path d="M7 17H5a2 2 0 01-2-2v-5a2 2 0 012-2h14a2 2 0 012 2v5a2 2 0 01-2 2h-2" style={soft} /><rect x="7" y="13" width="10" height="8" rx="1" /></>);
export const WpTrash = glyph(<><path d="M5.5 7l1 12.5a2 2 0 002 1.5h7a2 2 0 002-1.5l1-12.5" style={soft} /><path d="M3.5 7h17M9 7V4.5A1.5 1.5 0 0110.5 3h3A1.5 1.5 0 0115 4.5V7" /></>);
export const WpTrashAlt = glyph(<><path d="M5.5 7l1 12.5a2 2 0 002 1.5h7a2 2 0 002-1.5l1-12.5" style={soft} /><path d="M3.5 7h17M9 7V4.5A1.5 1.5 0 0110.5 3h3A1.5 1.5 0 0115 4.5V7M10 11v6M14 11v6" /></>);
export const WpEdit = glyph(<><path d="M11 5H6a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3v-5" style={soft} /><path d="M17.5 3.5a2.1 2.1 0 013 3L12 15l-4 1 1-4z" /></>);
export const WpPen = glyph(<><path d="M15.5 4a2.8 2.8 0 014 4L8 19.5 3 21l1.5-5z" style={soft} /><path d="M13.5 6l4.5 4.5" /></>);
export const WpPencilAlt = glyph(<><path d="M15.5 4a2.8 2.8 0 014 4L8 19.5 3 21l1.5-5z" style={soft} /><path d="M13.5 6l4.5 4.5M13 21h8" /></>);
export const WpEraser = glyph(<><path d="M14 4.5l5.5 5.5a2 2 0 010 2.8L12.5 20H8l-4.5-4.5a2 2 0 010-2.8l7.7-8.2a2 2 0 012.8 0z" style={soft} /><path d="M7 9l8 8M10 20h11" /></>);
export const WpBackspace = glyph(<><path d="M8.5 5H19a2 2 0 012 2v10a2 2 0 01-2 2H8.5L2.5 12z" style={soft} /><path d="M11.5 9.5l5 5M16.5 9.5l-5 5" /></>);
export const WpReply = glyph(<path d="M9 5l-6 6 6 6M3 11h10c5 0 8 3 8 8" strokeWidth="2.3" />);
export const WpExternalLinkAlt = glyph(<><path d="M11 5H6a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3v-5" style={soft} /><path d="M14 3h7v7M21 3L11 13" /></>);
export const WpExpandAlt = glyph(<path d="M14 3h7v7M21 3l-7.5 7.5M10 21H3v-7M3 21l7.5-7.5" strokeWidth="2.3" />);
export const WpCompressAlt = glyph(<path d="M20 10h-6V4M14 10l7-7M4 14h6v6M10 14l-7 7" strokeWidth="2.3" />);
export const WpSignInAlt = glyph(<><path d="M14 3h4a3 3 0 013 3v12a3 3 0 01-3 3h-4" style={soft} /><path d="M3 12h12M10.5 7.5L15 12l-4.5 4.5" /></>);
export const WpSignOutAlt = glyph(<><path d="M10 3H6a3 3 0 00-3 3v12a3 3 0 003 3h4" style={soft} /><path d="M9 12h12M16.5 7.5L21 12l-4.5 4.5" /></>);
export const WpPowerOff = glyph(<path d="M12 3v9M7 6a8.5 8.5 0 1010 0" strokeWidth="2.6" />);
export const WpPaperPlane = glyph(<><path d="M21.5 3L14.5 21l-3.5-8-8-3.5z" style={soft} /><path d="M21.5 3L11 13" /></>);

// People
export const WpUserCircle = glyph(<><circle cx="12" cy="12" r="9.5" style={soft} /><circle cx="12" cy="9.5" r="3" /><path d="M6 19c.8-3 3-4.5 6-4.5s5.2 1.5 6 4.5" /></>);
export const WpUserAlt = glyph(<><circle cx="12" cy="7.5" r="4.5" style={soft} /><path d="M4 21c0-5 3.5-7.5 8-7.5s8 2.5 8 7.5z" style={soft} /></>);
export const WpUsers = glyph(<><circle cx="9" cy="8" r="4" style={soft} /><path d="M2 20.5c0-4.5 3-7 7-7s7 2.5 7 7z" style={soft} /><path d="M16 4.5a3.5 3.5 0 010 7M18.5 14.2c2.2.8 3.5 3 3.5 6.3" /></>);
export const WpUserPlus = glyph(<><circle cx="9" cy="8" r="4" style={soft} /><path d="M2 20.5c0-4.5 3-7 7-7s7 2.5 7 7z" style={soft} /><path d="M19 7v6M16 10h6" strokeWidth="2.4" /></>);
export const WpUserMinus = glyph(<><circle cx="9" cy="8" r="4" style={soft} /><path d="M2 20.5c0-4.5 3-7 7-7s7 2.5 7 7z" style={soft} /><path d="M16 10h6" strokeWidth="2.4" /></>);
export const WpUserCog = glyph(<><circle cx="9" cy="8" r="4" style={soft} /><path d="M2 20.5c0-4.5 3-7 7-7 1.5 0 2.8.3 3.9 1v6z" style={soft} /><circle cx="17.5" cy="16.5" r="2.5" /><path d="M17.5 11.5v1.5M17.5 20v1.5M12.5 16.5H14M21 16.5h1.5M14 13l1 1M20 19l1 1M21 13l-1 1M15 19l-1 1" strokeWidth="1.6" /></>);
export const WpUsersCog = glyph(<><circle cx="7" cy="7.5" r="3.2" style={soft} /><circle cx="16.5" cy="6.5" r="2.5" style={soft} /><path d="M2 19c0-4 2-6.5 5-6.5 1.8 0 3.2.8 4 2.3" /><circle cx="16.5" cy="16.5" r="2.5" style={soft} /><path d="M16.5 11.5V13M16.5 20v1.5M11.5 16.5H13M20 16.5h1.5M13 13l1 1M19 19l1 1M20 13l-1 1M14 19l-1 1" strokeWidth="1.6" /></>);
export const WpUserShield = glyph(<><path d="M12 2.5l8 3c0 8-3 13.5-8 16-5-2.5-8-8-8-16z" style={soft} /><circle cx="12" cy="9" r="2.6" /><path d="M7.8 16c.6-2.3 2.1-3.3 4.2-3.3s3.6 1 4.2 3.3" /></>);
export const WpUserLock = glyph(<><circle cx="9" cy="8" r="4" style={soft} /><path d="M2 20.5c0-4.5 3-7 7-7 1.4 0 2.7.3 3.7 1v6z" style={soft} /><rect x="14" y="15" width="8" height="6.5" rx="1.5" style={soft} /><path d="M15.8 15v-1.5a2.2 2.2 0 014.4 0V15" /></>);
export const WpUserAstronaut = glyph(<><circle cx="12" cy="10" r="8" style={soft} /><rect x="7.5" y="7" width="9" height="6.5" rx="3.2" /><path d="M6 21.5c.8-2.5 3-3.5 6-3.5s5.2 1 6 3.5M20 8v4" /></>);
export const WpChild = glyph(<><circle cx="12" cy="13" r="8.5" style={soft} /><path d="M11.5 4.5c-1-2.5 2.5-3 3-1M9 11.5v.2M15 11.5v.2M8.5 15.5c2 2.5 5 2.5 7 0" /></>);
export const WpSmile = glyph(<><circle cx="12" cy="12" r="9.5" style={soft} /><path d="M8.5 9v.5M15.5 9v.5M7.5 14c2.5 3.5 6.5 3.5 9 0" strokeWidth="2.2" /></>);
export const WpSmileWink = glyph(<><circle cx="12" cy="12" r="9.5" style={soft} /><path d="M8.5 9v.5M13.8 9.5h3.4M7.5 14c2.5 3.5 6.5 3.5 9 0" strokeWidth="2.2" /></>);
export const WpBrain = glyph(<><path d="M12 5.5C11 3 6.5 3 6 6.5 3 7 2.5 11 4.5 12.5 3 15 4.5 18.5 7.5 18c.5 3 3.5 3.5 4.5 1.5 1 2 4 1.5 4.5-1.5 3 .5 4.5-3 3-5.5 2-1.5 1.5-5.5-1.5-6C17.5 3 13 3 12 5.5z" style={soft} /><path d="M12 5.5v14M8 10c1.5 0 2.5.8 2.8 2M16 14c-1.5 0-2.5-.8-2.8-2" /></>);

// Gestures
export const WpHandPointUp = glyph(<path d="M9 13V4.5a1.8 1.8 0 013.6 0V10c3-.6 6.9.2 6.9 2.5v2c0 4.2-2.5 7-6.5 7s-5-2-7.5-6c-.8-1.4.6-2.6 1.9-1.6z" style={soft} />);
export const WpHandPointDown = glyph(<path d="M9 13V4.5a1.8 1.8 0 013.6 0V10c3-.6 6.9.2 6.9 2.5v2c0 4.2-2.5 7-6.5 7s-5-2-7.5-6c-.8-1.4.6-2.6 1.9-1.6z" transform="rotate(180 12 12)" style={soft} />);
export const WpHandPointer = glyph(<><path d="M9 13V7.5a1.8 1.8 0 013.6 0V11c3-.6 6.9.2 6.9 2.5v1c0 4-2.5 7-6.5 7s-5-2-7.5-6c-.8-1.4.6-2.6 1.9-1.6z" style={soft} /><path d="M6.5 6.5a5 5 0 018.5-2" /></>);

// Messages and notices
export const WpEnvelope = glyph(<><rect x="2.5" y="5" width="19" height="14" rx="3" style={soft} /><path d="M3.5 7l8.5 6.5L20.5 7" /></>);
export const WpCommentDots = glyph(<><path d="M12 3.5c-5.5 0-9.5 3.5-9.5 8 0 2.2 1 4.2 2.6 5.6L4 21l4.8-2c1 .3 2 .5 3.2.5 5.5 0 9.5-3.5 9.5-8s-4-8-9.5-8z" style={soft} /><path d="M8 11.5v.2M12 11.5v.2M16 11.5v.2" strokeWidth="2.6" /></>);
export const WpBell = glyph(<><path d="M6 10a6 6 0 0112 0c0 5 2 6.5 2 7.5H4c0-1 2-2.5 2-7.5z" style={soft} /><path d="M10 21c1.2.9 2.8.9 4 0M12 4V2.5" /></>);
export const WpTicketAlt = glyph(<><path d="M3 7a1.5 1.5 0 011.5-1.5h15A1.5 1.5 0 0121 7v2.5a2.5 2.5 0 000 5V17a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 17v-2.5a2.5 2.5 0 000-5z" style={soft} /><path d="M15 6v1.5M15 11.3v1.4M15 16.5V18" /></>);

// Time
export const WpClock = glyph(<><circle cx="12" cy="12" r="9.5" style={soft} /><path d="M12 6.5V12l3.8 2.5" strokeWidth="2.2" /></>);
export const WpCalendarAlt = glyph(<><rect x="3" y="5" width="18" height="16" rx="3" style={soft} /><path d="M3 10h18M8 3v4M16 3v4M7.5 14v.2M12 14v.2M16.5 14v.2M7.5 17.5v.2M12 17.5v.2" /></>);
export const WpCalendarPlus = glyph(<><rect x="3" y="5" width="18" height="16" rx="3" style={soft} /><path d="M3 10h18M8 3v4M16 3v4M12 12.5v6M9 15.5h6" /></>);
export const WpCalendarCheck = glyph(<><rect x="3" y="5" width="18" height="16" rx="3" style={soft} /><path d="M3 10h18M8 3v4M16 3v4M8.5 15.5l2.5 2.5 4.5-4.5" /></>);

// Places and things
export const WpHome = glyph(<><path d="M5 10.5V19a2 2 0 002 2h10a2 2 0 002-2v-8.5L12 5z" style={soft} /><path d="M2.5 11.5L12 3.5l9.5 8M10 21v-6h4v6" /></>);
export const WpGlobe = glyph(<><circle cx="12" cy="12" r="9.5" style={soft} /><ellipse cx="12" cy="12" rx="4.5" ry="9.5" /><path d="M2.5 12h19" /></>);
export const WpGlobeAmericas = glyph(<><circle cx="12" cy="12" r="9.5" style={soft} /><path d="M7 4.5c-.5 2.5 1 3.5 3 3.5s2 1.5 1 3-3 .5-3.5 2.5 2.5 2 2.5 4v4M20 8c-2 0-4.5.5-4.5 3s2 2 2.5 3.5.5 2 1 2.5" /></>);
export const WpCompass = glyph(<><circle cx="12" cy="12" r="9.5" style={soft} /><path d="M16 8l-2.5 5.5L8 16l2.5-5.5z" /></>);
export const WpRoute = glyph(<><circle cx="6" cy="18.5" r="2.5" style={soft} /><circle cx="18" cy="5.5" r="2.5" style={soft} /><path d="M8.5 18.5H16a3.2 3.2 0 000-6.5H8a3.2 3.2 0 010-6.5h7.5" /></>);
export const WpMapMarkedAlt = glyph(<><path d="M3 13l5-2 8 3 5-2v7l-5 2-8-3-5 2z" style={soft} /><path d="M12 11c-2.5-2.5-3.5-4-3.5-5.5a3.5 3.5 0 017 0c0 1.5-1 3-3.5 5.5zM12 5.5v.2" /></>);
export const WpBook = glyph(<><path d="M5 5a2.5 2.5 0 012.5-2.5H19V17H7.5A2.5 2.5 0 005 19.5z" style={soft} /><path d="M5 19.5A2.5 2.5 0 007.5 22H19v-5M9 7h6" /></>);
export const WpBookOpen = glyph(<><path d="M12 6.5C10 4.5 6.5 4 2.5 5v13.5c4-1 7.5-.5 9.5 1.5z" style={soft} /><path d="M12 6.5c2-2 5.5-2.5 9.5-1.5v13.5c-4-1-7.5-.5-9.5 1.5z" style={soft} /></>);
export const WpFileAlt = glyph(<><path d="M6 2.5h8l5.5 5.5v11.5a2 2 0 01-2 2H6a2 2 0 01-2-2v-15a2 2 0 012-2z" style={soft} /><path d="M14 2.5V8h5.5M8 12.5h8M8 16.5h5" /></>);
export const WpFilePdf = glyph(<><path d="M6 2.5h8l5.5 5.5v11.5a2 2 0 01-2 2H6a2 2 0 01-2-2v-15a2 2 0 012-2z" style={soft} /><path d="M14 2.5V8h5.5M12 11v7M9 15l3 3 3-3" /></>);
export const WpFileInvoiceDollar = glyph(<><path d="M6 2.5h8l5.5 5.5v11.5a2 2 0 01-2 2H6a2 2 0 01-2-2v-15a2 2 0 012-2z" style={soft} /><path d="M14 2.5V8h5.5M14 11.5h-2.8a1.7 1.7 0 000 3.4h1.6a1.7 1.7 0 010 3.4H10M12 10v1.5M12 18.3v1.5M7.5 6.5h3" strokeWidth="1.7" /></>);
export const WpScroll = glyph(<><path d="M7 4h11a2 2 0 012 2v11a3 3 0 01-3 3H7z" style={soft} /><path d="M7 20a3 3 0 01-3-3v-1h9v1a3 3 0 003 3M7 4a2.5 2.5 0 00-2.5 2.5V9H7M10.5 8.5h6M10.5 12h6" /></>);
export const WpCreditCard = glyph(<><rect x="2.5" y="5" width="19" height="14" rx="3" style={soft} /><path d="M2.5 9.5h19" strokeWidth="2.6" /><path d="M6 15h4" /></>);
export const WpMobileAlt = glyph(<><rect x="6" y="2.5" width="12" height="19" rx="3" style={soft} /><path d="M10.5 18h3" /></>);
export const WpKeyboard = glyph(<><rect x="2" y="6" width="20" height="12.5" rx="3" style={soft} /><path d="M6 10v.2M10 10v.2M14 10v.2M18 10v.2M8 14.5h8" strokeWidth="2.4" /></>);
export const WpDatabase = glyph(<><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13" style={soft} /><ellipse cx="12" cy="5.5" rx="8" ry="3" style={soft} /><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>);
export const WpCog = glyph(<><path d="M10.3 2.5h3.4l.5 2.7 1.9 1.1 2.6-.9 1.7 3-2.1 1.8v2.2l2.1 1.8-1.7 3-2.6-.9-1.9 1.1-.5 2.7h-3.4l-.5-2.7-1.9-1.1-2.6.9-1.7-3 2.1-1.8v-2.2L3.6 8.4l1.7-3 2.6.9 1.9-1.1z" style={soft} /><circle cx="12" cy="11.3" r="3" /></>);
export const WpWrench = glyph(<path d="M14.5 6.5a4.5 4.5 0 015.8-3.3l-3 3 .5 2.5 2.5.5 3-3a4.5 4.5 0 01-6.1 5.4L9 19.8a2.3 2.3 0 01-3.3-3.3l8.2-8.2a4.5 4.5 0 01.6-1.8z" transform="translate(-1 0)" style={soft} />);
export const WpBug = glyph(<><rect x="7" y="8" width="10" height="13" rx="5" style={soft} /><path d="M9 8a3 3 0 016 0M12 12v9M3 9l4 3M21 9l-4 3M3 15h4M21 15h-4M4 21l3.5-3M20 21l-3.5-3" /></>);
export const WpKey = glyph(<><circle cx="7.5" cy="14.5" r="5" style={soft} /><path d="M11 11l9.5-8M17 6l3 3M14.5 8l2 2" /></>);
export const WpLock = glyph(<><rect x="4" y="10" width="16" height="11.5" rx="3" style={soft} /><path d="M8 10V7a4 4 0 018 0v3M12 14.5v2.5" /></>);
export const WpLockOpen = glyph(<><rect x="4" y="10" width="16" height="11.5" rx="3" style={soft} /><path d="M8 10V7a4 4 0 017.8-1.3M12 14.5v2.5" /></>);
export const WpEye = glyph(<><path d="M2 12c2.5-4.5 6-7 10-7s7.5 2.5 10 7c-2.5 4.5-6 7-10 7s-7.5-2.5-10-7z" style={soft} /><circle cx="12" cy="12" r="3" /></>);
export const WpEyeSlash = glyph(<><path d="M2 12c2.5-4.5 6-7 10-7s7.5 2.5 10 7c-2.5 4.5-6 7-10 7s-7.5-2.5-10-7z" style={soft} /><circle cx="12" cy="12" r="3" /><path d="M4 3.5l16 17" strokeWidth="2.4" /></>);
export const WpShieldAlt = glyph(<><path d="M12 2.5l8 3c0 8-3 13.5-8 16-5-2.5-8-8-8-16z" style={soft} /><path d="M8.5 11.5l2.5 2.5 4.5-5" /></>);
export const WpCookieBite = glyph(<><path d="M12 2.5a9.5 9.5 0 109.5 9.5c-2.5.4-4-1.1-3.5-3-2.3.4-3.7-1.1-3-3.2-2-.3-3-1.5-3-3.3z" style={soft} /><path d="M8 9.5v.2M9.5 15.5v.2M15 14.5v.2M12.5 11.5v.2" strokeWidth="2.8" /></>);
export const WpTag = glyph(<><path d="M3 4.5A1.5 1.5 0 014.5 3H11l9.5 9.5a1.5 1.5 0 010 2.1l-5.9 5.9a1.5 1.5 0 01-2.1 0L3 11z" style={soft} /><path d="M7.5 7.5v.2" strokeWidth="2.8" /></>);
export const WpGift = glyph(<><rect x="4" y="11" width="16" height="10" rx="2" style={soft} /><rect x="3" y="7" width="18" height="4" rx="1.5" style={soft} /><path d="M12 7v14M12 7C10.5 3 6 2.5 6.5 5S10 7 12 7zM12 7c1.5-4 6-4.5 5.5-2S14 7 12 7z" /></>);
export const WpGifts = glyph(<><rect x="2.5" y="10" width="12" height="11" rx="2" style={soft} /><rect x="14.5" y="14" width="7" height="7" rx="1.5" style={soft} /><path d="M8.5 10v11M8.5 10C7 6.5 3.5 6 4 8s3 2 4.5 2zm0 0c1.5-3.5 5-4 4.5-2s-3 2-4.5 2zM18 14v7" /></>);
export const WpShoppingCart = glyph(<><path d="M5.5 6h16l-2 9h-12z" style={soft} /><path d="M2.5 3h2.2l2.8 12M9 20v.2M17.5 20v.2" /><circle cx="9" cy="20" r="1" /><circle cx="17.5" cy="20" r="1" /></>);
export const WpHeart = glyph(<path d="M12 20.5C5 16 2.5 12.5 2.5 8.8 2.5 6 4.7 4 7.3 4c2 0 3.8 1.2 4.7 3 .9-1.8 2.7-3 4.7-3 2.6 0 4.8 2 4.8 4.8 0 3.7-2.5 7.2-9.5 11.7z" style={full} />);

// Learning and play
export const WpStar = glyph(<path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z" style={full} />);
export const WpTrophy = glyph(<><path d="M7 3.5h10V9a5 5 0 01-10 0z" style={soft} /><path d="M7 5.5H3.5c0 3.5 1.8 5 4.3 5.2M17 5.5h3.5c0 3.5-1.8 5-4.3 5.2M12 14v4M8 21h8M9.5 18h5" /></>);
export const WpMedal = glyph(<><circle cx="12" cy="15" r="6.5" style={soft} /><path d="M7 2.5L10.5 9M17 2.5L13.5 9M9.5 15l1.8 1.8 3.2-3.4" /></>);
export const WpAward = glyph(<><circle cx="12" cy="9" r="6.5" style={soft} /><path d="M8.5 14.5L7 21.5l5-2.8 5 2.8-1.5-7" /><path d="M12 6.5v5M9.5 9h5" /></>);
export const WpCertificate = glyph(<><rect x="2.5" y="4" width="19" height="13" rx="2.5" style={soft} /><path d="M6.5 8.5h7M6.5 12h4" /><circle cx="16.5" cy="14.5" r="3" style={soft} /><path d="M15 17l-.8 4.5 2.3-1.3 2.3 1.3L18 17" /></>);
export const WpCrown = glyph(<><path d="M3 7l4.5 4L12 4.5l4.5 6.5L21 7l-2 11H5z" style={soft} /><path d="M5.5 21h13" /></>);
export const WpBullseye = glyph(<><circle cx="12" cy="12" r="9.5" style={soft} /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.2" style={full} /></>);
export const WpFire = glyph(<><path d="M12 2.5c1 4 6.5 6 6.5 12a6.5 6.5 0 01-13 0c0-3 1.5-4.5 2.5-5.5.2 2 1 3 2 3.5C9.5 8.5 10.5 5 12 2.5z" style={soft} /><path d="M12 21c-1.6 0-2.8-1.2-2.8-2.8 0-1.8 1.8-2.5 2.3-4.2 2 1.3 3.3 2.6 3.3 4.2 0 1.6-1.2 2.8-2.8 2.8z" /></>);
export const WpBolt = glyph(<path d="M13.5 2.5L4.5 13.5H11l-.5 8 9-11H13z" style={soft} />);
export const WpRocket = glyph(<><path d="M12 2.5c4 2.7 5.5 7 4.5 12.5h-9C6.5 9.5 8 5.2 12 2.5z" style={soft} /><circle cx="12" cy="9.5" r="1.8" /><path d="M7.5 12L4.5 15v4l3.5-2M16.5 12l3 3v4l-3.5-2M10.5 18.5c0 1.5.7 2.5 1.5 3 .8-.5 1.5-1.5 1.5-3" /></>);
export const WpGraduationCap = glyph(<><path d="M6 11v5c1.8 1.7 3.8 2.5 6 2.5s4.2-.8 6-2.5v-5" style={soft} /><path d="M12 4l10.5 5L12 14 1.5 9z" style={soft} /><path d="M20.5 10v6" /></>);
export const WpChalkboardTeacher = glyph(<><rect x="2.5" y="3.5" width="19" height="13.5" rx="2.5" style={soft} /><path d="M6 8h8M6 11.5h5M7 17l-2 4.5M17 17l2 4.5M16.5 12.5v.2" /></>);
export const WpCalculator = glyph(<><rect x="4.5" y="2.5" width="15" height="19" rx="3" style={soft} /><path d="M8 6.5h8M8.5 11.5v.2M12 11.5v.2M15.5 11.5v.2M8.5 15v.2M12 15v.2M15.5 15v.2M8.5 18.5v.2M12 18.5v.2M15.5 18.5v.2" strokeWidth="2.2" /></>);
export const WpCode = glyph(<path d="M8 6.5L2.5 12 8 17.5M16 6.5l5.5 5.5-5.5 5.5M13.5 4.5l-3 15" strokeWidth="2.4" />);
export const WpFlask = glyph(<><path d="M9.5 3v6L4 18.5c-.8 1.4.2 3 1.8 3h12.4c1.6 0 2.6-1.6 1.8-3L14.5 9V3" style={soft} /><path d="M8 3h8M7 15h10" /></>);
export const WpLanguage = glyph(<><path d="M3 3.5h10a1.5 1.5 0 011.5 1.5v7a1.5 1.5 0 01-1.5 1.5H8L4.5 16v-2.5H3A1.5 1.5 0 011.5 12V5A1.5 1.5 0 013 3.5z" style={soft} /><path d="M5 11l3-6 3 6M6 9.3h4" strokeWidth="1.6" /><path d="M17 9h4a1.5 1.5 0 011.5 1.5V17a1.5 1.5 0 01-1.5 1.5h-1V21l-3.5-2.5h-4A1.5 1.5 0 0111 17v-1" /></>);
export const WpLightbulb = glyph(<><path d="M12 2.5a6.8 6.8 0 00-4 12.3c.7.6 1 1.4 1 2.2h6c0-.8.3-1.6 1-2.2a6.8 6.8 0 00-4-12.3z" style={soft} /><path d="M9.5 20h5M10.5 22h3" /></>);
export const WpPuzzlePiece = glyph(<path d="M9 5.5a2.5 2.5 0 015 0h4.5V10a2.5 2.5 0 010 5v5.5H14a2.5 2.5 0 00-5 0H4.5V15a2.5 2.5 0 000-5V5.5z" style={soft} />);
export const WpShapes = glyph(<><path d="M12 2.5l5 8H7z" style={soft} /><circle cx="6.8" cy="17" r="4.3" style={soft} /><rect x="13.5" y="13" width="8" height="8" rx="1.5" style={soft} /></>);
export const WpThLarge = glyph(<><rect x="3" y="3" width="8" height="8" rx="2" style={soft} /><rect x="13" y="3" width="8" height="8" rx="2" style={soft} /><rect x="3" y="13" width="8" height="8" rx="2" style={soft} /><rect x="13" y="13" width="8" height="8" rx="2" style={soft} /></>);
export const WpLayerGroup = glyph(<><path d="M12 3l9.5 4.5L12 12 2.5 7.5z" style={soft} /><path d="M2.5 12L12 16.5l9.5-4.5M2.5 16.5L12 21l9.5-4.5" /></>);
export const WpTasks = glyph(<path d="M3 6l2 2 3.5-3.5M12 6.5h9M3 13l2 2 3.5-3.5M12 13.5h9M5 19.8v.2M12 20h9" strokeWidth="2.2" />);
export const WpDice = glyph(<><rect x="3.5" y="3.5" width="17" height="17" rx="4.5" style={soft} /><path d="M8 8v.2M16 8v.2M12 12v.2M8 16v.2M16 16v.2" strokeWidth="3" /></>);
export const WpGamepad = glyph(<><path d="M7.5 6h9c3.5 0 6 5 6 9.5 0 3.5-3.5 4-5 1.5L16 15H8l-1.5 2c-1.5 2.5-5 2-5-1.5C1.5 11 4 6 7.5 6z" style={soft} /><path d="M7.5 9v4M5.5 11h4M15.5 9.8v.2M18 12.3v.2" /></>);
export const WpChessPawn = glyph(<><circle cx="12" cy="6.5" r="3.5" style={soft} /><path d="M8.5 11h7M10 11c0 3.5-.8 5.5-2.5 7h9c-1.7-1.5-2.5-3.5-2.5-7" style={soft} /><rect x="5.5" y="18" width="13" height="3.5" rx="1.2" style={soft} /></>);
export const WpMagic = glyph(<><path d="M3.5 18.5l11-11 2 2-11 11a1.4 1.4 0 01-2-2z" style={soft} /><path d="M12.5 9.5l2 2M18.5 3.5v.2M20.5 10v.2M11 3.5v.2M18.5 14v.2" strokeWidth="2.6" /></>);
export const WpPaintBrush = glyph(<><path d="M20.5 3.5c-5 2-9 5.5-11 9l2 2c3.5-2 7-6 9-11z" style={soft} /><path d="M8.5 14.5c-3 0-3 3-3.5 4.5-.4 1-1.5 1.5-2 1.5 2 1.5 7.5 1.5 7.5-3 0-1.5-.800-3-2-3z" style={soft} /></>);
export const WpPalette = glyph(<><path d="M12 2.5a9.5 9.5 0 100 19c1.5 0 2.3-1 2-2.5-.5-2 .5-3 2.5-3h2a3 3 0 003-3c0-6-4.3-10.5-9.5-10.5z" style={soft} /><path d="M7 11v.2M10 7v.2M15 7v.2M7.5 16v.2" strokeWidth="3" /></>);
export const WpHatCowboy = glyph(<><path d="M7 15c0-6 1.5-9.5 3-9.5.8 0 1.2.8 2 .8s1.2-.8 2-.8c1.5 0 3 3.5 3 9.5z" style={soft} /><path d="M2 13c1 3 4.5 5 10 5s9-2 10-5" /></>);
export const WpGlasses = glyph(<><circle cx="6.5" cy="14" r="4" style={soft} /><circle cx="17.5" cy="14" r="4" style={soft} /><path d="M10.5 13c1-1 2-1 3 0M2.5 14L4 7h2M21.5 14L20 7h-2" /></>);
export const WpRobot = glyph(<><rect x="4" y="8" width="16" height="12" rx="4" style={soft} /><path d="M12 8V5M2 12.5v3M22 12.5v3M9 13v.2M15 13v.2M9.5 16.5c1.5 1 3.5 1 5 0" /><circle cx="12" cy="4" r="1.2" /></>);

// Nature and animals
export const WpSun = glyph(<><circle cx="12" cy="12" r="4.5" style={soft} /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" /></>);
export const WpMoon = glyph(<path d="M20.5 14.5A9 9 0 019.5 3.5a9 9 0 1011 11z" style={soft} />);
export const WpLeaf = glyph(<><path d="M5 19C3 10 9 4 20.5 3.5 21 15 14 21 5 19z" style={soft} /><path d="M3 21.5C7 15 11 11.5 15.5 8.5" /></>);
export const WpFeatherAlt = glyph(<><path d="M20 4c-3-3-8.5-1-11 2-2.5 3-3 7-3 12l5-1c5-1 9-4 9-13z" style={soft} /><path d="M3 21.5L14 10M9 15h6" /></>);
export const WpTree = glyph(<><path d="M12 2.5L6.5 10H9l-4.5 6.5h15L15 10h2.5z" style={soft} /><path d="M12 16.5v5" strokeWidth="2.6" /></>);
export const WpPaw = glyph(<><path d="M12 12c2.8 0 6 3.8 5.5 6.5-.5 2.7-3.3 1.7-5.5 1.7s-5 1-5.5-1.7S9.2 12 12 12z" style={soft} /><circle cx="4.5" cy="11" r="2" style={soft} /><circle cx="8.5" cy="6" r="2" style={soft} /><circle cx="15.5" cy="6" r="2" style={soft} /><circle cx="19.5" cy="11" r="2" style={soft} /></>);
export const WpCar = glyph(<><path d="M3 17v-4.5L5.5 7c.3-.6 1-1 1.7-1h9.6c.7 0 1.4.4 1.7 1l2.5 5.5V17a1 1 0 01-1 1H4a1 1 0 01-1-1z" style={soft} /><path d="M3 12h18M7 15v.2M17 15v.2M5.5 18v2.5M18.5 18v2.5" /></>);
export const WpCat = glyph(<><path d="M4 3.5l4.5 4c2.2-.7 4.8-.7 7 0l4.5-4V13c0 4.5-3.5 8-8 8s-8-3.5-8-8z" style={soft} /><path d="M9 12v.2M15 12v.2M10.5 16c.5.7 1 .7 1.5 0 .5.7 1 .7 1.5 0M2 14h3.5M22 14h-3.5" /></>);
export const WpFish = glyph(<><path d="M8 12c2-4 5-6 8-6 3.5 0 5.5 3 6 6-.5 3-2.5 6-6 6-3 0-6-2-8-6z" style={soft} /><path d="M8 12L2.5 7v10zM17.5 10v.2M13 9c1 2 1 4 0 6" /></>);
export const WpHorse = glyph(<><path d="M6 21.5c0-5 2-6.5 4-8-2 .5-3.5 2.5-6 1.5-1.5-1-1-2.5 0-3.5L9.5 6l1-3.5 2.5 3c5 .5 7.5 4.5 7.5 10v6z" style={soft} /><path d="M11.5 9.5v.2M15.5 7.5c1.5 2 2 4.5 1.5 7.5" /></>);
export const WpDragon = glyph(<><path d="M4 12c0-4 3-7 7.5-7L14 2.5 15 6c3 1 5.5 3.5 5.5 6.5 0 2-1.5 2.5-3 2.5h-4c0 2 1 3.5 3.5 3.5H20c-1.5 2-3.5 3-6.5 3C8 21.5 4 17.5 4 12z" style={soft} /><path d="M12.5 9.5v.2M17.5 11.5v.2M4 10L2 8M4.5 15.5L2 17" /></>);

// Charts
export const WpChartLine = glyph(<><path d="M3 3v16a2 2 0 002 2h16" /><path d="M7 15l4-5 3.5 3L20 6M15.5 6H20v4.5" /></>);
export const WpChartBar = glyph(<><rect x="3.5" y="12" width="4.5" height="8.5" rx="1.2" style={soft} /><rect x="9.8" y="4" width="4.5" height="16.5" rx="1.2" style={soft} /><rect x="16" y="9" width="4.5" height="11.5" rx="1.2" style={soft} /></>);
export const WpChartPie = glyph(<><path d="M11 4a8.5 8.5 0 108.5 8.5H11z" style={soft} /><path d="M14 2.5V10h7.5c-.3-4-3.5-7.2-7.5-7.5z" style={soft} /></>);
export const WpMusic = glyph(<><path d="M9 18V6l11-2.5V16" /><ellipse cx="6" cy="18" rx="3" ry="2.6" style={soft} /><ellipse cx="17" cy="16" rx="3" ry="2.6" style={soft} /></>);
export const WpBall = glyph(<><circle cx="12" cy="12" r="9.5" style={soft} /><path d="M12 7.5l4 3-1.5 4.7h-5L8 10.5zM12 7.5V2.8M16 10.5l4.8-1.6M14.5 15.2l2.8 4.1M9.5 15.2l-2.8 4.1M8 10.5L3.2 8.9" strokeWidth="1.6" /></>);
