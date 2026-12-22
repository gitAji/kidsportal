"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/firebase/config";
import Link from "next/link";
import { getFriendlyAuthError } from "@/app/utils/authErrors";
import { FaKey } from "react-icons/fa";
import AuthShell, { AuthButton, AuthField, AuthNotice, accentLink } from "@/app/components/auth/AuthShell";

export default function ForgotPasswordPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
      <ForgotPassword />
    </Suspense>
  );
}

function ForgotPassword() {
  // Parents and teachers share this page; "back" returns to where they came from.
  const teacher = useSearchParams().get("from") === "teacher";
  const accent = teacher ? "indigo" : "blue";
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const handlePasswordReset = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setSending(true);

    try {
      await sendPasswordResetEmail(auth, email);
      setMessage("Password reset email sent! Check your inbox.");
    } catch (err) {
      console.error("Error sending password reset email:", err);
      // Firebase's own enumeration protection means this normally never
      // fires for a bad email, but keep the fallback generic regardless.
      setError(getFriendlyAuthError(err));
    } finally {
      setSending(false);
    }
  };

  return (
    <AuthShell
      accent={accent}
      icon={<FaKey />}
      title="Forgot password?"
      subtitle="We'll email you a link to set a new one."
      footer={<p>Remember it? <Link href={teacher ? "/teacher-admin/login" : "/login"} className={accentLink(accent)}>Back to log in</Link></p>}
    >
      {message && <AuthNotice tone="success">{message}</AuthNotice>}
      {error && <AuthNotice>{error}</AuthNotice>}
      <form onSubmit={handlePasswordReset} className="space-y-4">
        <AuthField accent={accent} label="Email" id="email" type="email" autoComplete="email" required placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <AuthButton accent={accent} busy={sending}>Send reset link</AuthButton>
      </form>
    </AuthShell>
  );
}
