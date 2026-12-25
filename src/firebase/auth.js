import { auth, app } from "./config";
import {
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";
import { getFirestore, doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";

const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async (onSuccess, isTeacherFlow = false) => {
  const db = getFirestore(app);
  try {
    if (auth.currentUser) {
      await signOut(auth);
      sessionStorage.removeItem("childUser");
      localStorage.removeItem("childUser");
    }

    const result = await signInWithPopup(auth, googleProvider);
    const email = result.user.email.toLowerCase();

    // ── TEACHER SECURITY CHECK ──
    const teacherDoc = await getDoc(doc(db, "teachers", email));

    // If they are a teacher but trying to login via parent/child flow
    if (teacherDoc.exists() && !isTeacherFlow) {
      await signOut(auth);
      throw new Error("TEACHER_PROHIBITED");
    }

    // If they are NOT a teacher but trying to login via teacher flow
    // We let the teacher login page handle the registration/denial specifically

    // ── PARENT DOCUMENT SYNC ──
    // Only happens if NOT in teacher flow
    if (!isTeacherFlow) {
      const userRef = doc(db, "users", result.user.uid);
      const trialEnd = new Date();
      trialEnd.setMonth(trialEnd.getMonth() + 1);

      const userData = {
        email: email,
        displayName: result.user.displayName,
        photoURL: result.user.photoURL,
        lastLogin: new Date(),
      };

      let existingDoc;
      try {
        existingDoc = await getDoc(userRef);
      } catch (error) {
        // An existing account that asks for a code at sign-in: its record stays
        // closed until the code is entered on the next screen.
        if (error.code !== "permission-denied") throw error;
        if (onSuccess) onSuccess();
        return result;
      }
      if (!existingDoc.exists() || !existingDoc.data().role) {
        userData.role = 'parent';
        userData.planType = 'free_trial';
        // The rules refuse to move a date that is already there.
        if (!existingDoc.data()?.trialEndDate) userData.trialEndDate = trialEnd;
        userData.subscription = {
          plan: 'trial',
          status: 'active',
          currentPeriodEnd: trialEnd,
          trialStartedAt: new Date(),
        };
        // Every other admin-listed collection (teachers, tickets, admins)
        // sets this at creation and orders by it — the parents list needs
        // it too, or Firestore's orderBy silently drops any doc missing it.
        if (!existingDoc.data()?.createdAt) userData.createdAt = serverTimestamp();
      }

      await setDoc(userRef, userData, { merge: true });
      if (userData.role) announceRegistration(result.user);
    }

    if (onSuccess) onSuccess();
    return result;
  } catch (error) {
    console.error("Error signing in with Google", error);
    throw error;
  }
};

// Triggers the welcome and new-registration notifications. The server sends
// them once per new account; a failure never blocks sign-up.
export const announceRegistration = async (user) => {
  try {
    await fetch("/api/notifications", {
      method: "POST",
      keepalive: true, // still sent if the page navigates away
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${await user.getIdToken()}` },
      body: JSON.stringify({ action: "registered" }),
    });
  } catch (error) {
    console.error("Failed to send registration notification", error);
  }
};

export const signUpWithEmail = async (email, password, name, onSuccess) => {
  const db = getFirestore(app);
  try {
    if (auth.currentUser) {
      await signOut(auth);
      sessionStorage.removeItem("childUser");
      localStorage.removeItem("childUser");
    }

    const result = await createUserWithEmailAndPassword(auth, email, password);
    if (name) await updateProfile(result.user, { displayName: name }).catch(() => { });
    // Create user document in Firestore
    const userRef = doc(db, "users", result.user.uid);

    // Calculate 1 month from now for trial
    const trialEnd = new Date();
    trialEnd.setMonth(trialEnd.getMonth() + 1);

    await setDoc(userRef, {
      email: result.user.email,
      displayName: name,
      role: 'parent',
      planType: 'free_trial',
      trialEndDate: trialEnd,
      subscription: {
        plan: 'trial',
        status: 'active',
        currentPeriodEnd: trialEnd,
        trialStartedAt: new Date(),
      },
      createdAt: serverTimestamp(),
    });

    // Ask Firebase to email the new account a verification link. A failure
    // here (e.g. no network) shouldn't block account creation — the banner
    // in the dashboard lets them resend it later.
    try {
      await sendEmailVerification(result.user);
    } catch (verificationError) {
      console.error("Failed to send verification email", verificationError);
    }
    announceRegistration(result.user);

    if (onSuccess) onSuccess();
  } catch (error) {
    console.error("Error signing up with email and password", error);
    throw error;
  }
};

// Resends the verification email to whichever account is currently signed
// in. Used by the "Resend email" action in EmailVerificationBanner.
export const resendVerificationEmail = async () => {
  if (!auth.currentUser) {
    throw new Error("No signed-in user to verify.");
  }
  await sendEmailVerification(auth.currentUser);
};

export const signInWithEmail = async (email, password, isTeacherFlow = false) => {
  const db = getFirestore(app);
  try {
    if (auth.currentUser) {
      await signOut(auth);
      sessionStorage.removeItem("childUser");
      localStorage.removeItem("childUser");
    }

    const result = await signInWithEmailAndPassword(auth, email, password);
    const userEmail = result.user.email.toLowerCase();

    // ── TEACHER SECURITY CHECK ──
    const teacherDoc = await getDoc(doc(db, "teachers", userEmail));

    // If they are a teacher but trying to login via parent/child flow
    if (teacherDoc.exists() && !isTeacherFlow) {
      await signOut(auth);
      throw new Error("TEACHER_PROHIBITED");
    }

    return result;
  } catch (error) {
    console.error("Error signing in with email and password", error);
    throw error;
  }
};

export const logout = async () => {
  try {
    await signOut(auth);
    // Clear session storage on logout
    sessionStorage.removeItem("childUser");
    localStorage.removeItem("childUser");
    // You might want to clear other session-related items here too
    // sessionStorage.clear(); // Use this if you want to clear everything
  } catch (error) {
    console.error("Error logging out", error);
    throw error;
  }
};

export { auth };
