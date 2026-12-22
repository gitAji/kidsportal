"use client";
import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FaUserGraduate } from "react-icons/fa";
import { getFriendlyAuthError } from "@/app/utils/authErrors";
import AuthShell, { AuthButton, AuthField, AuthNotice } from "@/app/components/auth/AuthShell";

const VERIFY_MESSAGE = "Ask your parent to verify their email before you can start learning! Check the inbox for the account they signed up with.";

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
  const router = useRouter();
  const searchParams = useSearchParams();
  const reason = searchParams.get("reason");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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
        body: JSON.stringify({ username: username.trim().toLowerCase(), password: password.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed.");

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
      icon={<FaUserGraduate />}
      title="Student login"
      subtitle="Type your username and password to start."
      footer={<p>Forgot your password? Ask your parent. They can see it on their dashboard.</p>}
    >
      {error
        ? <AuthNotice>{error}</AuthNotice>
        : reason === "email_not_verified" && <AuthNotice tone="warning">{VERIFY_MESSAGE}</AuthNotice>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthField
          accent="teal" label="Username" id="username" autoComplete="username" required
          autoCapitalize="none" autoCorrect="off" spellCheck={false}
          placeholder="e.g. leo123" value={username} onChange={(e) => setUsername(e.target.value)}
        />
        <AuthField
          accent="teal" label="Password" id="password" type="password" autoComplete="current-password" required
          placeholder="Your secret password" value={password} onChange={(e) => setPassword(e.target.value)}
        />
        <AuthButton accent="teal" busy={loading}>Start learning</AuthButton>
      </form>
    </AuthShell>
  );
}
