"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signInWithGoogle } from "@/firebase/auth";
import { auth, db } from "@/firebase/config";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { SUPER_ADMIN_EMAILS } from "@/lib/superAdmin";
import { getFriendlyAuthError } from "@/app/utils/authErrors";
import AuthShell, { AuthNotice, GoogleButton } from "@/app/components/auth/AuthShell";
import { AdminIcon } from '@/app/components/ui/Drawings';

export default function SuperAdminLoginPage() {
    const router = useRouter();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [verifying, setVerifying] = useState(true);

    useEffect(() => {
        const unsub = onAuthStateChanged(auth, async (user) => {
            if (user) {
                const email = user.email?.toLowerCase();
                // Check whitelist
                if (user.emailVerified && SUPER_ADMIN_EMAILS.includes(email)) {
                    router.replace("/super-admin");
                    setVerifying(false);
                    return;
                }
                // Check admins collection
                try {
                    const adminSnap = await getDoc(doc(db, "admins", user.uid));
                    if (adminSnap.exists() && adminSnap.data().status === "active" && adminSnap.data().roles?.length > 0) {
                        router.replace("/super-admin");
                        setVerifying(false);
                        return;
                    }
                } catch { }
                if (SUPER_ADMIN_EMAILS.includes(email)) {
                    setError("Your email address isn't confirmed yet. Use Continue with Google below.");
                }
            }
            setVerifying(false);
        });
        return () => unsub();
    }, [router]);

    const handleGoogleSignIn = async () => {
        setError("");
        setLoading(true);
        try {
            await signInWithGoogle(null, true);
            const user = auth.currentUser;

            if (!user) {
                setError("Authentication failed. Please try again.");
                setLoading(false);
                return;
            }

            // Check if they are a teacher — block from admin panel
            try {
                const teacherDoc = await getDoc(doc(db, "teachers", user.email.toLowerCase()));
                if (teacherDoc.exists()) {
                    await auth.signOut();
                    setError("TEACHER_PROHIBITED");
                    setLoading(false);
                    return;
                }
            } catch { }

            // Check admin access: whitelist OR admins collection
            if (SUPER_ADMIN_EMAILS.includes(user.email?.toLowerCase())) {
                router.push("/super-admin");
                return;
            }

            try {
                const adminSnap = await getDoc(doc(db, "admins", user.uid));
                if (adminSnap.exists() && adminSnap.data().status === "active" && adminSnap.data().roles?.length > 0) {
                    router.push("/super-admin");
                    return;
                }
            } catch { }

            await auth.signOut();
            setError("ACCESS_DENIED");
        } catch (err) {
            console.error("Super Admin auth error:", err);
            setError(getFriendlyAuthError(err));
        } finally {
            setLoading(false);
        }
    };

    if (verifying) return <div className="min-h-screen bg-slate-50" />;

    return (
        <AuthShell accent="slate" icon={<AdminIcon />} title="Admin log in" subtitle="For approved admin accounts only.">
            {error === "ACCESS_DENIED" && <AuthNotice title="Access denied">This Google account is not approved for the admin area.</AuthNotice>}
            {error === "TEACHER_PROHIBITED" && (
                <AuthNotice tone="warning" title="This is a teacher account">
                    <Link href="/teacher-admin/login" className="underline">Go to the teacher login</Link>
                </AuthNotice>
            )}
            {error && error !== "ACCESS_DENIED" && error !== "TEACHER_PROHIBITED" && <AuthNotice>{error}</AuthNotice>}
            <GoogleButton onClick={handleGoogleSignIn} disabled={loading}>
                {loading ? "Signing in..." : "Continue with Google"}
            </GoogleButton>
        </AuthShell>
    );
}
