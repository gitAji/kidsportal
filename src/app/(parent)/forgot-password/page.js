"use client";
import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/firebase/config"; // Adjust the import path as necessary
import Link from "next/link";
import { getFriendlyAuthError } from "@/app/utils/authErrors";

export default function ForgotPasswordPage() {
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
    <div className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4 py-16">
      <div className="w-full max-w-md rounded-3xl border border-slate-100 bg-white p-6 shadow-xl sm:p-8">
        <h1 className="mb-2 text-center text-3xl font-black text-slate-900">Forgot password?</h1>
        <p className="mb-6 text-center text-slate-500">Enter your email and we&apos;ll send you a reset link.</p>
        {message && (
          <p role="status" className="mb-4 rounded-xl bg-emerald-50 p-3 text-center font-semibold text-emerald-700">{message}</p>
        )}
        {error && (
          <p role="alert" className="mb-4 rounded-xl bg-rose-50 p-3 text-center font-semibold text-rose-700">{error}</p>
        )}
        <form onSubmit={handlePasswordReset} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-bold text-slate-700" htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              autoComplete="email"
              className="w-full rounded-xl border-2 border-slate-200 px-4 py-3 text-slate-800 focus:border-blue-500"
              placeholder="parent@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="w-full rounded-xl bg-blue-600 px-4 py-3 font-bold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {sending ? "Sending..." : "Send reset link"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600">
          Remember your password?{" "}
          <Link href="/login" className="font-bold text-blue-600 hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
}
