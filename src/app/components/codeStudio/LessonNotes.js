"use client";
// The basics of a coding lesson as one page of notes: paragraphs, code in code
// boxes, and the key points as a list.
import React from 'react';
import { WpVolumeUp } from '@/app/components/ui/glyphs';
import AudioPlayer from '../ui/AudioPlayer';
import { isCode, splitSentences } from '@/app/utils/lessonText';

const KEY_POINTS = /^now the key points to remember\.?$/i;
const NOTE_LENGTH = 260;

// A long paragraph becomes several short notes, breaking between sentences.
function shortNotes(paragraph) {
    if (paragraph.length <= NOTE_LENGTH) return [paragraph];
    const notes = [];
    for (const sentence of splitSentences(paragraph)) {
        const last = notes[notes.length - 1];
        if (last && last.length + sentence.length < NOTE_LENGTH) notes[notes.length - 1] = `${last} ${sentence}`;
        else notes.push(sentence);
    }
    return notes;
}

// The content as headings, lists, code boxes and notes, in reading order.
function toBlocks(content) {
    const paragraphs = String(content || '').split(/\n[ \t]*\n/).filter((b) => b.trim());
    const blocks = [];
    paragraphs.forEach((paragraph, i) => {
        if (isCode(paragraph)) {
            const code = paragraph.replace(/^\n+|\s+$/g, '');
            const last = blocks[blocks.length - 1];
            if (last?.kind === 'code') last.text += `\n\n${code}`;
            else blocks.push({ kind: 'code', text: code });
        } else if (KEY_POINTS.test(paragraph.trim())) blocks.push({ kind: 'heading' });
        else if (KEY_POINTS.test(paragraphs[i - 1]?.trim() || '')) blocks.push({ kind: 'list', points: splitSentences(paragraph) });
        else blocks.push(...shortNotes(paragraph.trim()).map((text) => ({ kind: 'note', text })));
    });
    return blocks;
}

export default function LessonNotes({ content, lang, say }) {
    return (
        <div className="space-y-3">
            {toBlocks(content).map((block, i) => {
                if (block.kind === 'code') return <pre key={i} className="rounded-2xl bg-slate-900 text-slate-100 p-3 font-mono text-sm overflow-x-auto">{block.text}</pre>;
                if (block.kind === 'heading') return <h2 key={i} className="pt-2 text-lg font-black text-slate-800">{say('Key points')}</h2>;
                if (block.kind === 'list') {
                    return (
                        <ul key={i} className="list-disc pl-6 space-y-1 font-bold text-slate-700">
                            {block.points.map((point, n) => <li key={n}>{point}</li>)}
                        </ul>
                    );
                }
                return (
                    <div key={i} className="flow-root rounded-2xl bg-white border-2 border-slate-200 p-3">
                        {/* Floated, so the words use the full width on a phone. */}
                        <AudioPlayer text={block.text} lang={lang} customClassName="float-right ml-2 w-11 h-11 rounded-xl flex items-center justify-center text-slate-400 hover:text-sky-600 hover:bg-sky-50" icon={<WpVolumeUp />} />
                        <p className="text-base leading-relaxed text-slate-800 whitespace-pre-wrap break-words">{block.text}</p>
                    </div>
                );
            })}
        </div>
    );
}
