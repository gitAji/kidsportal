import { postJson } from '@/app/utils/apiClient';
import React, { useState, useEffect, useRef } from 'react';
import { doc, getDoc, updateDoc, runTransaction } from 'firebase/firestore';
import { auth } from '../../../firebase/auth';
import { app } from '../../../firebase/config';
import { getFirestore } from 'firebase/firestore';
import { FaUserCircle, FaPaw, FaRocket, FaCar, FaTree, FaSmile, FaMagic, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import { debounce } from 'lodash';
import { motion } from 'framer-motion';

const avatars = [
  { id: 'paw', label: 'Paw', icon: <FaPaw />, color: 'from-orange-400 to-red-400' },
  { id: 'rocket', label: 'Rocket', icon: <FaRocket />, color: 'from-blue-400 to-indigo-500' },
  { id: 'car', label: 'Car', icon: <FaCar />, color: 'from-red-400 to-rose-600' },
  { id: 'tree', label: 'Tree', icon: <FaTree />, color: 'from-green-400 to-emerald-500' },
  { id: 'smile', label: 'Smile', icon: <FaSmile />, color: 'from-yellow-400 to-amber-500' },
  { id: 'default', label: 'Person', icon: <FaUserCircle />, color: 'from-indigo-400 to-cyan-500' },
];

// Must match db.json's grade names exactly ("Preschool", "Grade 1".."Grade 10") — some
// downstream lookups (e.g. dbData.grades.find(g => g.gradeName === grade))
// require an exact match, so this used to be a free-text field a typo could
// silently break (a child assigned "2nd" or "Grade2" saw an empty subject list).
const GRADE_OPTIONS = ['Preschool', ...Array.from({ length: 10 }, (_, i) => `Grade ${i + 1}`)];

// UK school-year convention: a child turning 6 starts Year 1 ("Grade 1"
// here), age 7 -> Grade 2, etc. — age minus 5, up to Grade 10. Anyone
// younger is Preschool.
const gradeForAge = (ageValue) => {
  const ageNum = parseInt(ageValue, 10);
  if (isNaN(ageNum)) return '';
  if (ageNum <= 5) return 'Preschool';
  return `Grade ${Math.min(10, ageNum - 5)}`;
};

const generatePassword = () => {
  const adjectives = ['Happy', 'Sunny', 'Brave', 'Clever', 'Fast'];
  const nouns = ['Fox', 'Lion', 'Bear', 'Tiger', 'Panda'];
  const number = Math.floor(Math.random() * 100);
  return `${adjectives[Math.floor(Math.random() * adjectives.length)]}${nouns[Math.floor(Math.random() * nouns.length)]}${number}`;
};

const AddChildForm = ({ onClose, childToEdit, onSaveSuccess }) => {
  const db = getFirestore(app);
  const [name, setName] = useState(childToEdit?.name || '');
  const [age, setAge] = useState(childToEdit?.age || '');
  const [weight, setWeight] = useState(childToEdit?.weight || '');
  const [grade, setGrade] = useState(childToEdit?.grade || '');
  const [username, setUsername] = useState(childToEdit?.username || '');
  const [password, setPassword] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(childToEdit?.avatar || 'default');
  // Tracks whether `grade` is still following the age-based suggestion, so
  // typing an age fills it in, but a parent's deliberate grade pick (e.g. a
  // child ahead or behind their expected year) is never silently overwritten.
  const gradeAutoSyncedRef = useRef(!childToEdit?.grade || childToEdit.grade === gradeForAge(childToEdit?.age));
  const [sequentialProgression, setSequentialProgression] = useState(childToEdit?.sequentialProgression !== undefined ? childToEdit.sequentialProgression : true);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  // Cancelled on unmount: a caller that closes the form itself must not have a
  // late onClose() shut the next one.
  const closeTimer = useRef(null);
  useEffect(() => () => clearTimeout(closeTimer.current), []);
  const [usernameStatus, setUsernameStatus] = useState({ status: 'idle', message: '' });
  const debouncedCheckUsernameRef = useRef(
    debounce(async (uname, currentChildToEdit) => {
      if (!uname || (currentChildToEdit && uname === currentChildToEdit.username)) {
        setUsernameStatus({ status: 'idle', message: '' });
        return;
      }
      setUsernameStatus({ status: 'checking', message: 'Checking…' });
      const usernameDocRef = doc(db, 'child_usernames', uname);
      try {
        const usernameDoc = await getDoc(usernameDocRef);
        setUsernameStatus(
          usernameDoc.exists()
            ? { status: 'taken', message: 'That username is taken. Try another.' }
            : { status: 'available', message: 'Username is free.' }
        );
      } catch {
        // Saving checks again, so a failed look-up does not block the form.
        setUsernameStatus({ status: 'idle', message: '' });
      }
    }, 500)
  );

  useEffect(() => {
    const debounced = debouncedCheckUsernameRef.current;
    debounced(username, childToEdit);
    return () => debounced.cancel();
  }, [username, childToEdit]);

  const handleAgeChange = (e) => {
    const value = e.target.value;
    setAge(value);
    if (gradeAutoSyncedRef.current) {
      const suggested = gradeForAge(value);
      if (suggested) setGrade(suggested);
    }
  };

  const handleGradeChange = (e) => {
    gradeAutoSyncedRef.current = false;
    setGrade(e.target.value);
  };

  // Errors show under their own field; the first one gets the focus.
  const validate = () => {
    const found = {};
    if (!name.trim()) found.childName = 'Enter your child’s first name.';
    const years = Number(age);
    if (!age || !Number.isInteger(years) || years < 2 || years > 18) found.childAge = 'Enter an age from 2 to 18.';
    if (!grade) found.childGrade = 'Choose a grade.';
    if (!username) found.childUsername = 'Choose a username.';
    else if (username.includes('/')) found.childUsername = 'A username cannot contain “/”.';
    else if (usernameStatus.status === 'taken') found.childUsername = usernameStatus.message;
    if (!password && !childToEdit) found.childPassword = 'Type a password or generate one.';
    setFieldErrors(found);
    const first = Object.keys(found)[0];
    if (first) document.getElementById(first)?.focus();
    return !first;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!validate()) return;

    setLoading(true);
    const parentUid = auth.currentUser.uid;

    try {
      let childRef;
      let usernameDocRef = doc(db, 'child_usernames', username);

      if (childToEdit) {
        // Update existing
        childRef = doc(db, "users", parentUid, "children", childToEdit.id);
        const updates = { name, age: parseInt(age), weight: weight ? parseFloat(weight) : null, grade, username, avatar: selectedAvatar, sequentialProgression };
        if (password) updates.password = password;

        if (username !== childToEdit.username) {
          const oldUsernameDocRef = doc(db, 'child_usernames', childToEdit.username);
          await runTransaction(db, async (t) => {
            const newUsernameDoc = await t.get(usernameDocRef);
            if (newUsernameDoc.exists()) throw new Error("This username is already taken.");
            t.delete(oldUsernameDocRef);
            t.set(usernameDocRef, { parentUid, childId: childToEdit.id });
            t.update(childRef, updates);
          });
        } else {
          await updateDoc(childRef, updates);
        }
        if (onSaveSuccess) onSaveSuccess({ id: childToEdit.id, ...childToEdit, ...updates });
        setSaved(true);
      } else {
        // Create new (on the server, which picks the profile's id)
        const { child } = await postJson('/api/children', {
          name, age, weight, grade, username, password, avatar: selectedAvatar, sequentialProgression,
        });
        if (onSaveSuccess) onSaveSuccess(child);
        setSaved(true);
      }
      closeTimer.current = setTimeout(onClose, 800); // give time to show success message
    } catch (err) {
      console.error("Error saving child:", err);
      setError(err.message || "Could not save. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const chosen = avatars.find((a) => a.id === selectedAvatar) || avatars[avatars.length - 1];
  const input = (id) => `w-full min-h-[48px] rounded-xl border-2 bg-white px-4 text-base font-semibold text-slate-800 outline-none transition-colors placeholder:font-medium placeholder:text-slate-400 ${fieldErrors[id] ? 'border-rose-400' : 'border-slate-200 focus:border-blue-500'}`;
  const describe = (id, hint) => ({ 'aria-invalid': !!fieldErrors[id], 'aria-describedby': fieldErrors[id] ? `${id}-error` : hint });
  const clear = (id) => setFieldErrors((f) => (f[id] ? { ...f, [id]: undefined } : f));
  const problem = (id) => fieldErrors[id] && <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-rose-600">{fieldErrors[id]}</p>;
  const label = 'mb-1.5 block text-sm font-bold text-slate-700';
  const heading = 'text-xs font-black uppercase tracking-widest text-slate-500';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      className="mx-auto flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white text-left shadow-2xl"
    >
      {/* Header: a live preview of the profile being made */}
      <header className="flex items-center gap-4 border-b border-slate-100 py-4 pl-5 pr-16 sm:pl-7">
        <span aria-hidden className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-2xl text-white ${chosen.color}`}>{chosen.icon}</span>
        <div className="min-w-0">
          <h2 className="truncate text-xl font-black text-slate-900 sm:text-2xl">{childToEdit ? `Edit ${childToEdit.name}` : 'Add a learner'}</h2>
          <p className="truncate text-sm font-medium text-slate-500">{[name.trim() || 'Your child', grade].filter(Boolean).join(' · ')}</p>
        </div>
      </header>

      <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
        <div className="min-h-0 flex-1 space-y-7 overflow-y-auto px-5 py-6 sm:px-7">
          <section className="space-y-4" aria-labelledby="learner-about">
            <h3 id="learner-about" className={heading}>About your child</h3>
            <div>
              <label htmlFor="childName" className={label}>First name</label>
              <input type="text" id="childName" autoComplete="off" autoFocus={!childToEdit} className={input('childName')} value={name}
                onChange={(e) => { setName(e.target.value); clear('childName'); }} {...describe('childName')} />
              {problem('childName')}
            </div>
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-3">
              <div>
                <label htmlFor="childAge" className={label}>Age</label>
                <input type="number" inputMode="numeric" min="2" max="18" id="childAge" className={input('childAge')} value={age}
                  onChange={(e) => { handleAgeChange(e); clear('childAge'); clear('childGrade'); }} {...describe('childAge')} />
                {problem('childAge')}
              </div>
              <div>
                <label htmlFor="childGrade" className={label}>Grade</label>
                <select id="childGrade" className={input('childGrade')} value={grade}
                  onChange={(e) => { handleGradeChange(e); clear('childGrade'); }} {...describe('childGrade', 'childGrade-hint')}>
                  <option value="" disabled>Select grade</option>
                  {GRADE_OPTIONS.map((g) => <option key={g} value={g}>{g}</option>)}
                </select>
                {problem('childGrade')}
              </div>
            </div>
            <p id="childGrade-hint" className="text-xs font-medium text-slate-500">The grade is suggested from the age. Change it if your child is ahead or behind.</p>
            <div>
              <label htmlFor="childWeight" className={label}>Weight in kg <span className="font-medium text-slate-500">(optional)</span></label>
              <input type="number" inputMode="decimal" min="0" step="0.1" id="childWeight" className={input('childWeight')} value={weight}
                onChange={(e) => setWeight(e.target.value)} />
            </div>
          </section>

          <fieldset>
            <legend className={`mb-3 ${heading}`}>Picture</legend>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {avatars.map(({ id, label: title, icon, color }) => (
                <label key={id} className="cursor-pointer">
                  <input type="radio" name="avatar" value={id} checked={selectedAvatar === id} onChange={() => setSelectedAvatar(id)} className="peer sr-only" />
                  <span className={`flex flex-col items-center gap-1.5 rounded-2xl border-2 p-2 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 ${selectedAvatar === id ? 'border-blue-600 bg-blue-50' : 'border-slate-100 hover:border-slate-300'}`}>
                    <span aria-hidden className={`flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br text-xl text-white ${color}`}>{icon}</span>
                    <span className="text-xs font-bold text-slate-600">{title}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <section className="space-y-4" aria-labelledby="learner-signin">
            <div>
              <h3 id="learner-signin" className={heading}>Your child&apos;s sign-in</h3>
              <p className="mt-1 text-sm font-medium text-slate-500">They use these on the Student Login page. Keep a note of them.</p>
            </div>
            <div>
              <label htmlFor="childUsername" className={label}>Username</label>
              <div className="relative">
                <input type="text" id="childUsername" autoComplete="off" autoCapitalize="none" spellCheck={false} className={`${input('childUsername')} pr-11`} value={username}
                  onChange={(e) => { setUsername(e.target.value.toLowerCase().replace(/\s+/g, '')); clear('childUsername'); }} {...describe('childUsername', 'childUsername-status')} />
                <span aria-hidden className="absolute right-4 top-1/2 -translate-y-1/2 text-lg">
                  {usernameStatus.status === 'checking' && <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-blue-600" />}
                  {usernameStatus.status === 'taken' && <FaTimesCircle className="text-rose-500" />}
                  {usernameStatus.status === 'available' && <FaCheckCircle className="text-emerald-500" />}
                </span>
              </div>
              {problem('childUsername') || (
                <p id="childUsername-status" role="status" className={`mt-1.5 text-sm font-semibold ${usernameStatus.status === 'taken' ? 'text-rose-600' : 'text-emerald-700'}`}>{usernameStatus.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="childPassword" className={label}>{childToEdit ? 'New password' : 'Password'}</label>
              <div className="flex gap-2">
                <input type="text" id="childPassword" autoComplete="off" autoCapitalize="none" spellCheck={false} className={`${input('childPassword')} min-w-0 flex-1`}
                  placeholder={childToEdit ? 'Leave empty to keep it' : ''} value={password}
                  onChange={(e) => { setPassword(e.target.value); clear('childPassword'); }} {...describe('childPassword')} />
                <button type="button" onClick={() => { setPassword(generatePassword()); clear('childPassword'); }}
                  className="flex min-h-[48px] flex-shrink-0 items-center gap-2 rounded-xl border-2 border-slate-200 px-4 text-sm font-bold text-slate-700 hover:bg-slate-50">
                  <FaMagic aria-hidden className="text-blue-600" /> Generate
                </button>
              </div>
              {problem('childPassword')}
            </div>
          </section>

          <section className="flex items-center justify-between gap-4 rounded-2xl border-2 border-slate-100 p-4">
            <div>
              <p id="learner-order" className="text-sm font-bold text-slate-800">Levels in order</p>
              <p className="text-xs font-medium text-slate-500">Finish one level to open the next.</p>
            </div>
            <button type="button" role="switch" aria-checked={sequentialProgression} aria-labelledby="learner-order"
              onClick={() => setSequentialProgression(!sequentialProgression)}
              className="flex min-h-[44px] flex-shrink-0 items-center">
              <span className={`relative h-8 w-14 rounded-full transition-colors ${sequentialProgression ? 'bg-emerald-600' : 'bg-slate-300'}`}>
                <span className={`absolute left-1 top-1 h-6 w-6 rounded-full bg-white shadow transition-transform ${sequentialProgression ? 'translate-x-6' : ''}`} />
              </span>
            </button>
          </section>
        </div>

        {/* Actions stay in view while the fields scroll */}
        <footer className="border-t border-slate-100 bg-white px-5 py-4 sm:px-7">
          {error && <p role="alert" className="mb-3 rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{error}</p>}
          {saved && <p role="status" className="mb-3 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">Saved.</p>}
          <div className="flex gap-3 sm:justify-end">
            <button type="button" onClick={onClose} disabled={loading}
              className="min-h-[48px] flex-1 rounded-xl border-2 border-slate-200 px-6 font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50 sm:flex-none">
              Cancel
            </button>
            <button type="submit" disabled={loading || saved || usernameStatus.status === 'checking'}
              className="min-h-[48px] flex-[2] rounded-xl bg-blue-600 px-8 font-black text-white hover:bg-blue-700 disabled:opacity-50 sm:flex-none">
              {loading ? 'Saving…' : childToEdit ? 'Save changes' : 'Add learner'}
            </button>
          </div>
        </footer>
      </form>
    </motion.div>
  );
};

export default AddChildForm;
