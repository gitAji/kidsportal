"use client";
// A small editor: line numbers, Tab indents, Enter keeps the indent. While a
// program is being watched it becomes a read-only listing with one line lit.
import React from 'react';

const INDENT = '    ';
const FONT = 'font-mono text-sm sm:text-base leading-6';

export default function CodeEditor({ value, onChange, lit, watching, label }) {
    const lines = value.split('\n');

    const onKeyDown = (e) => {
        // Escape then Tab leaves the box, so keyboard users are not trapped.
        if (e.key === 'Escape') return e.currentTarget.blur();
        if (e.key !== 'Tab' && e.key !== 'Enter') return;
        if (e.key === 'Tab' && e.shiftKey) return;
        e.preventDefault();
        const box = e.currentTarget;
        const { selectionStart: start, selectionEnd: end } = box;
        const lineSoFar = value.slice(value.lastIndexOf('\n', start - 1) + 1, start);
        const insert = e.key === 'Tab' ? INDENT : `\n${/^\s*/.exec(lineSoFar)[0]}${/[:{]\s*$/.test(lineSoFar) ? INDENT : ''}`;
        onChange(value.slice(0, start) + insert + value.slice(end));
        requestAnimationFrame(() => { box.selectionStart = box.selectionEnd = start + insert.length; });
    };

    if (watching) {
        return (
            <ol aria-label={label} className={`${FONT} rounded-2xl bg-slate-900 text-slate-100 py-3 overflow-auto max-h-[30rem]`}>
                {lines.map((line, i) => (
                    <li key={i} aria-current={lit === i + 1 ? 'step' : undefined} className={`flex gap-3 px-3 ${lit === i + 1 ? 'bg-amber-300 text-slate-900 font-bold' : ''}`}>
                        <span aria-hidden="true" className="w-6 shrink-0 text-right opacity-50 select-none">{i + 1}</span>
                        <span className="whitespace-pre">{line || ' '}</span>
                    </li>
                ))}
            </ol>
        );
    }

    return (
        <div className={`${FONT} flex rounded-2xl bg-slate-900 text-slate-100 py-3 overflow-auto max-h-[30rem]`}>
            <pre aria-hidden="true" className="pl-3 pr-3 text-right text-slate-500 select-none w-12 shrink-0">{lines.map((_, i) => i + 1).join('\n')}</pre>
            <textarea
                aria-label={label}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={onKeyDown}
                rows={lines.length}
                wrap="off"
                spellCheck={false}
                autoCapitalize="off"
                autoCorrect="off"
                autoComplete="off"
                className="flex-1 min-w-0 bg-transparent resize-none outline-none whitespace-pre overflow-x-auto overflow-y-hidden pr-3 focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
            />
        </div>
    );
}
