"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FaRocket } from "react-icons/fa";
import { signUpWithEmail, signInWithGoogle } from "@/firebase/auth";
import { auth } from "@/firebase/config";
import { getFriendlyAuthError } from "@/app/utils/authErrors";
import AuthShell, { AuthButton, AuthDivider, AuthField, AuthNotice, GoogleButton, accentLink } from "@/app/components/auth/AuthShell";

// Sign-up asks for as little as possible. The name is here because an admin
// sees it when approving the account.
export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Someone already signed in doesn't need a second account.
  useEffect(() => {
    let cancelled = false;
    auth.authStateReady().then(() => {
      if (!cancelled && auth.currentUser) router.replace("/dashboard");
    });
    return () => { cancelled = true; };
  }, [router]);

  // New accounts confirm their email and wait for approval on /account-status,
  // which passes approved ones straight on to the set-up screen.
  const run = async (signUp) => {
    setError("");
    setLoading(true);
    try {
      await signUp();
      router.push("/account-status?next=/onboarding");
    } catch (err) {
      setError(err.message === "TEACHER_PROHIBITED" ? err.message : getFriendlyAuthError(err));
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    run(() => signUpWithEmail(email.trim(), password, name.trim()));
  };

  return (
    <AuthShell
      accent="blue"
      icon={<FaRocket />}
      title="Create your free account"
      subtitle="Takes a minute. We check each new account before it opens."
      footer={<p>Already have an account? <Link href="/login" className={accentLink("blue")}>Parent log in</Link></p>}
    >
      {error === "TEACHER_PROHIBITED" ? (
        <AuthNotice tone="warning" title="This is a teacher account">
          <Link href="/teacher-admin/login" className="underline">Go to the teacher login</Link>
        </AuthNotice>
      ) : error && <AuthNotice>{error}</AuthNotice>}

      <GoogleButton onClick={() => run(signInWithGoogle)} disabled={loading} />
      <AuthDivider>or use email</AuthDivider>
      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthField
          label="Your name" id="name" autoComplete="name" required
          value={name} onChange={(e) => setName(e.target.value)}
        />
        <AuthField
          label="Email" id="email" type="email" autoComplete="email" required
          placeholder="parent@example.com" value={email} onChange={(e) => setEmail(e.target.value)}
        />
        <AuthField
          label="Password" id="password" type="password" autoComplete="new-password" required minLength={6}
          hint="At least 6 characters." value={password} onChange={(e) => setPassword(e.target.value)}
        />
        <AuthButton busy={loading}>Create account</AuthButton>
      </form>
      <p className="mt-4 text-center text-xs text-slate-500">
        By creating an account you agree to the <Link href="/terms" className="underline">Terms</Link> and{" "}
        <Link href="/privacy" className="underline">Privacy Policy</Link>.
      </p>
    </AuthShell>
  );
}
