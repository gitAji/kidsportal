"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signUpWithEmail, signInWithGoogle } from "@/firebase/auth";
import { auth } from "@/firebase/config";
import { getFriendlyAuthError } from "@/app/utils/authErrors";
import { safeRedirect } from "@/app/utils/safeRedirect";
import { planSteps } from "@/app/utils/planSignUp";
import SignUpSteps from "@/app/components/auth/SignUpSteps";
import AuthShell, { AuthButton, AuthDivider, AuthField, AuthNotice, GoogleButton, accentLink } from "@/app/components/auth/AuthShell";
import { useT } from '@/app/i18n';
import { RocketIcon } from '@/app/components/ui/Drawings';

// Sign-up asks for as little as possible; the child is added on the next screen.
export default function RegisterPage() {
  const tr = useT();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  // Set when someone came here to buy a plan; they go back to it afterwards.
  const [next, setNext] = useState("");
  const steps = planSteps(next);

  // Someone already signed in doesn't need a second account.
  useEffect(() => {
    let cancelled = false;
    const wanted = safeRedirect(new URLSearchParams(window.location.search).get("next"), "");
    setNext(wanted);
    auth.authStateReady().then(() => {
      if (!cancelled && auth.currentUser) router.replace(wanted || "/dashboard");
    });
    return () => { cancelled = true; };
  }, [router]);

  // Email sign-ups confirm their address on /account-status. Google accounts
  // pass straight through to the set-up screen.
  const run = async (signUp) => {
    setError("");
    setLoading(true);
    try {
      await signUp();
      router.push("/account-status?next=" + encodeURIComponent(steps ? next : "/onboarding"));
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
      icon={<RocketIcon />}
      title={tr("Create your free account")}
      subtitle={steps ? tr("First your account, then your plan.") : tr("Set up your child in about a minute.")}
      footer={<p>{tr("Already have an account?")}{' '}<Link href={steps ? `/login?redirect=${encodeURIComponent(next)}` : "/login"} className={accentLink("blue")}>{tr("Parent log in")}</Link></p>}
    >
      {error === "TEACHER_PROHIBITED" ? (
        <AuthNotice tone="warning" title={tr("This is a teacher account")}>
          <Link href="/teacher-admin/login" className="underline">{tr("Go to the teacher login")}</Link>
        </AuthNotice>
      ) : error && <AuthNotice>{tr(error)}</AuthNotice>}

      {steps && <SignUpSteps labels={steps} current={0} />}

      <GoogleButton onClick={() => run(signInWithGoogle)} disabled={loading} />
      <AuthDivider>{tr("or use email")}</AuthDivider>
      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthField
          label={tr("Your name")} id="name" autoComplete="name" required
          value={name} onChange={(e) => setName(e.target.value)}
        />
        <AuthField
          label={tr("Email")} id="email" type="email" autoComplete="email" required
          placeholder="parent@example.com" value={email} onChange={(e) => setEmail(e.target.value)}
        />
        <AuthField
          label={tr("Password")} id="password" type="password" autoComplete="new-password" required minLength={6}
          hint={tr("At least 6 characters.")} value={password} onChange={(e) => setPassword(e.target.value)}
        />
        <AuthButton busy={loading}>{tr("Create account")}</AuthButton>
      </form>
      <p className="mt-4 text-center text-xs text-slate-500">
        {tr("By creating an account you agree to the")}{' '}<Link href="/terms" className="underline">{tr("Terms")}</Link>{' '}{tr("and")}{" "}
        <Link href="/privacy" className="underline">{tr("Privacy Policy")}</Link>.
      </p>
    </AuthShell>
  );
}
