"use client";
import React, { useState, useEffect, useCallback } from 'react';
import { mergeLevels } from '@/app/utils/levels';
import { loadGrade, findSubject } from '../utils/curriculum';
import { collection, doc, getDocs, query, where, serverTimestamp, collectionGroup } from 'firebase/firestore';
import { db } from '@/firebase/config';
import { WpArrowLeft, WpCopy, WpLightbulb, WpPlus, WpSave, WpTimes, WpTrash, WpThLarge, WpTrophy, WpBookOpen } from '@/app/components/ui/glyphs';
import InteractiveLesson from '../components/ui/InteractiveLesson';
import { useTeacher } from '@/context/TeacherContext';
import { useUnsavedChanges } from '@/context/UnsavedChangesContext';
import {
    ActivityEditor, MoveButtons, ACTIVITY_TYPES, newActivity, newId, questionProblem,
    field, labelText, button, plain, primary, danger,
} from './LessonEditors';
import { aiHeaders } from '@/app/utils/apiClient';
import SubjectArt from '@/app/components/ui/SubjectArt';

// ── Static metadata ──────────────────────────────────────────────
const ALL_GRADES = [{ id: 'grade-0', name: 'Preschool' }, ...Array.from({ length: 10 }, (_, i) => ({ id: `grade-${i + 1}`, name: `Grade ${i + 1}` }))];
const ALL_SUBJECTS = [
    { id: 'all', name: 'All Subjects', color: 'slate' },
    { id: 'English', name: 'English', color: 'blue' },
    { id: 'Math', name: 'Mathematics', color: 'orange' },
    { id: 'Science', name: 'Science', color: 'purple' },
    { id: 'Tamil', name: 'Tamil', color: 'emerald' },
    { id: 'Computer Science', name: 'Computer Science', color: 'cyan' },
    { id: 'Coding', name: 'Coding', color: 'violet' },
    { id: 'Life Skills', name: 'Life Skills', color: 'teal' },
    { id: 'Early Learning', name: 'Early Learning', color: 'pink' },
];


const BADGE_OPTIONS = ['⭐', '🏆', '💎', '🎨', '🚀', '🌈', '🧩', '📚', '🖋️', '🔬', '🔢', '🌍', '🦁', '🍎'];

const EMPTY_LEVEL = {
    levelId: '',
    levelName: '',
    moduleName: 'Basics',
    isLocked: false,
    xpReward: 50,
    tasks: [],
    description: '',
    badgeEmoji: '⭐',
    researchContext: '',
    status: 'draft', // draft, pending, approved
    createdBy: '',
};

// Saved `order` wins; older lessons without it keep their numbered order.
const position = (level) => level.order ?? ((parseInt(level.levelId?.split('-').pop(), 10) || 0) - 1);
const byPosition = (a, b) => position(a) - position(b);

// Blank answer boxes would show to pupils as empty buttons.
const tidyTasks = (tasks = []) => tasks.map((t) => (!t.questions ? t : {
    ...t,
    questions: t.questions.map((q) => (q.options ? { ...q, options: q.options.filter((o) => String(o).trim() !== '') } : q)),
}));

function TeacherAdminPageContent() {
    const { teacherProfile, isCurriculumAdmin, assignments } = useTeacher();

    const [showAllContents, setShowAllContents] = useState(isCurriculumAdmin || false);

    // Sync admin status to showAllContents
    useEffect(() => {
        if (isCurriculumAdmin) {
            setShowAllContents(true);
        }
    }, [isCurriculumAdmin]);

    // Filter Grades based on assignments
    const GRADES = showAllContents ? ALL_GRADES : ALL_GRADES.filter(g =>
        assignments.some(a => a.grade === 'all' || a.grade === g.id)
    );

    const [selectedGrade, setSelectedGrade] = useState(null);

    // Dynamic SUBJECTS based on selected grade
    const getAvailableSubjects = useCallback((gradeId) => {
        if (!gradeId) return [];

        // Filter out 'all' subject for selection UI
        const baseSubjects = ALL_SUBJECTS.filter(s => s.id !== 'all');

        if (showAllContents || isCurriculumAdmin) return baseSubjects;

        const availableSubIds = assignments
            .filter(a => a.grade === 'all' || a.grade === gradeId)
            .map(a => a.subject);

        if (availableSubIds.includes('all')) return baseSubjects;
        return baseSubjects.filter(s => availableSubIds.includes(s.id));
    }, [assignments, showAllContents, isCurriculumAdmin]);

    const AVAILABLE_SUBJECTS = getAvailableSubjects(selectedGrade);
    const [selectedSubject, setSelectedSubject] = useState(null);

    // Initial selections if not set - ONLY if there is exactly one choice
    useEffect(() => {
        if (!selectedGrade && GRADES.length === 1) {
            setSelectedGrade(GRADES[0].id);
        }
    }, [GRADES, selectedGrade]);

    useEffect(() => {
        const subjects = getAvailableSubjects(selectedGrade);
        if (selectedGrade && subjects.length === 1 && (!selectedSubject || !subjects.find(s => s.id === selectedSubject))) {
            setSelectedSubject(subjects[0].id);
        }
    }, [selectedGrade, selectedSubject, assignments, getAvailableSubjects]);

    const [levels, setLevels] = useState([]);
    const [loading, setLoading] = useState(false);
    const [saveStatus, setSaveStatus] = useState(null);
    const [expandedLevel, setExpandedLevel] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [previewTask, setPreviewTask] = useState(null);
    const [copilotData, setCopilotData] = useState(null);
    const [showIdeas, setShowIdeas] = useState(false);
    const [removedIds, setRemovedIds] = useState([]); // saved lessons deleted since the last save
    const [completionStats, setCompletionStats] = useState({
        totalCompletions: 0,
        averageScore: 0,
        taskBreakdown: {}
    });

    // ── Unsaved-changes protection ────────────────────────────────────────
    // Snapshot of `levels` as last loaded/saved, so we can detect edits and
    // warn a teacher before they're silently discarded by switching
    // grade/subject, closing the tab, or navigating to another page.
    const [savedSnapshot, setSavedSnapshot] = useState(null);
    const isDirty = savedSnapshot !== null && JSON.stringify(levels) !== savedSnapshot;
    const { setIsDirty } = useUnsavedChanges();

    useEffect(() => { setIsDirty(isDirty); }, [isDirty, setIsDirty]);
    useEffect(() => () => setIsDirty(false), [setIsDirty]); // clear on unmount

    useEffect(() => {
        const handler = (e) => {
            if (!isDirty) return;
            e.preventDefault();
            e.returnValue = '';
        };
        window.addEventListener('beforeunload', handler);
        return () => window.removeEventListener('beforeunload', handler);
    }, [isDirty]);

    const confirmDiscardIfDirty = useCallback(() => {
        if (!isDirty) return true;
        return window.confirm("Your changes are not saved and will be lost. Leave anyway?");
    }, [isDirty]);

    const isAssigned = useCallback((gradeId, subjectId) => {
        if (!gradeId || !subjectId) return false;
        const g = gradeId.toLowerCase();
        const s = subjectId.toLowerCase();
        return assignments.some(a => {
            const assignmentGrade = (a.grade || '').toLowerCase();
            const assignmentSubject = (a.subject || '').toLowerCase();
            return (assignmentGrade === 'all' || assignmentGrade === g) &&
                (assignmentSubject === 'all' || assignmentSubject === s);
        });
    }, [assignments]);

    // Moderation Helper: Can this specific user edit this specific item?
    const canManageItem = useCallback((item) => {
        if (isCurriculumAdmin) return true; // Admins can moderate everything
        if (!item) return false;

        // Regular teachers can only edit their own content
        const isOwner = item.createdBy === teacherProfile?.email;
        const isLegacy = !item.createdBy; // Content with no owner is manageable by assigned teachers

        return isOwner || (isLegacy && isAssigned(selectedGrade, selectedSubject));
    }, [isCurriculumAdmin, teacherProfile?.email, isAssigned, selectedGrade, selectedSubject]);

    const canEdit = isCurriculumAdmin || isAssigned(selectedGrade, selectedSubject);

    const getFullSubjectId = useCallback(() => {
        if (!selectedGrade || !selectedSubject) return '';
        // Use lowercase, no spaces, for consistency with db.json subjectIds
        // (e.g. "Computer Science" -> "computerscience", matching computerscience-1 etc.)
        return `${selectedSubject.toLowerCase().replace(/\s+/g, '')}-${selectedGrade.replace('grade-', '')}`;
    }, [selectedGrade, selectedSubject]);

    const refreshLevels = useCallback(async () => {
        if (!selectedGrade || !selectedSubject) return;
        setLoading(true);
        const fullSubjectId = getFullSubjectId();
        try {
            const qRef = collection(db, 'levels');
            const snap = await getDocs(query(qRef, where('gradeId', '==', selectedGrade), where('subjectId', '==', fullSubjectId)));
            let data = snap.docs.map(doc => ({ ...doc.data(), _docId: doc.id }));

            // The same list children see: the built-in levels plus anything saved.
            const builtIn = findSubject(await loadGrade(selectedGrade), fullSubjectId);
            const sorted = mergeLevels(builtIn?.levels, data);
            setLevels(sorted);
            setSavedSnapshot(JSON.stringify(sorted));
        } catch (e) {
            console.error("Firestore sync failed, falling back to local:", e);
            // Fallback to local data on permission error or network failure
            const gData = await loadGrade(selectedGrade).catch(() => {
                alert("The lessons did not load. Check your internet and try again.");
                return null;
            });
            const sub = findSubject(gData, fullSubjectId);
            if (sub?.levels) {
                const sorted = [...sub.levels].sort(byPosition);
                setLevels(sorted);
                setSavedSnapshot(JSON.stringify(sorted));
            }
        } finally {
            setLoading(false);
        }
    }, [selectedGrade, selectedSubject, getFullSubjectId]);

    useEffect(() => { refreshLevels(); }, [refreshLevels]);

    const toggleIdeas = async () => {
        setShowIdeas(!showIdeas);
        if (showIdeas || copilotData) return;
        try {
            const res = await fetch('/api/sync-research', {
                method: 'POST',
                headers: await aiHeaders(),
                body: JSON.stringify({ gradeId: selectedGrade, subjectId: selectedSubject })
            });
            setCopilotData((await res.json()).suggestedLevels || []);
        } catch (e) {
            console.error("Lesson ideas failed", e);
            setCopilotData([]);
        }
    };

    const fetchCompletionStats = useCallback(async () => {
        if (!selectedGrade || !selectedSubject) return;
        try {
            const fullSubjectId = getFullSubjectId();
            // Fetch real task history to show progress in curriculum builder
            const historySnap = await getDocs(collectionGroup(db, 'taskHistory'));
            let count = 0;
            let totalS = 0;
            const breakdown = {};

            const historyDocs = historySnap.docs;

            historyDocs.forEach(doc => {
                const data = doc.data();
                const taskId = data.taskId || '';
                const rawSubject = data.subjectId;

                // Identify Subject/Module
                let module = '';
                if (rawSubject && rawSubject !== 'unknown_subject') {
                    module = rawSubject.toLowerCase();
                } else if (taskId.startsWith('english')) module = 'english';
                else if (taskId.startsWith('math')) module = 'math';
                else if (taskId.startsWith('science')) module = 'science';
                else if (taskId.startsWith('tamil')) module = 'tamil';

                // Identify Grade
                const gradeMatch = taskId.match(/grade-?(\d+)/i) || (data.levelId || '').match(/grade-?(\d+)/i);
                const grade = gradeMatch ? `grade-${gradeMatch[1]}` : '';

                if (module === selectedSubject.toLowerCase().replace(/\s+/g, '') && grade === selectedGrade) {
                    count++;
                    totalS += parseFloat(data.score) || 0;
                    breakdown[taskId] = (breakdown[taskId] || 0) + 1;
                }
            });

            setCompletionStats({
                totalCompletions: count,
                averageScore: count > 0 ? Math.round(totalS / count) : 0,
                taskBreakdown: breakdown
            });
        } catch (e) {
            console.error("Failed to fetch completion stats:", e);
        }
    }, [selectedGrade, selectedSubject, getFullSubjectId]);

    useEffect(() => {
        if (selectedGrade && selectedSubject) {
            setCopilotData(null);
            setLevels([]);
            setSavedSnapshot(null);
            setShowIdeas(false);
            setRemovedIds([]);
            setExpandedLevel(null);
            refreshLevels();
            fetchCompletionStats();
        }
    }, [selectedGrade, selectedSubject, refreshLevels, fetchCompletionStats]);

    const saveAll = async () => {
        const unfinished = levels.flatMap((l) => (l.tasks || []).flatMap((t) => (t.type === 'lesson' ? [] : (t.questions || []).map((q, i) => {
            const problem = questionProblem(q);
            return problem ? `${l.levelName} → ${t.taskName} → question ${i + 1}: ${problem}` : null;
        })))).filter(Boolean);
        if (unfinished.length && !window.confirm(`Some questions are not finished:\n\n${unfinished.slice(0, 8).join('\n')}${unfinished.length > 8 ? `\n...and ${unfinished.length - 8} more` : ''}\n\nSave anyway?`)) return;
        setSaveStatus('saving');
        const fullSubjectId = getFullSubjectId();
        const { writeBatch } = await import('firebase/firestore');
        const batch = writeBatch(db);

        try {
            console.log(`[Save] Processing ${levels.length} levels for ${selectedGrade} ${fullSubjectId}...`);

            // 1. Update the subject-level metadata
            const subjectRef = doc(db, 'subjects', fullSubjectId);
            batch.set(subjectRef, {
                id: fullSubjectId,
                gradeId: selectedGrade,
                subjectName: selectedSubject,
                updatedAt: serverTimestamp(),
                managedBy: teacherProfile?.email || 'admin'
            }, { merge: true });

            // 2. Queue all levels for saving
            const written = new Set();
            for (const [order, level] of levels.entries()) {
                const { _docId, ...data } = level;
                // Compound ID to ensure uniqueness across grades/subjects
                const docId = `${selectedGrade}_${fullSubjectId}_${level.levelId}`;
                const levelRef = doc(db, 'levels', docId);

                written.add(docId);
                batch.set(levelRef, {
                    ...data,
                    tasks: tidyTasks(data.tasks),
                    order,
                    gradeId: selectedGrade,
                    subjectId: fullSubjectId,
                    updatedAt: serverTimestamp(),
                    createdBy: data.createdBy || teacherProfile?.email || 'admin',
                    status: data.status || 'approved'
                }, { merge: true });
            }

            removedIds.filter((id) => !written.has(id)).forEach((id) => batch.delete(doc(db, 'levels', id)));

            await batch.commit();
            setRemovedIds([]);
            console.log("[Save] Batch commit successful.");
            setSaveStatus('success');
            setSavedSnapshot(JSON.stringify(levels));
            setTimeout(() => setSaveStatus(null), 3000);
            refreshLevels();
        } catch (e) {
            console.error("[Save] Critical Batch Error:", e);
            setSaveStatus('error');
            setTimeout(() => setSaveStatus(null), 5000);
        }
    };

    const updateLevel = (index, updated) => setLevels(ls => ls.map((l, i) => i === index ? updated : l));

    const moveLevel = (index, step) => {
        const next = [...levels];
        [next[index], next[index + step]] = [next[index + step], next[index]];
        setLevels(next);
        setExpandedLevel(expandedLevel === index ? index + step : null);
    };

    // One past the highest number in use, so a new lesson never overwrites one.
    const nextLevelId = () => {
        const highest = Math.max(0, ...levels.map((l) => parseInt(l.levelId?.match(/-level-(\d+)$/)?.[1], 10) || 0));
        return `${getFullSubjectId()}-level-${highest + 1}`;
    };

    const appendLevel = (level) => {
        const newIdx = levels.length;
        setLevels([...levels, {
            ...EMPTY_LEVEL,
            createdBy: teacherProfile?.email,
            status: isCurriculumAdmin ? 'approved' : 'pending',
            ...level,
        }]);
        setExpandedLevel(newIdx);
        setTimeout(() => document.getElementById(`level-card-${newIdx}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    };

    const addLevel = () => appendLevel({ levelId: nextLevelId(), levelName: `Lesson ${levels.length + 1}` });

    const addFinalExam = () => {
        const levelId = `${getFullSubjectId()}-final-assessment`;
        if (levels.some((l) => l.levelId === levelId)) {
            alert("There is already a final test.");
            return;
        }
        appendLevel({ levelId, levelName: 'Final Test', moduleName: 'Exam Prep', badgeEmoji: '🏆', tasks: [{ ...newActivity('exam'), taskName: 'Final test', timeLimit: 600 }] });
    };

    const addIdea = (idea) => {
        appendLevel({
            levelId: nextLevelId(),
            levelName: idea.levelName,
            description: idea.description,
            researchContext: idea.researchContext,
            tasks: Array.from({ length: idea.taskCount }, (_, i) => ({ ...newActivity(ACTIVITY_TYPES[idea.taskType] ? idea.taskType : 'lesson'), taskName: `${idea.levelName} ${i + 1}` })),
        });
        setShowIdeas(false);
    };

    const removeLevel = (index) => {
        const level = levels[index];
        if (!window.confirm(`Delete "${level.levelName}" and everything in it? Children will lose it when you press Save.`)) return;
        if (level._docId) setRemovedIds((ids) => [...ids, level._docId]);
        setLevels(levels.filter((_, i) => i !== index));
        setExpandedLevel(null);
    };

    const seedFromLocal = async () => {
        if (levels.length && !confirm("Replace the lessons on this screen with our ready-made ones? Nothing changes for children until you press Save.")) return;
        const fullSubjectId = getFullSubjectId();
        let gData;
        try {
            gData = await loadGrade(selectedGrade);
        } catch {
            alert("The lessons did not load. Check your internet and try again.");
            return;
        }
        const sub = findSubject(gData, fullSubjectId);
        if (sub?.levels) {
            // Saved lessons that the ready-made set does not include are removed on Save.
            const kept = new Set(sub.levels.map((l) => l.levelId));
            setRemovedIds((ids) => [...ids, ...levels.filter((l) => l._docId && !kept.has(l.levelId)).map((l) => l._docId)]);
            setLevels(sub.levels.map((l, order) => ({ ...l, order })));
        } else {
            alert("There are no ready-made lessons for this class and subject yet.");
        }
    };

    const copyLevel = (level, index) => {
        const copy = JSON.parse(JSON.stringify(level));
        delete copy._docId;
        copy.levelId = nextLevelId();
        copy.levelName += ' (copy)';
        copy.createdBy = teacherProfile?.email;
        setLevels([...levels.slice(0, index + 1), copy, ...levels.slice(index + 1)]);
    };

    const gradeName = ALL_GRADES.find(g => g.id === selectedGrade)?.name;
    const subject = ALL_SUBJECTS.find(s => s.id === selectedSubject);
    const step = !selectedGrade ? 1 : !selectedSubject ? 2 : 3;
    const tile = 'flex min-h-[120px] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-slate-300 bg-white p-5 text-xl font-black text-slate-800 hover:border-blue-600 hover:bg-blue-50';
    const goBack = () => {
        if (step === 3) {
            if (!confirmDiscardIfDirty()) return;
            setSavedSnapshot(null);
            setLevels([]);
            // With only one subject it would be picked again at once, so go to the classes.
            if (AVAILABLE_SUBJECTS.length === 1) setSelectedGrade(null);
            setSelectedSubject(null);
        } else {
            setSelectedSubject(null);
            setSelectedGrade(null);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <header className="bg-white border-b-2 border-slate-200 pl-20 pr-4 py-4 md:px-8">
                <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-4">
                    <div className="mr-auto">
                        <h1 className="text-2xl font-black text-slate-900">My Lessons</h1>
                        <p className="text-base text-slate-600">
                            {step === 1 ? 'Step 1 of 3: choose a class' : step === 2 ? `Step 2 of 3: choose a subject for ${gradeName}` : `${gradeName} · ${subject?.name}`}
                        </p>
                    </div>
                    {isCurriculumAdmin && (
                        <button type="button" className={plain} onClick={() => setShowAllContents(!showAllContents)}>{showAllContents ? 'Show only my classes' : 'Show all classes'}</button>
                    )}
                    {step > 1 && <button type="button" className={plain} onClick={goBack}><WpArrowLeft /> Back</button>}
                </div>
            </header>

            <main className="mx-auto w-full max-w-4xl flex-1 p-4 md:p-8 space-y-6">
                {step === 1 && (
                    <section>
                        <h2 className="text-2xl font-black text-slate-900 mb-4">Which class?</h2>
                        {GRADES.length === 0 && (
                            <p className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-5 text-lg text-amber-900">
                                You have no classes yet. Please ask the WonderPupil team to add your classes (use “Help &amp; Messages” in the menu).
                            </p>
                        )}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {GRADES.map(grade => <button type="button" key={grade.id} onClick={() => setSelectedGrade(grade.id)} className={tile}>{grade.name}</button>)}
                        </div>
                    </section>
                )}

                {step === 2 && (
                    <section>
                        <h2 className="text-2xl font-black text-slate-900 mb-4">Which subject?</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {AVAILABLE_SUBJECTS.map(item => (
                                <button type="button" key={item.id} onClick={() => setSelectedSubject(item.id)} className={tile}>
                                    {item.id === 'all' ? <WpThLarge className="text-4xl text-wp-blue" /> : <SubjectArt subject={item.id} className="text-4xl text-wp-blue" />}{item.name}
                                </button>
                            ))}
                        </div>
                    </section>
                )}

                {step === 3 && (
                    <>
                        {!canEdit && (
                            <p className="rounded-2xl border-2 border-blue-200 bg-blue-50 p-4 text-lg text-blue-900">This is not one of your subjects. You can look, but you cannot change anything.</p>
                        )}

                        {completionStats.totalCompletions > 0 && (
                            <p className="text-lg text-slate-700">Children have finished activities here <strong>{completionStats.totalCompletions}</strong> times. Average score: <strong>{completionStats.averageScore}</strong>.</p>
                        )}

                        {levels.length > 8 && (
                            <label className={labelText}>Find a lesson
                                <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Type part of its name" className={field} />
                            </label>
                        )}

                        {loading && levels.length === 0 ? (
                            <p className="text-lg text-slate-500">Loading your lessons...</p>
                        ) : levels.length === 0 ? (
                            <p className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-8 text-center text-lg text-slate-600">There are no lessons here yet. Add one below.</p>
                        ) : (
                            <ol className="space-y-4">
                                {levels.map((level, index) => {
                                    if (searchQuery && !(level.levelName || '').toLowerCase().includes(searchQuery.toLowerCase())) return null;
                                    const open = expandedLevel === index;
                                    const mine = canManageItem(level);
                                    const tasks = level.tasks || [];
                                    const setTasks = (next) => updateLevel(index, { ...level, tasks: next });
                                    return (
                                        <li key={level._docId || level.levelId || index} id={`level-card-${index}`} className={`rounded-3xl border-2 bg-white p-5 ${open ? 'border-blue-600' : 'border-slate-200'}`}>
                                            <div className="flex flex-wrap items-center gap-3">
                                                <span className="text-4xl" aria-hidden="true">{level.badgeEmoji || '⭐'}</span>
                                                <div className="mr-auto min-w-0">
                                                    <h3 className="text-xl font-black text-slate-900 break-words">{level.levelName || 'No name yet'}</h3>
                                                    <p className="text-base text-slate-500">
                                                        {tasks.length} activit{tasks.length === 1 ? 'y' : 'ies'}
                                                        {level.isLocked && ' · Locked for children'}
                                                        {level.status === 'pending' && ' · Waiting to be checked'}
                                                    </p>
                                                </div>
                                                <button type="button" className={primary} aria-expanded={open} onClick={() => setExpandedLevel(open ? null : index)}>{open ? 'Close' : 'Open'}</button>
                                            </div>

                                            {open && (
                                                <div className="mt-5 space-y-5 border-t-2 border-slate-100 pt-5">
                                                    <label className={labelText}>Lesson name
                                                        <input disabled={!mine} value={level.levelName || ''} onChange={e => updateLevel(index, { ...level, levelName: e.target.value })} className={field} />
                                                    </label>

                                                    <div>
                                                        <h4 className="text-lg font-black text-slate-900 mb-3">Activities in this lesson</h4>
                                                        {tasks.length === 0 && <p className="text-lg text-slate-500 mb-3">Nothing here yet.</p>}
                                                        <ol className="space-y-3">
                                                            {tasks.map((t, ti) => (
                                                                <ActivityEditor
                                                                    key={t.taskId || ti}
                                                                    task={t}
                                                                    index={ti}
                                                                    count={tasks.length}
                                                                    canEdit={mine}
                                                                    completionCount={completionStats.taskBreakdown[t.taskId] || 0}
                                                                    onChange={next => setTasks(tasks.map((old, n) => (n === ti ? next : old)))}
                                                                    onRemove={() => window.confirm(`Delete "${t.taskName}"?`) && setTasks(tasks.filter((_, n) => n !== ti))}
                                                                    onCopy={() => setTasks([...tasks.slice(0, ti + 1), { ...JSON.parse(JSON.stringify(t)), taskId: newId(t.type), taskName: `${t.taskName} (copy)` }, ...tasks.slice(ti + 1)])}
                                                                    onMove={dir => { const next = [...tasks]; [next[ti], next[ti + dir]] = [next[ti + dir], next[ti]]; setTasks(next); }}
                                                                    onPreview={() => setPreviewTask(t)}
                                                                />
                                                            ))}
                                                        </ol>
                                                        {mine && (
                                                            <div className="flex flex-wrap gap-3 mt-4">
                                                                {Object.entries(ACTIVITY_TYPES).map(([type, info]) => (
                                                                    <button type="button" key={type} className={primary} onClick={() => setTasks([...tasks, newActivity(type)])}><WpPlus /> Add a {info.name.toLowerCase()}</button>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>

                                                    <details>
                                                        <summary className="cursor-pointer text-base font-bold text-blue-700">More options (description, picture, locking)</summary>
                                                        <fieldset disabled={!mine} className="mt-3 space-y-4">
                                                            <label className={labelText}>Short description for children
                                                                <textarea rows={2} value={level.description || ''} onChange={e => updateLevel(index, { ...level, description: e.target.value })} className={field} />
                                                            </label>
                                                            <label className={labelText}>My own notes (children do not see these)
                                                                <textarea rows={2} value={level.researchContext || ''} onChange={e => updateLevel(index, { ...level, researchContext: e.target.value })} className={field} />
                                                            </label>
                                                            <div className="grid gap-4 sm:grid-cols-2">
                                                                <label className={labelText}>Part of the course
                                                                    <select value={level.moduleName || 'Basics'} onChange={e => updateLevel(index, { ...level, moduleName: e.target.value })} className={field}>
                                                                        <option>Basics</option><option>Intermediate</option><option>Advanced</option><option>Exam Prep</option>
                                                                    </select>
                                                                </label>
                                                                <label className={labelText}>Reward points
                                                                    <input type="number" min="0" value={level.xpReward ?? 50} onChange={e => updateLevel(index, { ...level, xpReward: parseInt(e.target.value, 10) || 0 })} className={field} />
                                                                </label>
                                                                {isCurriculumAdmin && (
                                                                    <label className={labelText}>Review status
                                                                        <select value={level.status || 'pending'} onChange={e => updateLevel(index, { ...level, status: e.target.value })} className={field}>
                                                                            <option value="draft">Draft</option><option value="pending">Needs checking</option><option value="approved">Approved</option>
                                                                        </select>
                                                                    </label>
                                                                )}
                                                            </div>
                                                            <div>
                                                                <p className={labelText}>Picture</p>
                                                                <div className="mt-1 flex flex-wrap gap-2">
                                                                    {BADGE_OPTIONS.map(emoji => (
                                                                        <button type="button" key={emoji} aria-pressed={level.badgeEmoji === emoji} onClick={() => updateLevel(index, { ...level, badgeEmoji: emoji })}
                                                                            className={`h-12 w-12 rounded-xl border-2 text-2xl ${level.badgeEmoji === emoji ? 'border-blue-600 bg-blue-100' : 'border-slate-200 bg-white'}`}>{emoji}</button>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                            <label className="flex items-center gap-3 text-lg text-slate-800">
                                                                <input type="checkbox" checked={!!level.isLocked} onChange={e => updateLevel(index, { ...level, isLocked: e.target.checked })} className="h-6 w-6" />
                                                                Lock this lesson so children cannot open it yet
                                                            </label>
                                                        </fieldset>
                                                    </details>

                                                    {mine && (
                                                        <div className="flex flex-wrap gap-3 border-t-2 border-slate-100 pt-4">
                                                            <MoveButtons index={index} count={levels.length} onMove={dir => moveLevel(index, dir)} />
                                                            <button type="button" className={plain} onClick={() => copyLevel(level, index)}><WpCopy /> Copy lesson</button>
                                                            <button type="button" className={danger} onClick={() => removeLevel(index)}><WpTrash /> Delete lesson</button>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </li>
                                    );
                                })}
                            </ol>
                        )}

                        {canEdit && (
                            <div className="space-y-4">
                                <button type="button" className={`${primary} w-full text-lg`} onClick={addLevel}><WpPlus /> Add a new lesson</button>
                                <div className="flex flex-wrap gap-3">
                                    <button type="button" className={plain} onClick={addFinalExam}><WpTrophy className="mr-2 inline-block align-[-0.125em]" />Add a final test</button>
                                    <button type="button" className={plain} onClick={seedFromLocal}><WpBookOpen className="mr-2 inline-block align-[-0.125em]" />Use ready-made lessons</button>
                                    <button type="button" className={plain} onClick={toggleIdeas} aria-expanded={showIdeas}><WpLightbulb /> {showIdeas ? 'Hide ideas' : 'Give me ideas'}</button>
                                </div>
                                {showIdeas && (
                                    <ul className="space-y-3">
                                        {copilotData === null && <li className="text-lg text-slate-500">Looking for ideas...</li>}
                                        {copilotData?.length === 0 && <li className="text-lg text-slate-500">No ideas for this subject yet.</li>}
                                        {copilotData?.map((idea, i) => (
                                            <li key={i} className="flex flex-wrap items-center gap-3 rounded-2xl border-2 border-slate-200 bg-white p-4">
                                                <div className="mr-auto min-w-0 max-w-xl">
                                                    <p className="text-lg font-black text-slate-900">{idea.levelName}</p>
                                                    <p className="text-base text-slate-600">{idea.description}</p>
                                                </div>
                                                <button type="button" className={plain} onClick={() => addIdea(idea)}><WpPlus /> Use this</button>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        )}
                    </>
                )}
            </main>

            {step === 3 && canEdit && (isDirty || saveStatus) && (
                <div className="sticky bottom-0 z-40 border-t-2 border-slate-300 bg-white p-4 shadow-2xl">
                    <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-3">
                        <p role="status" className={`mr-auto text-lg font-bold ${saveStatus === 'error' ? 'text-rose-700' : saveStatus === 'success' ? 'text-emerald-700' : 'text-amber-700'}`}>
                            {saveStatus === 'saving' ? 'Saving...' : saveStatus === 'success' ? '✓ Saved' : saveStatus === 'error' ? 'Could not save. Check your internet and try again.' : 'You have changes that are not saved.'}
                        </p>
                        <button type="button" onClick={saveAll} disabled={saveStatus === 'saving' || (!isDirty && saveStatus !== 'error')} className={`${button} bg-emerald-700 text-white text-xl px-8`}><WpSave /> Save my changes</button>
                    </div>
                </div>
            )}

            {previewTask && (
                <div role="dialog" aria-modal="true" aria-label="Preview" className="fixed inset-0 z-[100] bg-slate-900/60 flex items-center justify-center p-3">
                    <div className="bg-white w-full max-w-5xl h-[92vh] rounded-3xl overflow-hidden flex flex-col">
                        <div className="flex items-center justify-between gap-3 border-b-2 border-slate-200 p-3">
                            <p className="text-lg font-bold text-slate-800">This is what children see.</p>
                            <button type="button" onClick={() => setPreviewTask(null)} className={primary}><WpTimes /> Close</button>
                        </div>
                        <div className="flex-1 overflow-y-auto">
                            <InteractiveLesson taskData={previewTask} onComplete={() => setPreviewTask(null)} />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default function TeacherAdminPage() {
    return (
        <TeacherAdminPageContent />
    );
}
