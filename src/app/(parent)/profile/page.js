"use client";
import { useEffect, useState } from "react";
import {
  onAuthStateChanged,
  updateProfile,
  updateEmail,
  updatePassword,
  sendEmailVerification,
  signOut,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "@/firebase/config";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCheckCircle, FaSpinner, FaSave, FaExclamationTriangle, FaTrashAlt, FaTimes,
} from "react-icons/fa";
import { DashboardSkeleton } from "@/app/components/ui/SkeletonLoader";
import AccountSecurity from "@/app/components/ui/AccountSecurity";
import ParentPin from "@/app/components/ui/ParentPin";
import { DEFAULT_LEARNING_SUBJECTS } from "@/app/utils/learningData";
import { CodingIcon, ComputerScienceIcon, EnglishIcon, LifeSkillsIcon, MathIcon, ScienceIcon, TamilIcon } from '@/app/components/ui/SubjectIcon';
import { useT } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';

// ── Shared input style ─────────────────────────────────────────────
const inputCls = "w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 block px-4 py-3 transition-all outline-none placeholder:text-slate-400";
const labelCls = "block text-xs font-black text-slate-500 uppercase tracking-wider mb-1.5";

// ── Field wrapper ──────────────────────────────────────────────────
function Field({ label, children }) {
  return (
    <div>
      <label className={labelCls}>{label}</label>
      {children}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
export default function SettingsPage() {
  const tr = useT();
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Profile fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [learningLanguage, setLearningLanguage] = useState("English");
  const [learningSubjects, setLearningSubjects] = useState(DEFAULT_LEARNING_SUBJECTS);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isGoogleSignIn, setIsGoogleSignIn] = useState(false);

  // Platform config from Super Admin
  const [platformLanguages, setPlatformLanguages] = useState(null);
  const [platformSubjects, setPlatformSubjects] = useState(null);

  // Profile save state
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState({ type: "", text: "" });

  // Account deletion
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // ── Auth + data fetch ──────────────────────────────────────────
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (!u) { router.push("/login"); return; }
      setUser(u);
      setDisplayName(u.displayName || "");
      setEmail(u.email || "");
      setIsGoogleSignIn(u.providerData.some(p => p.providerId === "google.com"));

      // Load Firestore profile
      try {
        const snap = await getDoc(doc(db, "users", u.uid));
        if (snap.exists()) {
          const d = snap.data();
          setFirstName(d.firstName || "");
          setLastName(d.lastName || "");
          setPhoneNumber(d.phoneNumber || "");
          setLearningLanguage(d.learningLanguage || "English");
          setLearningSubjects(d.learningSubjects || DEFAULT_LEARNING_SUBJECTS);
        }
      } catch (err) {
        console.error(err);
      }

      // Load platform config (admin-managed languages & subjects)
      try {
        const configSnap = await getDoc(doc(db, "settings", "platformConfig"));
        if (configSnap.exists()) {
          const cfg = configSnap.data();
          if (cfg.enabledLanguages) setPlatformLanguages(cfg.enabledLanguages);
          if (cfg.enabledSubjects) setPlatformSubjects(cfg.enabledSubjects);
        }
      } catch (err) {
        console.error("Error fetching platform config:", err);
      }

      setLoading(false);
    });
    return () => unsub();
  }, [router]);

  // ── Save profile ───────────────────────────────────────────────
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaveMsg({ type: "", text: "" });
    if (password && password !== confirmPassword) {
      setSaveMsg({ type: "error", text: msg("Passwords do not match.") });
      return;
    }
    setSaving(true);
    try {
      await updateProfile(user, { displayName });
      if (!isGoogleSignIn && email !== user.email) {
        await updateEmail(user, email);
        // The new address hasn't been verified yet — ask Firebase to email a link.
        try {
          await sendEmailVerification(user);
        } catch (verificationError) {
          console.error("Failed to send verification email", verificationError);
        }
      }
      if (!isGoogleSignIn && password) await updatePassword(user, password);
      await setDoc(doc(db, "users", user.uid), {
        firstName, lastName,
        learningLanguage, learningSubjects,
      }, { merge: true });
      setSaveMsg({ type: "success", text: msg("Profile saved successfully!") });
    } catch (err) {
      setSaveMsg({ type: "error", text: err.message });
    } finally {
      setSaving(false);
      setPassword("");
      setConfirmPassword("");
    }
  };

  // ── Delete account ─────────────────────────────────────────────
  const handleDeleteAccount = async () => {
    setDeleteError("");
    setDeleting(true);
    try {
      const idToken = await user.getIdToken();
      const res = await fetch("/api/account/delete", {
        method: "POST",
        headers: { Authorization: `Bearer ${idToken}` },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setDeleteError(data.error || msg("Failed to delete account. Please try again."));
        setDeleting(false);
        return;
      }
      await signOut(auth);
      router.push("/?accountDeleted=1");
    } catch (err) {
      setDeleteError(msg("Network error. Please try again."));
      setDeleting(false);
    }
  };

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="min-h-screen bg-slate-50">

      {/* ── Page Header ── */}
      <div className="bg-white border-b border-slate-100 px-8 py-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-xl font-black text-slate-800 tracking-tight">{tr("Settings")}</h1>
          <p className="text-sm text-slate-400 font-medium mt-0.5">{tr("Your details and what your children learn")}</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-8 py-8">

              <form onSubmit={handleSaveProfile} className="space-y-5">

                {/* Save message */}
                {saveMsg.text && (
                  <div className={`flex items-center gap-2 p-3.5 rounded-xl text-sm font-bold border ${saveMsg.type === "error"
                    ? "bg-red-50 text-red-600 border-red-100"
                    : "bg-green-50 text-green-600 border-green-100"
                    }`}>
                    {saveMsg.type === "error" ? <FaExclamationTriangle /> : <FaCheckCircle />}
                    {tr(saveMsg.text)}
                  </div>
                )}

                {/* Name */}
                <Card title={tr("Personal Details")}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label={tr("First Name")}>
                      <input className={inputCls} value={firstName} onChange={e => setFirstName(e.target.value)} placeholder={tr("Jane")} />
                    </Field>
                    <Field label={tr("Last Name")}>
                      <input className={inputCls} value={lastName} onChange={e => setLastName(e.target.value)} placeholder={tr("Smith")} />
                    </Field>
                    <Field label={tr("Display Name")}>
                      <input className={inputCls} value={displayName} onChange={e => setDisplayName(e.target.value)} placeholder={tr("What should we call you?")} />
                    </Field>
                    <Field label={tr("Learning Language")}>
                      <select className={inputCls} value={learningLanguage} onChange={e => setLearningLanguage(e.target.value)}>
                        {[
                          { value: "English", label: msg("🇬🇧 English") },
                          { value: "Tamil", label: msg("🇮🇳 Tamil (தமிழ்)") },
                          { value: "Norwegian", label: msg("🇳🇴 Norwegian (Norsk)") },
                          { value: "French", label: msg("🇫🇷 French (Français)") },
                          { value: "Spanish", label: msg("🇪🇸 Spanish (Español)") },
                          { value: "German", label: msg("🇩🇪 German (Deutsch)") },
                        ]
                          .filter(lang => !platformLanguages || platformLanguages.includes(lang.value))
                          .map(lang => (
                            <option key={lang.value} value={lang.value}>{tr(lang.label)}</option>
                          ))}
                      </select>
                      <p className="text-[10px] text-slate-400 font-bold mt-1 ml-1">{tr("Controls the display language of the Learning Zone UI")}</p>
                    </Field>
                  </div>
                </Card>

                {/* Learning Subjects */}
                <Card title={tr("Learning Subjects")}>
                  <p className="text-xs text-slate-500 font-medium mb-4">{tr("Choose which subjects your child will see in the Learning Zone. The display language above does not change which subjects are offered.")}</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { id: "English", label: msg("English"), icon: EnglishIcon, color: "blue" },
                      { id: "Tamil", label: msg("Tamil"), icon: TamilIcon, color: "orange" },
                      { id: "Math", label: msg("Math"), icon: MathIcon, color: "purple" },
                      { id: "Science", label: msg("Science"), icon: ScienceIcon, color: "green" },
                      { id: "Computer Science", label: msg("Computer Science"), icon: ComputerScienceIcon, color: "cyan" },
                      { id: "Coding", label: msg("Coding"), icon: CodingIcon, color: "violet" },
                      { id: "Life Skills", label: msg("Life Skills"), icon: LifeSkillsIcon, color: "teal" },
                    ]
                      .filter(subj => !platformSubjects || platformSubjects.includes(subj.id))
                      .map(subj => {
                        const isSelected = learningSubjects.includes(subj.id);
                        return (
                          <button
                            type="button"
                            key={subj.id}
                            onClick={() => {
                              setLearningSubjects(prev =>
                                prev.includes(subj.id)
                                  ? prev.filter(s => s !== subj.id)
                                  : [...prev, subj.id]
                              );
                            }}
                            className={`flex items-center gap-2 px-4 py-3 rounded-xl border-2 text-sm font-bold transition-all ${isSelected
                              ? `bg-${subj.color}-50 border-${subj.color}-400 text-${subj.color}-700 shadow-sm`
                              : "bg-white border-slate-200 text-slate-400 hover:border-slate-300"
                              }`}
                          >
                            <subj.icon className="text-2xl" />
                            <span>{tr(subj.label)}</span>
                            {isSelected && <span className="ml-auto text-xs">✓</span>}
                          </button>
                        );
                      })}
                  </div>
                  {learningSubjects.length === 0 && (
                    <p className="text-xs text-red-500 font-bold mt-2">{tr("⚠️ Please select at least one subject")}</p>
                  )}
                </Card>

                {/* Account */}
                <Card title={tr("Account")}>
                  <div className="space-y-4">
                    <Field label={
                      <span className="flex items-center gap-2">
                        {tr("Email Address")}
                        {isGoogleSignIn ? null : user?.emailVerified ? (
                          <span className="text-emerald-500 normal-case font-bold text-[10px]">{tr("✓ Verified")}</span>
                        ) : (
                          <span className="text-amber-500 normal-case font-bold text-[10px]">{tr("Not verified")}</span>
                        )}
                      </span>
                    }>
                      <input
                        className={`${inputCls} ${isGoogleSignIn ? "opacity-50 cursor-not-allowed" : ""}`}
                        type="email" value={email}
                        onChange={e => setEmail(e.target.value)}
                        disabled={isGoogleSignIn}
                      />
                      {isGoogleSignIn && (
                        <p className="text-[10px] text-slate-400 font-bold mt-1 ml-1">{tr("Managed by Google Sign-In")}</p>
                      )}
                    </Field>

                    {!isGoogleSignIn && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-50">
                        <Field label={tr("New Password")}>
                          <input className={inputCls} type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder={tr("Leave blank to keep current")} />
                        </Field>
                        <Field label={tr("Confirm Password")}>
                          <input className={inputCls} type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder={tr("Repeat new password")} />
                        </Field>
                      </div>
                    )}
                  </div>
                </Card>

                <AccountSecurity defaultPhone={phoneNumber} />

                <ParentPin />

                {/* Danger Zone */}
                <div className="bg-white rounded-2xl border-2 border-red-100 overflow-hidden">
                  <div className="px-6 py-4 border-b border-red-50">
                    <h3 className="text-xs font-black text-red-500 uppercase tracking-wider">{tr("Danger Zone")}</h3>
                  </div>
                  <div className="p-6 flex items-center justify-between gap-4 flex-wrap">
                    <div>
                      <p className="text-sm font-bold text-slate-700">{tr("Delete your account")}</p>
                      <p className="text-xs text-slate-400 font-medium mt-0.5 max-w-md">
                        {tr("Permanently deletes your account, every child profile, and all associated progress data. This cannot be undone.")}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => { setShowDeleteModal(true); setDeleteConfirmText(""); setDeleteError(""); }}
                      className="flex items-center gap-2 px-5 py-2.5 bg-red-50 text-red-600 text-sm font-black rounded-xl hover:bg-red-100 transition-all flex-shrink-0"
                    >
                      <FaTrashAlt className="text-xs" />{' '}{tr("Delete Account")}
                    </button>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white text-sm font-black rounded-xl shadow-md shadow-blue-100 hover:bg-blue-700 transition-all disabled:opacity-60"
                  >
                    {saving ? <FaSpinner className="animate-spin" /> : <FaSave />}
                    {saving ? tr("Saving…") : tr("Save Changes")}
                  </button>
                </div>
              </form>
      </div>

      {/* Delete account confirmation modal */}
      <AnimatePresence>
        {showDeleteModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => !deleting && setShowDeleteModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-7"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-red-50 text-red-500 flex items-center justify-center text-xl flex-shrink-0">
                  <FaExclamationTriangle />
                </div>
                <button onClick={() => setShowDeleteModal(false)} disabled={deleting} className="text-slate-300 hover:text-slate-500 disabled:opacity-40">
                  <FaTimes />
                </button>
              </div>
              <h3 className="text-lg font-black text-slate-800 mb-2">{tr("Delete your account?")}</h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed mb-5">
                {tr("This permanently deletes your account, every child profile, all progress and stats, and cancels any active subscription. This cannot be undone.")}
              </p>
              <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-1.5">
                {tr("Type")}{' '}<span className="text-red-500">{tr("DELETE")}</span>{' '}{tr("to confirm")}
              </label>
              <input
                className={inputCls}
                value={deleteConfirmText}
                onChange={(e) => setDeleteConfirmText(e.target.value)}
                placeholder={tr("DELETE")}
                disabled={deleting}
              />
              {deleteError && (
                <p className="mt-3 text-xs text-red-500 font-bold bg-red-50 border border-red-100 p-3 rounded-xl">{tr(deleteError)}</p>
              )}
              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowDeleteModal(false)}
                  disabled={deleting}
                  className="flex-1 py-3 rounded-xl text-sm font-bold text-slate-600 border-2 border-slate-100 hover:border-slate-200 transition-colors disabled:opacity-50"
                >
                  {tr("Cancel")}
                </button>
                <button
                  type="button"
                  onClick={handleDeleteAccount}
                  disabled={deleteConfirmText !== "DELETE" || deleting}
                  className="flex-1 py-3 rounded-xl text-sm font-black text-white bg-red-600 hover:bg-red-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {deleting ? <><FaSpinner className="animate-spin" />{' '}{tr("Deleting…")}</> : tr("Delete Forever")}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Shared card wrapper ────────────────────────────────────────────
function Card({ title, children }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-50">
        <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider">{title}</h3>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}
