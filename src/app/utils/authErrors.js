
import { msg } from '@/app/i18n/msg';// Maps Firebase Auth error codes to short, parent-friendly messages.
// Firebase's raw err.message (e.g. msg("Firebase: Error (auth/network-request-failed)."))
// is internal/debug-oriented and confusing to show directly to users.
const FRIENDLY_AUTH_ERRORS = {
  "auth/email-already-in-use": msg("An account already exists with this email. Try logging in instead."),
  "auth/invalid-email": msg("That email address doesn't look right. Please check and try again."),
  "auth/weak-password": msg("Please choose a stronger password (at least 6 characters)."),
  // Deliberately identical to auth/invalid-credential below: telling a
  // caller "wrong password" vs. "no such account" lets them enumerate
  // which emails have accounts here, so both map to the same generic text.
  "auth/wrong-password": msg("Incorrect email or password. Please try again."),
  "auth/user-not-found": msg("Incorrect email or password. Please try again."),
  "auth/invalid-credential": msg("Incorrect email or password. Please try again."),
  "auth/too-many-requests": msg("Too many attempts. Please wait a moment and try again."),
  "auth/network-request-failed": msg("We couldn't reach the server. Please check your connection and try again."),
  "auth/popup-closed-by-user": msg("Sign-in was cancelled before it finished."),
  "auth/user-disabled": msg("This account has been disabled. Please contact support."),
};

export function getFriendlyAuthError(err) {
  if (err?.message === "TEACHER_PROHIBITED") return err.message; // handled separately by callers
  if (err?.code && FRIENDLY_AUTH_ERRORS[err.code]) return FRIENDLY_AUTH_ERRORS[err.code];
  // A Firebase Auth code we haven't mapped: still better than the raw
  // msg("Firebase: Error (auth/xyz).") text, but don't guess at wording.
  if (err?.code?.startsWith("auth/")) return msg("Something went wrong. Please try again.");
  // Not a Firebase Auth error (e.g. the student-login API's own thrown
  // Error with a purpose-written message) — keep it as-is.
  return err?.message || msg("Something went wrong. Please try again.");
}
