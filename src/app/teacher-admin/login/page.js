"use client";
import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { FaChalkboardTeacher } from "react-icons/fa";
import { signInWithGoogle, announceRegistration } from "@/firebase/auth";
import { auth, db } from "@/firebase/config";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { getFriendlyAuthError } from "@/app/utils/authErrors";
import AuthShell, { AuthButton, AuthDivider, AuthField, AuthNotice, GoogleButton, accentLink } from "@/app/components/auth/AuthShell";

// Messages that describe where an application stands, rather than a mistake.
const STATUS = {
    PENDING_REVIEW: { tone: "warning", title: "Waiting for approval", message: "Your teacher application is being reviewed. You can log in once it is approved." },
    ACCESS_SUSPENDED: { tone: "error", title: "Access suspended", message: "Your teacher access has been suspended. Contact support if you think this is a mistake." },
    APPLICATION_RECEIVED: { tone: "success", title: "Application sent", message: "We will review it and approve your account." },
    NO_ACCOUNT: { tone: "warning", title: "No teacher account yet", message: "There is no teacher account for this email. Choose Apply to sign up." },
};

export default function TeacherLoginWrapper() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
            <TeacherLoginPage />
        </Suspense>
    );
}

function TeacherLoginPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [activeTab, setActiveTab] = useState("login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const errorParam = searchParams.get("error");
        if (errorParam === "unauthorized") setError("Access Denied: You are not authorized.");
        if (errorParam === "pending") setError("PENDING_REVIEW");
        if (errorParam === "suspended") setError("ACCESS_SUSPENDED");

        const tab = searchParams.get("tab");
        if (tab === "register") setActiveTab("register");
    }, [searchParams]);

    const handleGoogleSignIn = async () => {
        setError("");
        setLoading(true);
        try {
            const result = await signInWithGoogle(null, true);
            const user = result.user;

            await checkAndRedirectTeacher(user);
        } catch (err) {
            console.error("Teacher auth error:", err);
            if (err.message === "TEACHER_PROHIBITED") {
                setError("This account is already registered as a Parent. Please use a different email for your Teacher account.");
            } else {
                setError(getFriendlyAuthError(err));
            }
        } finally {
            setLoading(false);
        }
    };

    const handleEmailAuth = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const { signInWithEmail, signUpWithEmail } = await import("@/firebase/auth");
            let user;

            if (activeTab === "register") {
                // For teachers, we use a slightly modified flow or just custom doc creation
                // We'll create the auth account first
                const { createUserWithEmailAndPassword, sendEmailVerification } = await import("firebase/auth");
                const result = await createUserWithEmailAndPassword(auth, email, password);
                user = result.user;

                // Create teacher document
                await setDoc(doc(db, "teachers", email.toLowerCase()), {
                    name: name || email.split('@')[0],
                    email: email.toLowerCase(),
                    role: 'teacher',
                    createdAt: serverTimestamp(),
                    status: 'pending'
                });

                try {
                    await sendEmailVerification(user);
                } catch (verificationError) {
                    console.error("Failed to send verification email", verificationError);
                }
                announceRegistration(user);

                setError("APPLICATION_RECEIVED");
            } else {
                const result = await signInWithEmail(email, password, true);
                user = result.user;
                await checkAndRedirectTeacher(user);
            }
        } catch (err) {
            console.error("Email Auth Error:", err);
            if (err.code === 'auth/email-already-in-use') {
                setError("This email is already registered. Try signing in.");
            } else {
                setError(getFriendlyAuthError(err));
            }
        } finally {
            setLoading(false);
        }
    };

    const checkAndRedirectTeacher = async (user) => {
        const teacherDoc = await getDoc(doc(db, "teachers", user.email.toLowerCase()));

        if (teacherDoc.exists()) {
            const data = teacherDoc.data();
            if (data.status === 'active') {
                router.push("/teacher-admin");
            } else if (data.status === 'pending') {
                setError("PENDING_REVIEW");
            } else {
                setError("ACCESS_SUSPENDED");
            }
        } else {
            if (activeTab === "register") {
                await setDoc(doc(db, "teachers", user.email.toLowerCase()), {
                    name: user.displayName || name || "New Educator",
                    email: user.email.toLowerCase(),
                    photoURL: user.photoURL || null,
                    role: 'teacher',
                    createdAt: serverTimestamp(),
                    status: 'pending'
                });
                announceRegistration(user);
                setError("APPLICATION_RECEIVED");
            } else {
                setError("NO_ACCOUNT");
            }
        }
    };

    const status = STATUS[error];
    const registering = activeTab === "register";
    const tabClass = (on) => `flex-1 rounded-lg py-2.5 text-sm font-bold transition-colors ${on ? "bg-white text-indigo-700 shadow-sm" : "text-slate-500 hover:text-slate-700"}`;

    return (
        <AuthShell
            accent="indigo"
            icon={<FaChalkboardTeacher />}
            title="Teacher log in"
            subtitle={registering ? "Apply to teach on WonderPupil." : "Open your teacher dashboard."}
            footer={<p>Need help? <Link href="/contact" className={accentLink("indigo")}>Contact support</Link></p>}
        >
            <div className="mb-5 flex gap-1 rounded-xl bg-slate-100 p-1">
                <button type="button" aria-pressed={!registering} className={tabClass(!registering)} onClick={() => { setActiveTab("login"); setError(""); }}>Log in</button>
                <button type="button" aria-pressed={registering} className={tabClass(registering)} onClick={() => { setActiveTab("register"); setError(""); }}>Apply</button>
            </div>

            {status
                ? <AuthNotice tone={status.tone} title={status.title}>{status.message}</AuthNotice>
                : error && <AuthNotice>{error}</AuthNotice>}

            <GoogleButton onClick={handleGoogleSignIn} disabled={loading} />
            <AuthDivider>or use email</AuthDivider>
            <form onSubmit={handleEmailAuth} className="space-y-4">
                {registering && (
                    <AuthField accent="indigo" label="Your name" id="name" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} />
                )}
                <AuthField accent="indigo" label="Email" id="email" type="email" autoComplete="email" required placeholder="teacher@school.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                <AuthField
                    accent="indigo" label="Password" id="password" type="password" required
                    autoComplete={registering ? "new-password" : "current-password"}
                    value={password} onChange={(e) => setPassword(e.target.value)}
                    right={!registering && <Link href="/forgot-password?from=teacher" className={`text-sm ${accentLink("indigo")}`}>Forgot password?</Link>}
                />
                <AuthButton accent="indigo" busy={loading}>{registering ? "Send application" : "Log in"}</AuthButton>
            </form>
        </AuthShell>
    );
}
