"use client";
import { useState } from 'react';
import { WpArrowDown, WpArrowUp, WpCopy, WpEye, WpPen, WpPlus, WpTrash, WpBookOpen, WpPencilAlt, WpGraduationCap } from '@/app/components/ui/glyphs';

export const field = 'mt-1 w-full rounded-xl border-2 border-slate-300 bg-white px-4 py-3 text-lg font-normal text-slate-900 focus:border-blue-600 outline-none disabled:bg-slate-100 disabled:text-slate-500';
export const labelText = 'block text-base font-bold text-slate-700';
export const button = 'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-base font-bold disabled:opacity-40';
export const plain = `${button} border-2 border-slate-300 bg-white text-slate-700 hover:bg-slate-100`;
export const primary = `${button} bg-blue-700 text-white hover:bg-blue-800`;
export const danger = `${button} border-2 border-rose-200 bg-white text-rose-700 hover:bg-rose-50`;

export const newId = (prefix) => `${prefix}-${Math.random().toString(36).slice(2, 8)}`;

export const ACTIVITY_TYPES = {
    lesson: { name: 'Reading', icon: WpBookOpen },
    quiz: { name: 'Quiz', icon: WpPencilAlt },
    exam: { name: 'Test', icon: WpGraduationCap },
};

export const EMPTY_QUESTION = { questionId: '', questionText: '', type: 'multiple-choice', options: ['', '', '', ''], correctAnswer: '', imageUrl: '', points: 10 };

const EMPTY_TASK = { taskId: '', taskName: '', type: 'lesson', timeLimit: 0, content: '', questions: [], videoUrl: '', audioUrl: '', xpReward: 10, aiContext: '', difficulty: 'easy' };

export const newActivity = (type) => ({
    ...EMPTY_TASK,
    type,
    taskId: newId(type),
    taskName: `New ${ACTIVITY_TYPES[type].name.toLowerCase()}`,
    timeLimit: type === 'exam' ? 300 : 0,
    questions: type === 'lesson' ? [] : [{ ...EMPTY_QUESTION, questionId: newId('q') }],
});

const hasChoices = (q) => q.type === 'multiple-choice' || q.type === 'counting';

/** What still needs doing before pupils can answer this question, or null. */
export function questionProblem(q) {
    if (q.type === 'writing') return null;
    if (!String(q.questionText || '').trim()) return 'type the question';
    if (q.type === 'match') {
        const pairs = q.pairs || [];
        const filled = pairs.length > 1 && pairs.every((p) => p.left?.trim() && p.right?.trim());
        const different = ['left', 'right'].every((side) => new Set(pairs.map((p) => p[side])).size === pairs.length);
        return filled && different ? null : 'fill in every pair, each one different';
    }
    if (q.type === 'order' && (q.words || []).length < 2) return 'type the sentence to build';
    if (!String(q.correctAnswer ?? '').trim()) return 'mark the right answer';
    if (hasChoices(q) && !(q.options || []).includes(q.correctAnswer)) return 'mark the right answer';
    return null;
}

function MoveButtons({ index, count, onMove }) {
    return (
        <>
            <button type="button" className={plain} disabled={index === 0} onClick={() => onMove(-1)}><WpArrowUp /> Move up</button>
            <button type="button" className={plain} disabled={index === count - 1} onClick={() => onMove(1)}><WpArrowDown /> Move down</button>
        </>
    );
}

function QuestionEditor({ question, onChange, onRemove, index, canEdit }) {
    const options = question.options?.length ? question.options : ['', '', '', ''];
    const set = (patch) => onChange({ ...question, ...patch });
    const pairs = question.pairs?.length ? question.pairs : [{ left: '', right: '' }, { left: '', right: '' }];
    // The stored answer has to stay in step with the pairs children see.
    const setPairs = (next) => set({ pairs: next, correctAnswer: next.map((p) => `${p.left} → ${p.right}`).join(', ') });
    const setSentence = (value) => set({ correctAnswer: value, words: value.trim().split(/\s+/).filter(Boolean) });
    const setType = (type) => {
        if (type === 'match') set({ type, pairs, correctAnswer: pairs.map((p) => `${p.left} → ${p.right}`).join(', ') });
        else if (type === 'order') set({ type, words: String(question.correctAnswer || '').trim().split(/\s+/).filter(Boolean) });
        else set({ type });
    };
    const setOption = (i, value) => {
        const next = options.map((o, n) => (n === i ? value : o));
        // Editing the choice marked as right keeps it marked.
        const wasRight = options[i] !== '' && options[i] === question.correctAnswer;
        set({ options: next, ...(wasRight ? { correctAnswer: value } : {}) });
    };

    return (
        <fieldset disabled={!canEdit} className="rounded-2xl border-2 border-slate-200 bg-slate-50 p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-lg font-black text-slate-800">Question {index + 1}</span>
                {canEdit && <button type="button" className={danger} onClick={onRemove}><WpTrash /> Remove question</button>}
            </div>
            <label className={labelText}>Question
                <textarea rows={2} value={question.questionText || ''} onChange={(e) => set({ questionText: e.target.value })} className={field} />
            </label>
            <label className={labelText}>How will children answer?
                <select value={question.type || 'multiple-choice'} onChange={(e) => setType(e.target.value)} className={field}>
                    <option value="multiple-choice">Pick one of several answers</option>
                    <option value="identification">Type the answer</option>
                    <option value="counting">Count the pictures, then pick</option>
                    <option value="writing">Trace or write on the screen</option>
                    <option value="match">Match the pairs</option>
                    <option value="order">Put words in order to build a sentence</option>
                </select>
            </label>

            {question.type === 'match' ? (
                <div>
                    <p className={labelText}>Pairs that belong together. Children see the right side mixed up.</p>
                    {pairs.map((pair, i) => (
                        <div key={i} className="flex items-center gap-3 mb-2">
                            {['left', 'right'].map((side) => (
                                <input key={side} value={pair[side]} aria-label={`Pair ${i + 1}, ${side}`} placeholder={side === 'left' ? 'Left' : 'Its partner'}
                                    onChange={(e) => setPairs(pairs.map((p, n) => (n === i ? { ...p, [side]: e.target.value } : p)))} className={field} />
                            ))}
                            {canEdit && pairs.length > 2 && <button type="button" className={danger} aria-label={`Remove pair ${i + 1}`} onClick={() => setPairs(pairs.filter((_, n) => n !== i))}><WpTrash /></button>}
                        </div>
                    ))}
                    {canEdit && <button type="button" className={plain} onClick={() => setPairs([...pairs, { left: '', right: '' }])}><WpPlus /> Another pair</button>}
                </div>
            ) : question.type === 'order' ? (
                <label className={labelText}>The sentence. Children see its words mixed up.
                    <input value={question.correctAnswer || ''} onChange={(e) => setSentence(e.target.value)} className={field} />
                </label>
            ) : hasChoices(question) ? (
                <div>
                    <p className={labelText}>Answers. Press the circle next to the right one.</p>
                    {options.map((option, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <input type="radio" name={`right-${question.questionId || index}-${index}`} aria-label={`Answer ${i + 1} is right`}
                                checked={option !== '' && option === question.correctAnswer} disabled={!canEdit || option === ''}
                                onChange={() => set({ correctAnswer: option })} className="h-7 w-7 shrink-0 accent-emerald-600" />
                            <input value={option} onChange={(e) => setOption(i, e.target.value)} placeholder={`Answer ${i + 1}`} aria-label={`Answer ${i + 1}`} className={field} />
                        </div>
                    ))}
                    {canEdit && (
                        <div className="flex flex-wrap gap-3 mt-3">
                            <button type="button" className={plain} onClick={() => set({ options: [...options, ''] })}><WpPlus /> Another answer</button>
                            <button type="button" className={plain} onClick={() => set({ options: ['True', 'False'], correctAnswer: '' })}>Use True / False</button>
                        </div>
                    )}
                </div>
            ) : (
                <label className={labelText}>Right answer
                    <input value={question.correctAnswer || ''} onChange={(e) => set({ correctAnswer: e.target.value })} className={field} />
                </label>
            )}

            <details>
                <summary className="cursor-pointer text-base font-bold text-blue-700">Picture and points</summary>
                <div className="mt-3 grid gap-4 sm:grid-cols-2">
                    <label className={labelText}>Picture web address
                        <input value={question.imageUrl || ''} onChange={(e) => set({ imageUrl: e.target.value })} placeholder="https://..." className={field} />
                    </label>
                    <label className={labelText}>Points
                        <input type="number" min="0" value={question.points ?? 10} onChange={(e) => set({ points: parseInt(e.target.value, 10) || 0 })} className={field} />
                    </label>
                </div>
            </details>
        </fieldset>
    );
}

export function ActivityEditor({ task, index, count, canEdit, completionCount, onChange, onRemove, onCopy, onMove, onPreview }) {
    const [open, setOpen] = useState(false);
    const type = ACTIVITY_TYPES[task.type] || ACTIVITY_TYPES.lesson;
    const questions = task.questions || [];
    const set = (patch) => onChange({ ...task, ...patch });
    const setQuestions = (next) => set({ questions: next });

    return (
        <li className="rounded-2xl border-2 border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-center gap-3">
                <type.icon className="shrink-0 text-3xl text-wp-blue" />
                <div className="mr-auto min-w-0">
                    <p className="text-lg font-black text-slate-900 break-words">{index + 1}. {task.taskName || 'No name yet'}</p>
                    <p className="text-base text-slate-500">
                        {type.name}
                        {task.type !== 'lesson' && ` · ${questions.length} question${questions.length === 1 ? '' : 's'}`}
                        {completionCount > 0 && ` · finished ${completionCount} time${completionCount === 1 ? '' : 's'}`}
                    </p>
                </div>
                <button type="button" className={primary} aria-expanded={open} onClick={() => setOpen(!open)}><WpPen /> {open ? 'Done' : canEdit ? 'Edit' : 'Look inside'}</button>
                <button type="button" className={plain} onClick={onPreview}><WpEye /> Try it</button>
            </div>

            {open && (
                <div className="mt-4 space-y-4 border-t-2 border-slate-100 pt-4">
                    <label className={labelText}>Name
                        {/* The id links to pupils' past results, so renaming keeps it. */}
                        <input disabled={!canEdit} value={task.taskName || ''} onChange={(e) => set({ taskName: e.target.value, taskId: task.taskId || newId(task.type) })} className={field} />
                    </label>
                    <label className={labelText}>{task.type === 'lesson' ? 'What should the children read?' : 'Instructions for the children'}
                        <textarea disabled={!canEdit} rows={task.type === 'lesson' ? 6 : 3} value={task.content || ''} onChange={(e) => set({ content: e.target.value })} placeholder="Use short, simple sentences." className={field} />
                    </label>

                    {task.type !== 'lesson' && (
                        <div className="space-y-4">
                            {questions.map((q, i) => (
                                <QuestionEditor key={q.questionId || i} question={q} index={i} canEdit={canEdit}
                                    onChange={(next) => setQuestions(questions.map((old, n) => (n === i ? next : old)))}
                                    onRemove={() => window.confirm(`Remove question ${i + 1}?`) && setQuestions(questions.filter((_, n) => n !== i))} />
                            ))}
                            {canEdit && <button type="button" className={primary} onClick={() => setQuestions([...questions, { ...EMPTY_QUESTION, questionId: newId('q') }])}><WpPlus /> Add a question</button>}
                        </div>
                    )}

                    <details>
                        <summary className="cursor-pointer text-base font-bold text-blue-700">More options (time limit, video, sound)</summary>
                        <fieldset disabled={!canEdit} className="mt-3 grid gap-4 sm:grid-cols-2">
                            <label className={labelText}>Time limit in minutes (0 = none)
                                <input type="number" min="0" step="0.5" value={(task.timeLimit || 0) / 60} onChange={(e) => set({ timeLimit: Math.round((parseFloat(e.target.value) || 0) * 60) })} className={field} />
                            </label>
                            <label className={labelText}>How hard is it?
                                <select value={task.difficulty || 'easy'} onChange={(e) => set({ difficulty: e.target.value })} className={field}>
                                    <option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option>
                                </select>
                            </label>
                            <label className={labelText}>Reward points
                                <input type="number" min="0" value={task.xpReward ?? 10} onChange={(e) => set({ xpReward: parseInt(e.target.value, 10) || 0 })} className={field} />
                            </label>
                            <label className={labelText}>YouTube video address
                                <input value={task.videoUrl || ''} onChange={(e) => set({ videoUrl: e.target.value })} className={field} />
                            </label>
                            <label className={labelText}>Sound file (MP3) address
                                <input value={task.audioUrl || ''} onChange={(e) => set({ audioUrl: e.target.value })} className={field} />
                            </label>
                            <label className={`${labelText} sm:col-span-2`}>How should the AI helper talk about this?
                                <textarea rows={2} value={task.aiContext || ''} onChange={(e) => set({ aiContext: e.target.value })} className={field} />
                            </label>
                        </fieldset>
                    </details>

                    {canEdit && (
                        <div className="flex flex-wrap gap-3 border-t-2 border-slate-100 pt-4">
                            <MoveButtons index={index} count={count} onMove={onMove} />
                            <button type="button" className={plain} onClick={onCopy}><WpCopy /> Make a copy</button>
                            <button type="button" className={danger} onClick={onRemove}><WpTrash /> Delete</button>
                        </div>
                    )}
                </div>
            )}
        </li>
    );
}

export { MoveButtons };
