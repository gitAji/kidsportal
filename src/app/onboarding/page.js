"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { updateProfile } from "firebase/auth";
import { collection, doc, getDoc, getDocs, setDoc } from "firebase/firestore";
import { resendVerificationEmail } from "@/firebase/auth";
import { auth, db } from "@/firebase/config";
import { postJson } from "@/app/utils/apiClient";
import { fetchAccountState } from "@/app/utils/accountStatus";
import { GRADE_OPTIONS, gradeForAge, generatePassword, suggestUsername, randomSuffix } from "@/app/utils/childDefaults";
import AuthShell, { AuthButton, AuthField, AuthNotice, accentLink } from "@/app/components/auth/AuthShell";
import { useT } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';
import { ChildIcon, DoneIcon } from '@/app/components/ui/Drawings';

const AGES = Array.from({ length: 13 }, (_, i) => i + 3);
const selectClass = "w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-base text-slate-800 outline-none focus:border-blue-500";

// The whole set-up is one short screen: your child's name and age (and your
// name, if we don't have it). A login for the child is filled in.
export default function OnboardingPage() {
  const tr = useT();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [needsParentName, setNeedsParentName] = useState(true);
  const [parentName, setParentName] = useState("");
  const [childName, setChildName] = useState("");
  const [age, setAge] = useState("");
  const [gradeChoice, setGradeChoice] = useState("");
  const [usernameChoice, setUsernameChoice] = useState(null); // null = still automatic
  const [passwordChoice, setPasswordChoice] = useState(null);
  const [suggested, setSuggested] = useState({ suffix: "", password: "" });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [child, setChild] = useState(null); // set once the profile exists

  const grade = gradeChoice || gradeForAge(age);
  const username = usernameChoice ?? (childName.trim() ? suggestUsername(childName, suggested.suffix) : "");
  const password = passwordChoice ?? suggested.password;

  useEffect(() => {
    let cancelled = false;
    auth.authStateReady().then(async () => {
      const user = auth.currentUser;
      if (!user) {
        router.replace("/login?redirect=/onboarding");
        return;
      }
      try {
        // Email verification and the sign-in code come first.
        if ((await fetchAccountState()) !== "ok") {
          router.replace("/account-status?next=/onboarding");
          return;
        }
        const [parent, children] = await Promise.all([
          getDoc(doc(db, "users", user.uid)),
          getDocs(collection(db, "users", user.uid, "children")),
        ]);
        if (cancelled) return;
        if (!children.empty) {
          router.replace("/dashboard");
          return;
        }
        const known = user.displayName || parent.data()?.displayName || "";
        setParentName(known);
        setNeedsParentName(!known);
      } catch (err) {
        console.error("Could not load the account:", err);
      }
      if (cancelled) return;
      setSuggested({ suffix: randomSuffix(), password: generatePassword() });
      setReady(true);
    });
    return () => { cancelled = true; };
  }, [router]);

  const saveParentName = async () => {
    const name = parentName.trim();
    if (!needsParentName || !name) return;
    await updateProfile(auth.currentUser, { displayName: name });
    await setDoc(doc(db, "users", auth.currentUser.uid), { displayName: name }, { merge: true });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await saveParentName();
      let name = username;
      for (let attempt = 1; ; attempt++) {
        try {
          const { child: created } = await postJson("/api/children", {
            name: childName.trim(), age, grade, username: name, password: password.trim(), avatar: "default",
          });
          setChild(created);
          break;
        } catch (err) {
          // Someone else has the automatic name: quietly try another number.
          if (err.status !== 409 || usernameChoice !== null || attempt === 5) throw err;
          name = suggestUsername(childName, randomSuffix());
        }
      }
    } catch (err) {
      console.error("Set-up failed:", err);
      setError(err.message || msg("Could not save. Please try again."));
    } finally {
      setSaving(false);
    }
  };

  if (!ready) return <div className="min-h-screen bg-slate-50" />;
  if (child) return <AllSet child={child} password={password.trim()} />;

  return (
    <AuthShell
      icon={<ChildIcon />}
      title={tr("Add your child")}
      subtitle={tr("One short step, then you're ready.")}
      footer={<p><Link href="/dashboard" className={accentLink("blue")}>{tr("Skip for now")}</Link></p>}
    >
      {error && <AuthNotice>{tr(error)}</AuthNotice>}
      <form onSubmit={handleSubmit} className="space-y-4">
        {needsParentName && (
          <AuthField
            label={tr("Your name")} id="parentName" autoComplete="name" required
            value={parentName} onChange={(e) => setParentName(e.target.value)}
          />
        )}
        <AuthField
          label={tr("Child's name")} id="childName" autoComplete="off" required maxLength={60}
          value={childName} onChange={(e) => setChildName(e.target.value)}
        />
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="age" className="mb-1.5 block text-sm font-bold text-slate-700">{tr("Age")}</label>
            <select id="age" required className={selectClass} value={age} onChange={(e) => { setAge(e.target.value); setGradeChoice(""); }}>
              <option value="">{tr("Choose")}</option>
              {AGES.map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="grade" className="mb-1.5 block text-sm font-bold text-slate-700">{tr("Grade")}</label>
            <select id="grade" required className={selectClass} value={grade} onChange={(e) => setGradeChoice(e.target.value)}>
              <option value="">{tr("Choose")}</option>
              {GRADE_OPTIONS.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
        </div>

        <fieldset className="space-y-3 rounded-2xl bg-slate-50 p-4">
          <legend className="sr-only">{tr("Your child's login")}</legend>
          <p className="text-sm font-bold text-slate-700">
            {tr("Your child's login")}{' '}<span className="font-normal text-slate-500">{tr("(filled in for you, change it if you like)")}</span>
          </p>
          <AuthField
            label={tr("Username")} id="childUsername" autoComplete="off" autoCapitalize="none" spellCheck={false} required
            placeholder={tr("Type the name above")} value={username}
            onChange={(e) => setUsernameChoice(e.target.value.toLowerCase().replace(/[\s/]+/g, ""))}
          />
          <AuthField
            label={tr("Password")} id="childPassword" autoComplete="off" autoCapitalize="none" spellCheck={false} required
            value={password} onChange={(e) => setPasswordChoice(e.target.value)}
          />
        </fieldset>

        <AuthButton busy={saving}>{tr("Create profile")}</AuthButton>
      </form>
    </AuthShell>
  );
}

function AllSet({ child, password }) {
  const tr = useT();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  // Children can't start until the parent's email is confirmed. Google
  // accounts already are.
  const [verified, setVerified] = useState(() => !!auth.currentUser?.emailVerified);
  const [note, setNote] = useState("");

  const checkVerified = async () => {
    setNote("");
    await auth.currentUser.reload();
    if (auth.currentUser.emailVerified) setVerified(true);
    else setNote(msg("Not verified yet. Tap the link in the email, then try again."));
  };

  const resend = async () => {
    try {
      await resendVerificationEmail();
      setNote(msg("Email sent. Check your inbox and spam folder."));
    } catch {
      setNote(msg("Couldn't send the email just now. Please try again in a minute."));
    }
  };

  const start = () => {
    localStorage.removeItem("childUser");
    sessionStorage.setItem("childUser", JSON.stringify({ ...child, parentUid: auth.currentUser.uid }));
    router.push("/learning-zone");
  };

  return (
    <AuthShell
      accent="teal"
      icon={<DoneIcon />}
      title={tr("{name} is all set!", { name: child.name })}
      subtitle={tr("Keep these two safe. Your child uses them in Student login.")}
    >
      <dl className="mb-5 space-y-2 rounded-2xl bg-slate-50 p-4">
        <div className="flex justify-between gap-3">
          <dt className="text-slate-500">{tr("Username")}</dt>
          <dd className="break-all font-black text-slate-900">{child.username}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-slate-500">{tr("Password")}</dt>
          <dd className="flex items-center gap-3 text-right">
            <span className="break-all font-black text-slate-900">{showPassword ? password : "######"}</span>
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="font-bold text-blue-700 underline">
              {showPassword ? tr("Hide") : tr("Show")}
            </button>
          </dd>
        </div>
      </dl>
      <p className="-mt-2 mb-5 text-sm text-slate-500">
        {tr("To see the password later,")}{' '}<Link href="/profile#parent-pin" className={accentLink("blue")}>{tr("set a parent PIN")}</Link>{' '}{tr("in Settings.")}
      </p>

      {!verified && (
        <AuthNotice tone="warning" title={tr("One last step: check your email")}>
          <p>{tr("We sent a link to")}{' '}{auth.currentUser?.email}{tr(". Tap it, then come back here.")}</p>
          <div className="mt-3 flex flex-wrap gap-4">
            <button type="button" onClick={checkVerified} className="font-black underline">{tr("I've tapped the link")}</button>
            <button type="button" onClick={resend} className="underline">{tr("Send it again")}</button>
          </div>
          {note && <p className="mt-2">{tr(note)}</p>}
        </AuthNotice>
      )}

      <div className="space-y-3">
        {verified && <AuthButton accent="teal" type="button" onClick={start}>{tr("Start learning with")}{' '}{child.name}</AuthButton>}
        <Link href="/dashboard" className="block w-full rounded-xl border-2 border-slate-200 px-4 py-3 text-center font-bold text-slate-700 hover:bg-slate-50">
          {tr("Go to my dashboard")}
        </Link>
      </div>
    </AuthShell>
  );
}
