import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { doc, updateDoc, runTransaction, getDoc, onSnapshot } from 'firebase/firestore';
import { app } from '../../../firebase/config';
import { getFirestore } from 'firebase/firestore';
import SkeletonLoader from '../ui/SkeletonLoader';
import AddChildForm from './AddChildForm';
import ChildPassword from './ChildPassword';
import { postJson } from '@/app/utils/apiClient';
import { FaSignInAlt, FaExclamationTriangle, FaArrowLeft, FaCheck, FaSpinner, FaTimes, FaChevronDown, FaPrint } from 'react-icons/fa';
import { ChartLineArt, ClockArt, EnvelopeArt, GearArt, KeyArt, PencilArt, ReportArt, TasksArt, TeacherArt, UserLockArt } from '@/app/components/ui/icons';
import Image from 'next/image';
import MessageThread from '../messaging/MessageThread';
import ProgressTracker from './ProgressTracker';
import LearnerReport from '../reports/LearnerReport';
import Link from 'next/link';
import { useLearnerData } from '@/app/utils/useLearnerData';
import CustomAvatar from '../ui/CustomAvatar';
import SaveMessage from '../ui/SaveMessage';
import { debounce } from 'lodash';
import { motion, AnimatePresence } from 'framer-motion';
import { cleanUsername, renameChild } from '@/app/utils/childUsername';
import { autoReadByDefault } from '@/app/utils/autoRead';
import { useT, gradeLabel } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';

const tabs = [
  { id: 'progress', label: msg('Progress'), icon: <ChartLineArt /> },
  { id: 'report', label: msg('Report'), icon: <ReportArt /> },
  { id: 'messages', label: msg('Messages'), icon: <EnvelopeArt /> },
  { id: 'settings', label: msg('Settings'), icon: <GearArt /> },
];

const Switch = ({ label, hint, checked, onChange }) => (
  <label className="flex items-center justify-between gap-4 cursor-pointer">
    <span>
      <span className="block text-sm font-bold text-slate-700">{label}</span>
      <span className="block text-xs text-slate-500 font-medium">{hint}</span>
    </span>
    <input type="checkbox" role="switch" className="sr-only peer" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    <span aria-hidden="true" className="relative shrink-0 w-12 h-7 rounded-full bg-slate-200 transition-colors peer-checked:bg-blue-600 peer-focus-visible:ring-4 peer-focus-visible:ring-blue-200 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:h-6 after:w-6 after:rounded-full after:bg-white after:shadow-sm after:transition-transform peer-checked:after:translate-x-5" />
  </label>
);

const ChildDashboard = ({ child, onClose }) => {
  const tr = useT();
  const db = getFirestore(app);
  const [currentView, setCurrentView] = useState('details');
  const [activeTab, setActiveTab] = useState('progress');
  const [childData, setChildData] = useState(child);
  const [loading, setLoading] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const [username, setUsername] = useState(child?.username || '');
  const [usernameStatus, setUsernameStatus] = useState({ status: 'idle', message: '' });
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  // Bumped on each password change, so a revealed old one is cleared.
  const [passwordVersion, setPasswordVersion] = useState(0);
  const [loginEnabled, setLoginEnabled] = useState(child?.loginEnabled ?? true);
  const [professorCharacter, setProfessorCharacter] = useState(child?.professorCharacter || 'owl');
  const [timeAlertsEnabled, setTimeAlertsEnabled] = useState(child?.timeAlertsEnabled ?? true);
  const [timeLimitsEnabled, setTimeLimitsEnabled] = useState(child?.timeLimits?.enabled ?? false);
  const [dailyMinutes, setDailyMinutes] = useState(child?.timeLimits?.dailyMinutes ?? 60);
  const [weeklyMinutes, setWeeklyMinutes] = useState(child?.timeLimits?.weeklyMinutes ?? 300);
  const [scheduleEnabled, setScheduleEnabled] = useState(child?.learningSchedule?.enabled ?? false);
  const [scheduleDays, setScheduleDays] = useState(child?.learningSchedule?.days ?? [0, 1, 2, 3, 4, 5, 6]);
  const [startTime, setStartTime] = useState(child?.learningSchedule?.startTime ?? '08:00');
  const [endTime, setEndTime] = useState(child?.learningSchedule?.endTime ?? '19:00');
  const [sequentialProgression, setSequentialProgression] = useState(child?.sequentialProgression !== false);
  // Left unset until the parent touches it, so the age default keeps applying.
  const [autoRead, setAutoRead] = useState(child?.autoRead);

  const router = useRouter();
  const learner = useLearnerData(child?.parentUid, child?.id);

  const debouncedCheckUsernameAvailabilityRef = useRef(
    debounce(async (name, currentChild) => {
      if (!name || (currentChild && name === currentChild.username)) {
        setUsernameStatus({ status: 'idle', message: '' });
        return;
      }
      setUsernameStatus({ status: 'checking', message: msg('Checking...') });
      const usernameDocRef = doc(db, 'child_usernames', name);
      const usernameDoc = await getDoc(usernameDocRef);
      setUsernameStatus(
        usernameDoc.exists() && usernameDoc.data().childId !== currentChild?.id
          ? { status: 'taken', message: msg('Username is already taken.') }
          : { status: 'available', message: msg('Username is available!') }
      );
    }, 500)
  );

  useEffect(() => {
    setChildData(child);
    setUsername(child?.username || '');
    setLoginEnabled(child?.loginEnabled ?? true);
    setProfessorCharacter(child?.professorCharacter || 'owl');
    setTimeAlertsEnabled(child?.timeAlertsEnabled ?? true);
    setAutoRead(child?.autoRead);
    setTimeLimitsEnabled(child?.timeLimits?.enabled ?? false);
    setDailyMinutes(child?.timeLimits?.dailyMinutes ?? 60);
    setWeeklyMinutes(child?.timeLimits?.weeklyMinutes ?? 300);
    setScheduleEnabled(child?.learningSchedule?.enabled ?? false);
    setScheduleDays(child?.learningSchedule?.days ?? [0, 1, 2, 3, 4, 5, 6]);
    setStartTime(child?.learningSchedule?.startTime ?? '08:00');
    setEndTime(child?.learningSchedule?.endTime ?? '19:00');
    setCurrentView('details');
    setActiveTab('progress');
  }, [child]);

  useEffect(() => {
    const debounced = debouncedCheckUsernameAvailabilityRef.current;
    debounced(username, child);
    return () => { debounced.cancel(); };
  }, [username, child]);

  // Real-time synchronization for child data
  useEffect(() => {
    if (!child?.id || !child?.parentUid) return;

    const childDocRef = doc(db, "users", child.parentUid, "children", child.id);
    const unsubscribe = onSnapshot(childDocRef, (doc) => {
      if (doc.exists()) {
        const freshData = { id: doc.id, ...doc.data(), parentUid: child.parentUid };
        setChildData(prev => ({ ...prev, ...freshData }));
      }
    }, (error) => {
      console.error("Error listening to child updates:", error);
    });

    return () => unsubscribe();
  }, [child?.id, child?.parentUid, db]);

  const handleDeleteClick = async () => {
    if (!confirm(tr("Are you sure you want to deactivate {name}'s account? This action cannot be undone.", { name: childData.name }))) return;
    setLoading(true);
    try {
      const childDocRef = doc(db, "users", childData.parentUid, "children", childData.id);
      const usernameDocRef = doc(db, "child_usernames", childData.username);
      await runTransaction(db, async (t) => {
        t.delete(childDocRef);
        t.delete(usernameDocRef);
      });
      setSaveStatus('success');
      setErrorMessage(msg('Child account deactivated successfully!'));
      onClose();
    } catch (error) {
      console.error("Error deleting child account:", error);
      setSaveStatus('error');
      setErrorMessage(error.message || msg('Failed to deactivate account.'));
    } finally {
      setLoading(false);
      setTimeout(() => setSaveStatus(null), 3000);
    }
  };

  const handleCancel = () => setCurrentView('details');
  const handleSaveSuccess = (updatedChild) => {
    setChildData(updatedChild);
    setCurrentView('details');
    setSaveStatus('success');
    setErrorMessage(msg('Child profile updated successfully!'));
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const handleToggleLogin = async (newStatus) => {
    setLoginEnabled(newStatus);
    try {
      const childDocRef = doc(db, "users", childData.parentUid, "children", childData.id);
      await updateDoc(childDocRef, { loginEnabled: newStatus });
      const updatedData = { ...childData, loginEnabled: newStatus };
      setChildData(updatedData);
      sessionStorage.setItem('childUser', JSON.stringify(updatedData));
      setSaveStatus('success');
      setErrorMessage(msg('Login status updated successfully!'));
    } catch (error) {
      console.error("Failed to update login status:", error);
      setLoginEnabled(!newStatus);
      setSaveStatus('error');
      setErrorMessage(tr('Failed to update login status: {error}', { error: error.message }));
    } finally {
      setTimeout(() => setSaveStatus(null), 3000);
    }
  };

  const handleSettingsSave = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setSaveStatus('error');
      setErrorMessage(msg('New passwords do not match.'));
      setTimeout(() => setSaveStatus(null), 3000);
      return;
    }
    if (usernameStatus.status === 'taken') {
      setSaveStatus('error');
      setErrorMessage(msg('Username is already taken.'));
      setTimeout(() => setSaveStatus(null), 3000);
      return;
    }
    if (scheduleEnabled && (!scheduleDays.length || !startTime || !endTime || endTime <= startTime)) {
      setSaveStatus('error');
      setErrorMessage(msg('Learning hours need at least one day and an end time later than the start time.'));
      setTimeout(() => setSaveStatus(null), 4000);
      return;
    }
    setLoading(true);
    setSaveStatus(null);
    try {
      const childDocRef = doc(db, "users", childData.parentUid, "children", childData.id);
      const updates = {
        username, loginEnabled, professorCharacter, timeAlertsEnabled,
        sequentialProgression,
        timeLimits: {
          enabled: timeLimitsEnabled,
          dailyMinutes: Number(dailyMinutes) || 0,
          weeklyMinutes: Number(weeklyMinutes) || 0,
        },
        learningSchedule: { enabled: scheduleEnabled, days: scheduleDays, startTime, endTime },
      };
      if (autoRead !== undefined) updates.autoRead = autoRead;
      if (username !== childData.username) {
        await renameChild(db, {
          parentUid: childData.parentUid, childId: childData.id, childRef: childDocRef,
          from: childData.username, to: username, updates,
        });
      } else {
        await updateDoc(childDocRef, updates);
      }
      setChildData({ ...childData, ...updates });
      if (newPassword.trim()) {
        await postJson('/api/child-password', { action: 'set', childId: childData.id, password: newPassword });
        setPasswordVersion((v) => v + 1);
      }
      setSaveStatus('success');
      setErrorMessage(msg('Settings updated successfully!'));
      setNewPassword('');
      setConfirmPassword('');
    } catch (error) {
      console.error("Error updating settings:", error);
      setSaveStatus('error');
      setErrorMessage(error.message || msg('Failed to update settings.'));
    } finally {
      setLoading(false);
      setTimeout(() => setSaveStatus(null), 3000);
    }
  };

  const startLearning = () => {
    // As on the dashboard: a sibling's saved session must not outrank this one.
    localStorage.removeItem('childUser');
    sessionStorage.setItem('childUser', JSON.stringify(childData));
    router.push('/learning-zone');
  };

  if (loading) return <SkeletonLoader />;
  if (!childData) return <div>{tr("No Child Data Available")}</div>;

  const inputCls = "w-full bg-white border-2 border-slate-100 text-slate-800 text-sm font-medium rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all placeholder:text-slate-400";

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-white">
      {/* Floating notification */}
      <AnimatePresence>
        {saveStatus && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-2xl shadow-xl border text-sm font-bold ${saveStatus === 'error'
              ? "bg-rose-50 border-rose-200 text-rose-600"
              : "bg-emerald-50 border-emerald-200 text-emerald-600"
              }`}
          >
            {saveStatus === 'error' ? <FaTimes /> : <FaCheck />} {tr(errorMessage)}
          </motion.div>
        )}
      </AnimatePresence>

      {currentView === 'details' ? (
        <div className="max-w-6xl mx-auto px-4 py-8 sm:py-10">

          {/* ── Top Bar ── */}
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={onClose}
              className="flex items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors font-bold text-sm"
            >
              <FaArrowLeft />{' '}{tr("Back to Dashboard")}
            </button>
            <button
              onClick={() => setCurrentView('edit')}
              className="flex items-center gap-2 px-5 py-2.5 bg-white border-2 border-slate-100 text-slate-500 text-xs font-black uppercase tracking-widest rounded-xl hover:border-blue-200 hover:text-blue-600 transition-all shadow-sm"
            >
              <PencilArt />{' '}{tr("Edit Profile")}
            </button>
          </div>

          {/* ── Profile Hero ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[2rem] shadow-xl shadow-blue-100/30 border border-slate-100 p-8 sm:p-10 mb-8 overflow-hidden relative"
          >
            {/* Decorative background circles */}
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full opacity-40 pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gradient-to-br from-violet-100 to-blue-100 rounded-full opacity-30 pointer-events-none" />

            <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-6">
              {/* Avatar */}
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-[1.5rem] bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-blue-200/50 overflow-hidden flex-shrink-0">
                <CustomAvatar child={childData} />
              </div>

              {/* Info */}
              <div className="text-center sm:text-left flex-grow">
                <h1 className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight mb-1">{childData.name}</h1>
                <p className="text-slate-500 font-bold text-sm">
                  {tr("Age")}{' '}{childData.age} • {gradeLabel(tr, childData.grade)} • @{childData.username}
                </p>
                {!loginEnabled && (
                  <p className="mt-2 inline-block rounded-md bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-600">{tr("Login paused")}</p>
                )}

              </div>

              {/* Launch Button */}
              <div className="flex-shrink-0">
                <button
                  onClick={startLearning}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-black text-xs uppercase tracking-widest rounded-xl shadow-lg shadow-blue-200/50 hover:shadow-blue-300/60 hover:scale-[1.02] transition-all"
                >
                  <FaSignInAlt />{' '}{tr("Start Learning")}
                </button>
              </div>
            </div>
          </motion.div>

          {/* ── Tab Navigation ── */}
          <div className="grid grid-cols-4 gap-1.5 mb-6 sm:flex">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                aria-current={activeTab === tab.id ? "page" : undefined}
                className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 min-h-12 px-1 sm:px-5 py-2 sm:py-3 rounded-xl text-[11px] sm:text-xs font-black sm:uppercase sm:tracking-widest whitespace-nowrap transition-all border-2 ${activeTab === tab.id
                  ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200/40"
                  : "bg-white text-slate-400 border-slate-100 hover:border-blue-100 hover:text-blue-500"
                  }`}
              >
                {tab.icon} {tr(tab.label)}
              </button>
            ))}
          </div>

          {/* ── Tab Content ── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              {(activeTab === 'progress' || activeTab === 'report') && (
                learner.loading ? (
                  <div role="status" aria-label={tr("Loading")} className="flex justify-center p-12"><FaSpinner className="animate-spin text-2xl text-blue-500" /></div>
                ) : learner.error ? (
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
                    <p className="mb-3 text-sm font-bold text-slate-700">{learner.error}</p>
                    <button type="button" onClick={learner.reload} className="min-h-11 rounded-xl bg-blue-600 px-5 text-sm font-bold text-white">{tr("Try again")}</button>
                  </div>
                ) : activeTab === 'progress' ? (
                  <ProgressTracker child={childData} data={learner} onOpenReport={() => setActiveTab('report')} />
                ) : (
                  <div className="space-y-4">
                    <div className="flex justify-end">
                      <Link href={`/analytics/${childData.id}`} className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-slate-200 bg-white px-4 text-sm font-bold text-slate-700 hover:border-blue-300 hover:text-blue-700">
                        <FaPrint aria-hidden />{' '}{tr("Print or save as PDF")}
                      </Link>
                    </div>
                    <LearnerReport parentUid={childData.parentUid} data={learner} />
                  </div>
                )
              )}

              {activeTab === 'messages' && (
                <MessageThread parentUid={childData.parentUid} childId={childData.id} as="parent" otherName={childData.name} />
              )}

              {/* SETTINGS TAB */}
              {activeTab === 'settings' && (
                <form onSubmit={handleSettingsSave} className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100">
                    <Switch
                      label={tr("Read aloud automatically")}
                      hint={tr('Lessons and questions are spoken as they open, with each word highlighted. {name} can always tap the speaker.', { name: childData.name })}
                      checked={autoRead ?? autoReadByDefault(childData.grade)}
                      onChange={setAutoRead}
                    />
                  </div>

                  {/* Screen Time Limits */}
                  <div className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <ClockArt className="text-blue-500" />{' '}{tr("Screen Time Limits")}
                      </h3>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={timeLimitsEnabled}
                          onChange={(e) => setTimeLimitsEnabled(e.target.checked)}
                        />
                        <div className="w-12 h-7 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-200 after:border after:rounded-full after:h-6 after:w-6 after:transition-all after:shadow-sm peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                    <p className="text-xs text-slate-400 font-medium mb-5">
                      {tr("Once a limit is reached,")}{' '}{childData.name}{' '}{tr("is blocked from starting anything new in the Student Zone until you grant more time (they can ask for it right from the block screen).")}
                    </p>
                    <div className={`grid grid-cols-1 sm:grid-cols-2 gap-5 transition-opacity ${timeLimitsEnabled ? '' : 'opacity-40 pointer-events-none'}`}>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 mb-2">{tr("Daily limit (minutes)")}</label>
                        <input
                          type="number"
                          min="0"
                          value={dailyMinutes}
                          onChange={(e) => setDailyMinutes(e.target.value)}
                          className={inputCls}
                        />
                        <p className="text-[10px] text-slate-400 font-medium mt-1.5">{tr("0 = no daily cap")}</p>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 mb-2">{tr("Weekly limit (minutes)")}</label>
                        <input
                          type="number"
                          min="0"
                          value={weeklyMinutes}
                          onChange={(e) => setWeeklyMinutes(e.target.value)}
                          className={inputCls}
                        />
                        <p className="text-[10px] text-slate-400 font-medium mt-1.5">{tr("0 = no weekly cap")}</p>
                      </div>
                    </div>
                  </div>

                  {/* Login Credentials */}
                  <div className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-5 flex items-center gap-2">
                      <KeyArt className="text-amber-500" />{' '}{tr("Login Credentials")}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 mb-2">{tr("Username")}</label>
                        <input
                          type="text"
                          value={username}
                          autoCapitalize="none"
                          spellCheck={false}
                          onChange={(e) => setUsername(cleanUsername(e.target.value))}
                          className={inputCls}
                          required
                        />
                        {usernameStatus.status !== 'idle' && (
                          <p className={`text-xs mt-2 font-bold ${usernameStatus.status === 'available' ? 'text-emerald-500' : usernameStatus.status === 'taken' ? 'text-rose-500' : 'text-slate-400'
                            }`}>
                            {tr(usernameStatus.message)}
                          </p>
                        )}
                      </div>
                      <div>
                        <p className="block text-xs font-bold text-slate-500 mb-2">{tr("Current Password")}</p>
                        <ChildPassword key={`${childData.id}-${passwordVersion}`} childId={childData.id} name={childData.name} />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 mb-2">{tr("New Password")}</label>
                        <input
                          type="password"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder={tr("Leave blank to keep current")}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 mb-2">{tr("Confirm New Password")}</label>
                        <input
                          type="password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder={tr("Confirm new password")}
                          className={inputCls}
                        />
                      </div>
                    </div>

                    <div className="mt-6 pt-5 border-t border-slate-100">
                      <Switch label={tr("Child login")} hint={tr("Allow sign in to the Student Zone")} checked={loginEnabled} onChange={handleToggleLogin} />
                    </div>
                  </div>

                  <details className="group rounded-2xl border border-slate-200 bg-slate-50/60">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl p-5 text-sm font-black text-slate-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200 [&::-webkit-details-marker]:hidden">
                      <span>
                        {tr("Advanced settings")}
                        <span className="block text-xs font-medium text-slate-500">{tr("Learning hours, level order, exam alerts, professor, deactivate")}</span>
                      </span>
                      <FaChevronDown className="shrink-0 transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="space-y-6 p-3 pt-0 sm:p-5 sm:pt-0">
                  {/* Learning Hours */}
                  <div className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <ClockArt className="text-emerald-500" />{' '}{tr("Learning Hours")}
                      </h3>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          aria-label={tr("Enable learning hours")}
                          className="sr-only peer"
                          checked={scheduleEnabled}
                          onChange={(e) => setScheduleEnabled(e.target.checked)}
                        />
                        <div className="w-12 h-7 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-200 after:border after:rounded-full after:h-6 after:w-6 after:transition-all after:shadow-sm peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                    <p className="text-xs text-slate-400 font-medium mb-5">
                      {tr("Choose when")}{' '}{childData.name}{' '}{tr("can learn and play, using the clock on their device. Changes apply the next time the Student Zone is opened or reloaded.")}
                    </p>
                    <div className={`space-y-5 transition-opacity ${scheduleEnabled ? '' : 'opacity-40 pointer-events-none'}`}>
                      <div className="flex flex-wrap gap-2">
                        {[msg('Sun'), msg('Mon'), msg('Tue'), msg('Wed'), msg('Thu'), msg('Fri'), msg('Sat')].map((label, day) => (
                          <button
                            key={label}
                            type="button"
                            aria-pressed={scheduleDays.includes(day)}
                            onClick={() => setScheduleDays((days) => days.includes(day) ? days.filter((d) => d !== day) : [...days, day].sort())}
                            className={`px-4 py-2 rounded-xl border-2 text-xs font-black transition-all ${scheduleDays.includes(day)
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-600'
                              : 'border-slate-100 bg-white text-slate-400'
                              }`}
                          >
                            {tr(label)}
                          </button>
                        ))}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <label className="block text-xs font-bold text-slate-500">
                          {tr("From")}
                          <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className={`${inputCls} mt-2`} />
                        </label>
                        <label className="block text-xs font-bold text-slate-500">
                          {tr("Until")}
                          <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} className={`${inputCls} mt-2`} />
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Learning Path */}
                  <div className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <TasksArt className="text-violet-500" />{' '}{tr("Learning Path")}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-400 font-medium mb-5">
                      {tr("Choose how")}{' '}{childData.name}{' '}{tr("moves through levels in each subject.")}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setSequentialProgression(true)}
                        className={`text-left p-4 rounded-xl border-2 transition-all ${sequentialProgression
                          ? 'border-violet-500 bg-violet-50/50'
                          : 'border-slate-100 bg-white hover:border-violet-200'
                          }`}
                      >
                        <p className={`text-sm font-black mb-1 ${sequentialProgression ? 'text-violet-600' : 'text-slate-700'}`}>{tr("Finish to Unlock")}</p>
                        <p className="text-xs text-slate-400 font-medium">{tr("Must complete a level before the next one opens")}</p>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSequentialProgression(false)}
                        className={`text-left p-4 rounded-xl border-2 transition-all ${!sequentialProgression
                          ? 'border-violet-500 bg-violet-50/50'
                          : 'border-slate-100 bg-white hover:border-violet-200'
                          }`}
                      >
                        <p className={`text-sm font-black mb-1 ${!sequentialProgression ? 'text-violet-600' : 'text-slate-700'}`}>{tr("Free Access")}</p>
                        <p className="text-xs text-slate-400 font-medium">{tr("Any level can be played, in any order")}</p>
                      </button>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100">
                    <Switch label={tr("Exam time alerts")} hint={tr("The professor warns when time is low")} checked={timeAlertsEnabled} onChange={setTimeAlertsEnabled} />
                  </div>

                  {/* Professor Customization */}
                  <div className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-5 flex items-center gap-2">
                      <TeacherArt className="text-indigo-500" />{' '}{tr("Professor Companion")}
                    </h3>
                    <p className="text-sm text-slate-500 mb-6">{tr("Choose a character to guide your child through their learning journey.")}</p>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {[
                        { id: 'owl', name: 'Professor Owl', img: '/images/professor-owl.png', color: 'from-blue-500 to-indigo-600', scale: 1 },
                        // scale compensates for the source artwork: the panda
                        // sits with more empty padding around it on its canvas
                        // than the owl, so it renders visibly smaller at the
                        // same thumbnail size unless scaled up to match.
                        { id: 'panda', name: 'Smart Panda', img: '/images/smart-panda.png', color: 'from-emerald-500 to-teal-600', scale: 1.22 },
                      ].map((prof) => (
                        <button
                          key={prof.id}
                          type="button"
                          onClick={() => setProfessorCharacter(prof.id)}
                          className={`relative group p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${professorCharacter === prof.id
                            ? 'border-indigo-500 bg-indigo-50/50'
                            : 'border-slate-100 bg-white hover:border-indigo-200'
                            }`}
                        >
                          <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${prof.color} p-1 shadow-md group-hover:scale-110 transition-transform`}>
                            <div className="w-full h-full bg-white rounded-full overflow-hidden relative">
                              <Image src={prof.img} alt={prof.name} fill className="object-contain p-1" style={{ transform: `scale(${prof.scale})` }} />
                            </div>
                          </div>
                          <span className={`text-[10px] font-black uppercase tracking-widest ${professorCharacter === prof.id ? 'text-indigo-600' : 'text-slate-400'}`}>
                            {prof.name}
                          </span>
                          {professorCharacter === prof.id && (
                            <div className="absolute -top-2 -right-2 bg-indigo-500 text-white rounded-full p-1 text-[10px] shadow-lg">
                              <FaCheck />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Danger Zone */}
                  <div className="bg-white rounded-2xl p-7 shadow-sm border-2 border-rose-100">
                    <h3 className="text-xs font-black text-rose-400 uppercase tracking-widest mb-5 flex items-center gap-2">
                      <FaExclamationTriangle />{' '}{tr("Danger Zone")}
                    </h3>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-bold text-slate-700">{tr("Deactivate this account")}</p>
                        <p className="text-xs text-slate-400 font-medium">{tr("Once you deactivate this account, it cannot be undone.")}</p>
                      </div>
                      <button
                        type="button"
                        onClick={handleDeleteClick}
                        className="flex items-center gap-2 px-5 py-2.5 bg-rose-50 text-rose-600 font-black text-xs uppercase tracking-widest rounded-xl border-2 border-rose-200 hover:bg-rose-100 transition-all flex-shrink-0"
                      >
                        <FaExclamationTriangle />{' '}{tr("Deactivate")}
                      </button>
                    </div>
                  </div>
                    </div>
                  </details>

                    <div className="sticky bottom-4 z-10 flex justify-end">
                      <button
                        type="submit"
                        disabled={loading || usernameStatus.status === 'checking' || usernameStatus.status === 'taken'}
                        className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-black text-xs uppercase tracking-widest rounded-xl hover:bg-blue-700 transition-all disabled:opacity-40 shadow-lg shadow-blue-200/40"
                      >
                        {loading ? <FaSpinner className="animate-spin" /> : <FaCheck />}
                        {loading ? tr("Saving...") : tr("Save Changes")}
                      </button>
                    </div>
                </form>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      ) : (
        /* ── EDIT VIEW ── */
        <div className="max-w-4xl mx-auto px-4 py-8 sm:py-10">
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors font-bold text-sm"
            >
              <FaArrowLeft />{' '}{tr("Cancel")}
            </button>
            <h2 className="text-2xl font-black text-slate-800">{tr("Edit")}{' '}{childData.name}{tr("'s Profile")}</h2>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
            <AddChildForm childToEdit={childData} onClose={handleCancel} onSaveSuccess={handleSaveSuccess} />
          </div>
        </div>
      )}
    </div>
  );
};

export default ChildDashboard;
