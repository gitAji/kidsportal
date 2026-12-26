"use client";
import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getFriendlyAuthError } from "@/app/utils/authErrors";
import AuthShell, { AuthButton, AuthField, AuthNotice } from "@/app/components/auth/AuthShell";
import SecurityCheck from "@/app/components/security/SecurityCheck";
import { useT } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';
import { CapIcon } from '@/app/components/ui/Drawings';

const VERIFY_MESSAGE = msg("Ask your parent to verify their email before you can start learning! Check the inbox for the account they signed up with.");

export default function StudentLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
      <StudentLogin />
    </Suspense>
  );
}

// A child's own way in: username and password, nothing that leads into the
// parent account.
function StudentLogin() {
  const tr = useT();
  const router = useRouter();
  const searchParams = useSearchParams();
  const reason = searchParams.get("reason");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [cleared, setCleared] = useState(false); // past the robot check

  useEffect(() => {
    if (localStorage.getItem("childUser") || sessionStorage.getItem("childUser")) {
      router.replace("/learning-zone");
    }
  }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      // Trim stray spaces: phone keyboards often add one after a suggestion.
      const res = await fetch("/api/child-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password: password.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || msg("Login failed."));

      // A sibling's session left in sessionStorage would otherwise win.
      sessionStorage.removeItem("childUser");
      localStorage.setItem("childUser", JSON.stringify(data.child));
      if (data.sessionToken) localStorage.setItem(`childToken_${data.child.id}`, data.sessionToken);
      router.push("/learning-zone");
    } catch (err) {
      console.error("Student login error:", err);
      setError(getFriendlyAuthError(err));
      setLoading(false);
    }
  };

  return (
    <AuthShell
      accent="teal"
      icon={<CapIcon />}
      title={tr("Student login")}
      subtitle={tr("Type your username and password to start.")}
      footer={<p>{tr("Forgot your password? Ask your parent. They can see it on their dashboard.")}</p>}
    >
      {error
        ? <AuthNotice>{tr(error)}</AuthNotice>
        : reason === "email_not_verified" && <AuthNotice tone="warning">{tr(VERIFY_MESSAGE)}</AuthNotice>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthField
          accent="teal" label={tr("Username")} id="username" autoComplete="username" required
          autoCapitalize="none" autoCorrect="off" spellCheck={false}
          placeholder={tr("e.g. leo123")} value={username} onChange={(e) => setUsername(e.target.value)}
        />
        <AuthField
          accent="teal" label={tr("Password")} id="password" type="password" autoComplete="current-password" required
          placeholder={tr("Your secret password")} value={password} onChange={(e) => setPassword(e.target.value)}
        />
        <SecurityCheck onCleared={setCleared} />
        <AuthButton accent="teal" busy={loading} disabled={!cleared}>{tr("Start learning")}</AuthButton>
      </form>
    </AuthShell>
  );
}
