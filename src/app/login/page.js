"use client";
import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { doc, getDoc } from "firebase/firestore";
import { signInWithEmail, signInWithGoogle } from "@/firebase/auth";
import { auth, db } from "@/firebase/config";
import { getFriendlyAuthError } from "@/app/utils/authErrors";
import { safeRedirect } from "@/app/utils/safeRedirect";
import { planSteps } from "@/app/utils/planSignUp";
import AuthShell, { AuthButton, AuthDivider, AuthField, AuthNotice, GoogleButton, accentLink } from "@/app/components/auth/AuthShell";
import SecurityCheck from "@/app/components/security/SecurityCheck";
import { useT } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';
import { FamilyIcon } from '@/app/components/ui/Drawings';

const PAGE_ERRORS = {
  unauthorized_parent: msg("That account is not set up as a parent account. Log in with your parent email."),
  system: msg("We couldn't check your account. Please try again in a few minutes, and contact support if it keeps happening."),
};

export default function ParentLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
      <ParentLogin />
    </Suspense>
  );
}

function ParentLogin() {
  const tr = useT();
  const router = useRouter();
  const searchParams = useSearchParams();
  // Old links used one page with ?role=student. Students have their own now.
  const studentLink = searchParams.get("role") === "student";
  const pageError = PAGE_ERRORS[searchParams.get("error")] || "";
  const redirect = safeRedirect(searchParams.get("redirect"), "/dashboard");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [cleared, setCleared] = useState(false); // past the robot check
  const [checking, setChecking] = useState(true);

  // Already signed in? Skip the form. Checked once, so it can't race the
  // sign-in below and send a brand-new account to the wrong page.
  useEffect(() => {
    let cancelled = false;
    if (studentLink) {
      const reason = searchParams.get("reason");
      router.replace(reason ? `/child-login?reason=${encodeURIComponent(reason)}` : "/child-login");
      return;
    }
    auth.authStateReady().then(async () => {
      const user = auth.currentUser;
      if (!user || pageError) return !cancelled && setChecking(false);
      try {
        const teacher = await getDoc(doc(db, "teachers", user.email?.toLowerCase()));
        if (!cancelled) router.replace(teacher.exists() ? "/teacher-admin" : redirect);
      } catch (err) {
        console.error("Auth check failed:", err);
        if (!cancelled) setChecking(false);
      }
    });
    return () => { cancelled = true; };
  }, [studentLink, pageError, redirect, router, searchParams]);

  const run = async (signIn) => {
    setError("");
    setLoading(true);
    try {
      const result = await signIn();
      const { creationTime, lastSignInTime } = result.user.metadata;
      // First time through Google: go straight to setting up a child.
      // Someone buying a plan goes back to it, even with a brand-new account.
      const next = planSteps(redirect) ? redirect : "/onboarding";
      router.push(creationTime === lastSignInTime ? "/account-status?next=" + encodeURIComponent(next) : redirect);
    } catch (err) {
      setError(err.message === "TEACHER_PROHIBITED" ? err.message : getFriendlyAuthError(err));
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    run(() => signInWithEmail(email.trim(), password));
  };

  if (checking || studentLink) return <div className="min-h-screen bg-slate-50" />;

  return (
    <AuthShell
      accent="blue"
      icon={<FamilyIcon />}
      title={tr("Parent log in")}
      subtitle={tr("See your family dashboard.")}
      footer={
        <>
          <p>{tr("New to WonderPupil?")}{' '}<Link href={planSteps(redirect) ? `/register?next=${encodeURIComponent(redirect)}` : "/register"} className={accentLink("blue")}>{tr("Create a free account")}</Link></p>
          <p>{tr("Is your child logging in?")}{' '}<Link href="/child-login" className={accentLink("teal")}>{tr("Student login")}</Link></p>
        </>
      }
    >
      {error === "TEACHER_PROHIBITED" ? (
        <AuthNotice tone="warning" title={tr("This is a teacher account")}>
          <Link href="/teacher-admin/login" className="underline">{tr("Go to the teacher login")}</Link>
        </AuthNotice>
      ) : (error || pageError) && <AuthNotice>{tr(error || pageError)}</AuthNotice>}

      <GoogleButton onClick={() => run(signInWithGoogle)} disabled={loading || !cleared} />
      <AuthDivider>{tr("or use email")}</AuthDivider>
      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthField
          label={tr("Email")} id="email" type="email" autoComplete="email" required
          placeholder="parent@example.com" value={email} onChange={(e) => setEmail(e.target.value)}
        />
        <AuthField
          label={tr("Password")} id="password" type="password" autoComplete="current-password" required
          value={password} onChange={(e) => setPassword(e.target.value)}
          right={<Link href="/forgot-password" className={`text-sm ${accentLink("blue")}`}>{tr("Forgot password?")}</Link>}
        />
        <SecurityCheck onCleared={setCleared} />
        <AuthButton busy={loading} disabled={!cleared}>{tr("Log in")}</AuthButton>
      </form>
    </AuthShell>
  );
}
