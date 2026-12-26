"use client";
// The practical part of a coding lesson (lib/codePractice.js): run the example,
// watch it line by line, then change it to pass the challenge.
import React, { useEffect, useMemo, useState } from 'react';
import { WpPlay, WpEye, WpCheck, WpUndo, WpArrowLeft, WpArrowRight } from '@/app/components/ui/glyphs';
import CodeEditor from './CodeEditor';
import { explain } from './explain';
import { runPython } from '@/app/utils/pythonRunner';
import { playSfx } from '@/app/utils/sfx';

const BUTTON = 'inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-xl border-2 border-b-4 font-black text-sm active:translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 disabled:opacity-50';
const PLAIN = `${BUTTON} bg-white border-slate-300 text-slate-700`;
const HEADING = 'font-black uppercase tracking-widest text-xs text-slate-500 mb-1.5';

const tidy = (text) => String(text).split('\n').map((line) => line.trimEnd()).join('\n').trim();

const Output = ({ text, error }) => (
    <div aria-live="polite">
        <p className={HEADING}>Output</p>
        <pre className="rounded-2xl bg-white border-2 border-slate-200 p-3 font-mono text-sm whitespace-pre-wrap break-words min-h-[3rem] max-h-52 overflow-auto">{text || (error ? '' : 'Nothing printed yet.')}</pre>
        {error && (
            <p role="alert" className="mt-2 rounded-xl bg-rose-50 border-2 border-rose-200 text-rose-800 font-bold text-sm p-3">
                {error.line ? `Line ${error.line}: ` : ''}{error.type ? `${error.type}: ` : ''}{error.message}
            </p>
        )}
    </div>
);

function Watch({ source, run, at, onMove }) {
    const step = run.steps[at];
    // Variables are compared with the last step inside the same function.
    let before = null;
    for (let i = at - 1; i >= 0; i -= 1) {
        if (run.steps[i].scope === step.scope) { before = run.steps[i]; break; }
    }
    const printed = run.output.slice(at ? run.steps[at - 1].out : 0, step.out);
    const variables = Object.entries(step.vars);
    return (
        <div className="space-y-3">
            <div className="flex items-center gap-2">
                <button type="button" className={PLAIN} onClick={() => onMove(at - 1)} disabled={at === 0} aria-label="Previous step"><WpArrowLeft /></button>
                <input type="range" min="0" max={run.steps.length - 1} value={at} onChange={(e) => onMove(Number(e.target.value))} aria-label="Step" className="flex-1" />
                <button type="button" className={PLAIN} onClick={() => onMove(at + 1)} disabled={at === run.steps.length - 1}>Next step <WpArrowRight /></button>
            </div>
            <p className="rounded-2xl bg-amber-50 border-2 border-amber-200 p-3 font-bold text-slate-800 break-words">
                <span className="text-amber-700 font-black">Step {at + 1} of {run.steps.length}{step.scope ? ` · inside ${step.scope}` : ''} · line {step.line}: </span>
                {explain(step, before, source, printed)}
            </p>
            <div>
                <p className={HEADING}>Variables{step.scope ? ` inside ${step.scope}` : ''}</p>
                {variables.length ? (
                    <dl className="flex flex-wrap gap-2">
                        {variables.map(([name, value]) => (
                            <div key={name} className={`rounded-xl border-2 px-3 py-1.5 font-mono text-sm break-all ${before?.vars[name] === value ? 'bg-white border-slate-200' : 'bg-emerald-50 border-emerald-500'}`}>
                                <dt className="inline font-black">{name}</dt> <dd className="inline">= {value}</dd>
                            </div>
                        ))}
                    </dl>
                ) : <p className="text-sm font-bold text-slate-400">No variables yet.</p>}
            </div>
            <Output text={run.output.slice(0, step.out)} error={at === run.steps.length - 1 ? run.error : null} />
            {run.cut && <p className="text-sm font-bold text-slate-500">Only the first {run.steps.length} steps are shown.</p>}
        </div>
    );
}

// Web pages are drawn in a sealed frame: no scripts, nothing fetched, and a
// link cannot open (the frame is not allowed new windows). The rules go after
// the doctype, which has to stay first.
const RULES = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:"><base target="_blank">`;
const sealed = (html) => (/^\s*<!doctype[^>]*>/i.test(html) ? html.replace(/^\s*<!doctype[^>]*>/i, (doctype) => doctype + RULES) : RULES + html);

// What a web challenge asks for that the page does not yet have.
function missingFrom(html, checks) {
    const page = new DOMParser().parseFromString(html, 'text/html');
    const rules = [...page.querySelectorAll('style')].flatMap((tag) => {
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(tag.textContent);
        return [...sheet.cssRules];
    });
    return checks.filter(({ selector, property, min = 1, max }) => {
        const found = [...page.querySelectorAll(selector)];
        if (max !== undefined) return found.length > max;
        if (!property) return found.length < min;
        const set = (style) => style.getPropertyValue(property) !== '';
        return !found.some((element) => set(element.style) || rules.some((rule) => rule.selectorText && element.matches(rule.selectorText) && set(rule.style)));
    });
}

export default function CodeStudio({ practice, onSolved }) {
    const isWeb = practice.lang === 'web';
    const [code, setCode] = useState(practice.starter);
    const [answers, setAnswers] = useState(practice.inputs.join('\n'));
    const [run, setRun] = useState(null);
    const [at, setAt] = useState(null); // null: editing; a number: watching
    const [busy, setBusy] = useState('');
    const [verdict, setVerdict] = useState(null); // { passed, message }
    const [misses, setMisses] = useState(0);
    const source = useMemo(() => code.split('\n'), [code]);
    const watching = at !== null && !!run?.steps.length;
    const typed = () => (answers ? answers.split('\n') : []);

    // What the challenge should print. Asking early also gets Python ready
    // while the notes are still being read.
    const [target, setTarget] = useState(null);
    const wanted = () => runPython(practice.solution, { inputs: practice.inputs, quiet: true });
    useEffect(() => {
        if (isWeb) return undefined;
        let current = true;
        wanted().then((result) => { if (current && !result.error) setTarget(tidy(result.output)); });
        return () => { current = false; };
        // eslint-disable-next-line react-hooks/exhaustive-deps -- once per lesson
    }, [practice]);

    const edit = (value) => { setCode(value); setAt(null); setVerdict(null); };

    const start = async (trace) => {
        setBusy(trace ? 'watch' : 'run');
        setVerdict(null);
        const result = await runPython(code, { inputs: typed(), trace });
        setRun(result);
        setAt(trace && result.steps.length ? 0 : null);
        setBusy('');
    };

    const judge = (passed, message) => {
        setVerdict({ passed, message });
        playSfx(passed ? 'correct' : 'incorrect');
        if (passed) onSolved?.();
        else setMisses((n) => n + 1);
    };

    const check = async () => {
        setAt(null);
        if (isWeb) {
            const missing = missingFrom(code, practice.checks);
            return judge(!missing.length, missing.length ? `Still to do: ${missing.map((m) => m.label).join('; ')}.` : 'Your page has everything. Brilliant!');
        }
        setBusy('check');
        const model = await wanted();
        const mine = await runPython(code, { inputs: practice.inputs, quiet: true });
        setRun(mine);
        setBusy('');
        const unused = practice.needs.filter((word) => !code.includes(word));
        if (model.error) return judge(false, 'The check could not run. Please try again.');
        if (mine.error) return judge(false, 'Fix the error below first.');
        setTarget(tidy(model.output));
        if (tidy(mine.output) !== tidy(model.output)) return judge(false, 'Not quite. Compare your output with “It should print”.');
        if (unused.length) return judge(false, `Right output! Now do it using: ${unused.join(', ')}`);
        return judge(true, 'You did it. Brilliant!');
    };

    return (
        <div className="space-y-4">
            <div className="rounded-2xl bg-violet-50 border-2 border-violet-200 p-4">
                <p className="font-black uppercase tracking-widest text-xs text-violet-700 mb-1">Your challenge</p>
                <p className="font-bold text-slate-800">{practice.goal}</p>
                {target !== null && (
                    <div className="mt-3">
                        <p className={HEADING}>It should print</p>
                        <pre aria-label="It should print" className="rounded-xl bg-white border-2 border-violet-200 p-3 font-mono text-sm whitespace-pre-wrap break-words max-h-40 overflow-auto">{target}</pre>
                    </div>
                )}
            </div>

            <CodeEditor value={code} onChange={edit} watching={watching} lit={watching ? run.steps[at].line : 0} label={isWeb ? 'HTML and CSS code' : 'Python code'} />

            {!isWeb && practice.inputs.length > 0 && (
                <label className="block">
                    <span className={`block ${HEADING}`}>Typed answers, one per line (used by input)</span>
                    <textarea value={answers} onChange={(e) => { setAnswers(e.target.value); setAt(null); }} rows={Math.min(4, practice.inputs.length)} className="w-full rounded-xl border-2 border-slate-200 p-2 font-mono text-sm" />
                </label>
            )}

            <div className="flex flex-wrap gap-2">
                {!isWeb && <button type="button" className={`${BUTTON} bg-sky-600 border-sky-800 text-white`} onClick={() => start(false)} disabled={!!busy}><WpPlay /> {busy === 'run' ? 'Running…' : 'Run'}</button>}
                {!isWeb && (watching
                    ? <button type="button" className={PLAIN} onClick={() => setAt(null)}>Back to editing</button>
                    : <button type="button" className={`${BUTTON} bg-amber-400 border-amber-600 text-amber-950`} onClick={() => start(true)} disabled={!!busy}><WpEye /> {busy === 'watch' ? 'Getting ready…' : 'Watch it run'}</button>)}
                <button type="button" className={`${BUTTON} bg-emerald-600 border-emerald-800 text-white`} onClick={check} disabled={!!busy}><WpCheck /> {busy === 'check' ? 'Checking…' : 'Check my code'}</button>
                <button type="button" className={PLAIN} onClick={() => { edit(practice.starter); setRun(null); }} disabled={!!busy}><WpUndo /> Start again</button>
            </div>
            {busy && !run && <p role="status" className="text-sm font-bold text-slate-500">Starting Python. The first time takes a little while.</p>}

            {verdict && (
                <p role="status" className={`rounded-2xl border-2 p-3 font-bold whitespace-pre-wrap ${verdict.passed ? 'bg-emerald-50 border-emerald-500 text-emerald-900' : 'bg-rose-50 border-rose-300 text-rose-900'}`}>{verdict.message}</p>
            )}
            {misses >= 2 && !verdict?.passed && (
                <details className="rounded-2xl border-2 border-slate-200 bg-white p-3">
                    <summary className="font-black text-slate-700 cursor-pointer">Show one way to do it</summary>
                    <pre className="mt-2 font-mono text-sm whitespace-pre-wrap">{practice.solution}</pre>
                </details>
            )}

            {isWeb ? (
                <div>
                    <p className={HEADING}>Your page, live</p>
                    <iframe title="Your page" sandbox="" srcDoc={sealed(code)} className="w-full h-72 rounded-2xl border-2 border-slate-200 bg-white" />
                </div>
            ) : watching ? (
                <Watch source={source} run={run} at={at} onMove={setAt} />
            ) : run && <Output text={run.output} error={run.error} />}
        </div>
    );
}
