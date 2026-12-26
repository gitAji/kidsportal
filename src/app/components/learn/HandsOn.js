"use client";
// The boards for hands-on maths (lib/handsOn.js): one per kind of task. The
// child changes `value`, presses Check, and gets it right or tries again.
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { WpArrowLeft, WpArrowRight, WpPlus, WpMinus, WpBackspace } from '@/app/components/ui/glyphs';
import { initialState, isCorrect, solution, pounds } from '@/lib/handsOn';
import { playSfx } from '@/app/utils/sfx';
import MoneyPiece, { isNoteValue } from '../ui/Money';
import AudioPlayer from '../ui/AudioPlayer';
import { LearnShell, PlayButton, Feedback } from './ui';

const range = (n) => Array.from({ length: n }, (_, i) => i);
const src = (name) => `/images/lesson/${name}.svg`;
const RING = 'focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400';
const TILE = `rounded-xl border-2 border-b-4 font-black ${RING} active:translate-y-0.5 disabled:active:translate-y-0`;
const PLAIN = 'bg-white border-slate-200 text-slate-700';
const CHOSEN = 'bg-sky-100 border-sky-500 text-sky-900';

/* eslint-disable @next/next/no-img-element -- small local SVGs, nothing to optimise */
const Picture = ({ name, className = 'w-7 h-7' }) => <img src={src(name)} alt="" draggable="false" className={className} />;

const polygon = (sides, turn = -Math.PI / 2) => range(sides)
    .map((i) => [20 + 17 * Math.cos(turn + (i * 2 * Math.PI) / sides), 21 + 17 * Math.sin(turn + (i * 2 * Math.PI) / sides)].join(',')).join(' ');

const FLAT = {
    circle: <circle cx="20" cy="20" r="16" />,
    square: <rect x="6" y="6" width="28" height="28" />,
    rectangle: <rect x="2" y="10" width="36" height="20" />,
    triangle: <polygon points="20,4 36,34 4,34" />,
    'thin-triangle': <polygon points="3,34 37,34 12,4" />,
    pentagon: <polygon points={polygon(5)} />,
    hexagon: <polygon points={polygon(6, 0)} />,
};

const SOLID = {
    cube: <><polygon points="7,13 27,13 27,35 7,35" /><polygon points="7,13 14,5 34,5 27,13" fill="#bae6fd" /><polygon points="27,13 34,5 34,27 27,35" fill="#38bdf8" /></>,
    cuboid: <><polygon points="2,17 30,17 30,33 2,33" /><polygon points="2,17 10,9 38,9 30,17" fill="#bae6fd" /><polygon points="30,17 38,9 38,25 30,33" fill="#38bdf8" /></>,
    sphere: <><circle cx="20" cy="20" r="16" /><ellipse cx="20" cy="20" rx="16" ry="5" fill="none" /><circle cx="14" cy="13" r="4" fill="#e0f2fe" stroke="none" /></>,
    cylinder: <><path d="M8 9 V31 A12 5 0 0 0 32 31 V9 Z" /><ellipse cx="20" cy="9" rx="12" ry="5" fill="#bae6fd" /></>,
    cone: <><path d="M20 4 L7 31 A13 5 0 0 0 33 31 Z" /></>,
    pyramid: <><polygon points="20,4 4,31 25,37" /><polygon points="20,4 25,37 37,27" fill="#38bdf8" /></>,
};

const RIBBON = { red: '#f43f5e', blue: '#0ea5e9', green: '#10b981', purple: '#8b5cf6', orange: '#f97316' };
const BALL = { above: [30, 9], under: [30, 51], 'in front of': [30, 38], behind: [45, 19] };

function Art({ art, big }) {
    const size = big ? 'w-20 h-20' : 'w-9 h-9';
    if (art.type === 'img') return <Picture name={art.name} className={size} />;
    if (art.type === 'bar') {
        return <span aria-hidden="true" className="block rounded-md" style={art.tall ? { width: 28, height: art.size * 11, background: RIBBON[art.colour] } : { width: `${art.size * 11}%`, height: 20, background: RIBBON[art.colour] }} />;
    }
    if (art.type === 'scene') {
        const [cx, cy] = BALL[art.where];
        const ball = <circle cx={cx} cy={cy} r="9" fill="#f43f5e" stroke="#9f1239" strokeWidth="2" />;
        return (
            <svg viewBox="0 0 60 62" className={big ? 'w-24 h-24' : 'w-20 h-20'} aria-hidden="true">
                {art.where === 'behind' && ball}
                <rect x="14" y="19" width="32" height="23" fill="#fcd34d" stroke="#92400e" strokeWidth="2" />
                {art.where !== 'behind' && ball}
            </svg>
        );
    }
    return (
        <svg viewBox="0 0 40 40" className={size} aria-hidden="true" fill="#7dd3fc" stroke="#0c4a6e" strokeWidth="1.6" strokeLinejoin="round">
            {art.type === 'shape' && FLAT[art.name]}
            {art.type === 'solid' && SOLID[art.name]}
            {art.type === 'angle' && (
                <path transform={`rotate(${art.turn} 20 20)`} fill="none" strokeWidth="3" strokeLinecap="round"
                    d={`M37 20 L20 20 L${20 + 17 * Math.cos((art.degrees * Math.PI) / 180)} ${20 - 17 * Math.sin((art.degrees * Math.PI) / 180)}`} />
            )}
        </svg>
    );
}

// Two round buttons with what they change between them.
function Stepper({ label, onMinus, onPlus, minusOff, plusOff, children, guide }) {
    const round = `w-11 h-11 shrink-0 rounded-full border-2 border-b-4 flex items-center justify-center ${PLAIN} ${RING} disabled:opacity-35`;
    return (
        <div className="flex items-center justify-center gap-2">
            <button type="button" aria-label={`Less: ${label}`} onClick={onMinus} disabled={minusOff} className={round}><WpMinus /></button>
            {children}
            <button type="button" aria-label={`More: ${label}`} onClick={onPlus} disabled={plusOff} className={round} data-guide-start={guide}><WpPlus /></button>
        </div>
    );
}

// ---- Boards ----

function Basket({ task, value, set, off, guide }) {
    const slots = task.target > 10 || task.start > 10 ? 20 : 10;
    return (
        <div>
            {task.model && (
                <div className="flex flex-wrap justify-center gap-1 mb-3" role="img" aria-label={`${task.model.count} rabbits`}>
                    {range(task.model.count).map((i) => <Picture key={i} name={task.model.picture} className="w-9 h-9" />)}
                </div>
            )}
            {/* Frames of ten, so that a child sees how far there is to go. */}
            <div className="space-y-2">
                {range(slots / 10).map((frame) => (
                    <div key={frame} className="grid grid-cols-5 gap-1 p-1 max-w-sm mx-auto rounded-2xl bg-amber-100 border-2 border-amber-300">
                        {range(10).map((n) => {
                            const i = frame * 10 + n;
                            const filled = i < value;
                            const fixed = i < task.start;
                            return (
                                <button key={i} type="button" data-slot={filled ? 'full' : 'empty'} disabled={off || fixed}
                                    aria-label={filled ? `Take one out (box ${i + 1})` : `Put one in (box ${i + 1})`}
                                    data-guide-start={i === value ? guide : undefined}
                                    onClick={() => set(filled ? value - 1 : value + 1)}
                                    className={`h-12 rounded-lg flex items-center justify-center ${RING} ${filled ? (fixed ? 'bg-white' : 'bg-sky-200') : 'bg-amber-50 border-2 border-dashed border-amber-300'}`}>
                                    {filled && <Picture name={task.picture} />}
                                </button>
                            );
                        })}
                    </div>
                ))}
            </div>
            <p className="mt-2 text-center text-sm font-bold text-slate-500">Tap an empty box to put one in.</p>
        </div>
    );
}

const PLACE = { 1000: ['Thousands', 'thousand'], 100: ['Hundreds', 'hundred'], 10: ['Tens', 'ten'], 1: ['Ones', 'one'] };

function Block({ place }) {
    if (place === 1000) return <span className="w-5 h-5 rounded-sm bg-violet-500 border-b-4 border-r-4 border-violet-800" />;
    if (place === 100) return <span className="w-5 h-5 rounded-sm border border-emerald-700" style={{ background: 'repeating-linear-gradient(#34d399 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, #34d399 0 1px, #a7f3d0 1px 3px)' }} />;
    if (place === 10) return <span className="w-1.5 h-10 rounded-sm bg-sky-500 border border-sky-800" />;
    return <span className="w-3 h-3 rounded-sm bg-amber-400 border border-amber-700" />;
}

function Blocks({ task, value, set, off, guide }) {
    const [swapped, setSwapped] = useState('');
    const add = (i) => {
        const next = [...value];
        next[i] += 1;
        let note = '';
        // Ten of one kind make one of the next.
        for (let j = i; j > 0 && next[j] === 10; j -= 1) {
            next[j] = 0;
            next[j - 1] += 1;
            note = `10 ${PLACE[task.places[j]][1]}s made 1 ${PLACE[task.places[j - 1]][1]}!`;
        }
        if (next[0] > 9) return;
        setSwapped(note);
        set(next);
    };
    return (
        <div>
            <div className="grid gap-1.5 max-w-md mx-auto" style={{ gridTemplateColumns: `repeat(${task.places.length}, minmax(0, 1fr))` }}>
                {task.places.map((place, i) => (
                    <div key={place} className="flex flex-col items-center gap-1.5 rounded-2xl bg-white border-2 border-slate-200 py-2">
                        <span className="text-[11px] sm:text-sm font-black text-slate-500">{PLACE[place][0]}</span>
                        <button type="button" onClick={() => add(i)} disabled={off} aria-label={`Add 1 ${PLACE[place][1]}`} data-place={place}
                            data-guide-start={i === task.places.length - 1 ? guide : undefined}
                            className={`w-full h-28 px-1 flex flex-wrap content-end items-end justify-center gap-0.5 ${RING}`}>
                            {range(value[i]).map((n) => <motion.span key={n} initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex"><Block place={place} /></motion.span>)}
                        </button>
                        <span className="text-2xl font-black text-slate-800" data-testid={`count-${place}`}>{value[i]}</span>
                        <div className="flex flex-col sm:flex-row gap-1">
                            <button type="button" onClick={() => add(i)} disabled={off} aria-label={`More ${PLACE[place][0].toLowerCase()}`} className={`w-11 h-10 flex items-center justify-center ${TILE} ${CHOSEN}`}><WpPlus /></button>
                            <button type="button" onClick={() => { setSwapped(''); set(value.map((v, j) => (j === i ? v - 1 : v))); }} disabled={off || !value[i]} aria-label={`Fewer ${PLACE[place][0].toLowerCase()}`} className={`w-11 h-10 flex items-center justify-center ${TILE} ${PLAIN} disabled:opacity-35`}><WpMinus /></button>
                        </div>
                    </div>
                ))}
            </div>
            <p role="status" className="mt-2 min-h-5 text-center text-sm font-black text-emerald-700">{swapped}</p>
        </div>
    );
}

function Line({ task, value, set, off }) {
    const marks = (task.max - task.min) / task.step;
    const x = (n) => 20 + ((n - task.min) / (task.max - task.min)) * 360;
    const show = (n) => (task.scale > 1 ? String(n / task.scale) : String(n).replace('-', '−'));
    const labelled = (n) => {
        if (n === task.min || n === task.max) return true;
        if (task.min < 0) return n === 0;
        if (task.ends) return false;
        return marks <= 10 || (n - task.min) % 5 === 0;
    };
    const move = (by) => set(Math.min(task.max, Math.max(task.min, value === null ? (by > 0 ? task.min : task.max) : value + by)));
    const tap = (e) => {
        if (off) return;
        const box = e.currentTarget.getBoundingClientRect();
        const at = ((e.clientX - box.left) / box.width) * 400;
        const mark = Math.round(((at - 20) / 360) * marks);
        set(task.min + Math.min(marks, Math.max(0, mark)) * task.step);
    };
    return (
        <div>
            <svg viewBox="0 0 400 100" className="w-full cursor-pointer select-none" onClick={tap} data-testid="number-line" role="img" aria-label={`Number line from ${show(task.min)} to ${show(task.max)}`}>
                <rect width="400" height="100" fill="transparent" />
                <line x1="20" x2="380" y1="55" y2="55" stroke="#475569" strokeWidth="3" />
                {range(marks + 1).map((i) => {
                    const n = task.min + i * task.step;
                    return (
                        <g key={n}>
                            <line x1={x(n)} x2={x(n)} y1={labelled(n) ? 43 : 48} y2={labelled(n) ? 67 : 62} stroke="#475569" strokeWidth="2" />
                            {labelled(n) && <text x={x(n)} y="86" textAnchor="middle" fontSize="15" fontWeight="800" fill="#334155">{show(n)}</text>}
                        </g>
                    );
                })}
                {task.mark !== undefined && (
                    <g>
                        <circle cx={x(task.mark)} cy="55" r="6" fill="#fff" stroke="#b45309" strokeWidth="3" />
                        <text x={x(task.mark)} y="34" textAnchor="middle" fontSize="13" fontWeight="800" fill="#b45309">{show(task.mark)}</text>
                    </g>
                )}
                {value !== null && <path d={`M${x(value)} 53 l-9 -20 h18 z`} fill="#0284c7" />}
                {value !== null && <circle cx={x(value)} cy="55" r="7" fill="#0284c7" />}
                {off && value !== null && <text x={x(value)} y="24" textAnchor="middle" fontSize="18" fontWeight="900" fill="#0369a1">{show(value)}</text>}
            </svg>
            <div className="flex justify-center gap-4 mt-2">
                <button type="button" onClick={() => move(-task.step)} disabled={off} aria-label="Move left" className={`w-16 h-12 flex items-center justify-center ${TILE} ${PLAIN}`}><WpArrowLeft /></button>
                <button type="button" onClick={() => move(task.step)} disabled={off} aria-label="Move right" className={`w-16 h-12 flex items-center justify-center ${TILE} ${PLAIN}`}><WpArrowRight /></button>
            </div>
        </div>
    );
}

function Order({ task, value, set, off }) {
    const art = task.items[0].art;
    const tall = art?.type === 'bar' && art.tall;
    const rows = art?.type === 'bar' && !art.tall;
    return (
        <div className={rows ? 'grid gap-2' : tall ? 'flex items-end justify-center gap-3' : 'grid grid-cols-2 sm:grid-cols-3 gap-2'}>
            {task.items.map((item) => {
                const place = value.indexOf(item.id);
                return (
                    <button key={item.id} type="button" disabled={off} data-item={item.id} aria-label={place < 0 ? item.label : `${item.label}, number ${place + 1}`}
                        onClick={() => set(place < 0 ? [...value, item.id] : value.filter((id) => id !== item.id))}
                        className={`relative min-h-16 p-2 flex gap-2 ${rows ? 'items-center pl-12' : 'flex-col items-center justify-end'} ${TILE} ${place < 0 ? PLAIN : CHOSEN}`}>
                        {place >= 0 && <span className="absolute left-2 top-2 w-7 h-7 rounded-full bg-sky-600 text-white text-sm flex items-center justify-center">{place + 1}</span>}
                        {item.art && <Art art={item.art} />}
                        {!item.art && <span className="text-2xl">{item.label}</span>}
                        {item.art && item.art.type !== 'bar' && <span className="text-sm">{item.label}</span>}
                    </button>
                );
            })}
        </div>
    );
}

function Plates({ task, value, set, off, guide }) {
    const left = task.total === undefined ? null : task.total - value.reduce((a, b) => a + b, 0);
    const change = (i, by) => set(value.map((n, j) => (j === i ? n + by : n)));
    return (
        <div>
            {left !== null && (
                <div className="flex flex-wrap justify-center gap-0.5 mb-3 min-h-8 p-1 rounded-2xl bg-amber-100" data-testid="pile" aria-label={`${left} left to share`}>
                    {range(left).map((i) => <Picture key={i} name={task.picture} className="w-6 h-6" />)}
                </div>
            )}
            <div className="grid grid-cols-3 gap-2">
                {value.map((n, i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                        <button type="button" onClick={() => change(i, 1)} disabled={off || left === 0 || n >= 12} aria-label={`Put one on plate ${i + 1}`} data-plate={i}
                            data-guide-start={i === 0 && !n ? guide : undefined}
                            className={`w-24 h-24 p-2 rounded-full bg-white border-4 border-slate-300 flex flex-wrap items-center content-center justify-center ${RING}`}>
                            {range(n).map((k) => <Picture key={k} name={task.picture} className={n > 6 ? 'w-4 h-4' : 'w-6 h-6'} />)}
                        </button>
                        <button type="button" onClick={() => change(i, -1)} disabled={off || !n} aria-label={`Take one off plate ${i + 1}`} className={`w-11 h-9 flex items-center justify-center ${TILE} ${PLAIN} disabled:opacity-35`}><WpMinus /></button>
                    </div>
                ))}
            </div>
        </div>
    );
}

function Strip({ parts, cols, filled, onTap, off, label }) {
    return (
        <div role="group" aria-label={label} className="grid mx-auto border-2 border-slate-700 rounded-md overflow-hidden w-full" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, maxWidth: parts === cols ? 420 : cols * 56 }}>
            {range(parts).map((i) => (onTap ? (
                <button key={i} type="button" data-part={i} aria-pressed={filled.includes(i)} aria-label={`Part ${i + 1}`} disabled={off} onClick={() => onTap(i)}
                    className={`${parts === cols ? 'h-16' : 'h-12'} border border-slate-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-sky-400 ${filled.includes(i) ? 'bg-sky-500' : 'bg-white'}`} />
            ) : (
                <span key={i} className={`h-10 border border-slate-700 ${filled.includes(i) ? 'bg-amber-400' : 'bg-white'}`} />
            )))}
        </div>
    );
}

function Shade({ task, value, set, off }) {
    return (
        <div className="space-y-3">
            {task.model && <Strip parts={task.model.parts} cols={task.model.parts} filled={range(task.model.shaded)} label={`${task.model.shaded} of ${task.model.parts} parts coloured`} />}
            <Strip parts={task.parts} cols={task.cols} filled={value} off={off} label="Your bar" onTap={(i) => set(value.includes(i) ? value.filter((v) => v !== i) : [...value, i])} />
        </div>
    );
}

function Face({ h, m, className }) {
    const hand = (turn, length, width, colour) => <line x1="50" y1="50" x2={50 + length * Math.sin(turn * 2 * Math.PI)} y2={50 - length * Math.cos(turn * 2 * Math.PI)} stroke={colour} strokeWidth={width} strokeLinecap="round" />;
    return (
        <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Clock face">
            <circle cx="50" cy="50" r="47" fill="#fff" stroke="#334155" strokeWidth="3" />
            {range(60).map((i) => <line key={i} x1="50" y1="5" x2="50" y2={i % 5 ? 7 : 9} stroke="#94a3b8" strokeWidth={i % 5 ? 0.6 : 1.4} transform={`rotate(${i * 6} 50 50)`} />)}
            {range(12).map((i) => <text key={i} x={50 + 34 * Math.sin(((i + 1) * Math.PI) / 6)} y={50 - 34 * Math.cos(((i + 1) * Math.PI) / 6) + 3.5} textAnchor="middle" fontSize="10" fontWeight="800" fill="#1e293b">{i + 1}</text>)}
            {hand(((h % 12) + m / 60) / 12, 21, 4.5, '#e11d48')}
            {hand(m / 60, 31, 2.8, '#0284c7')}
            <circle cx="50" cy="50" r="3" fill="#1e293b" />
        </svg>
    );
}

function Clock({ task, value, set, off }) {
    const { h, m } = value;
    return (
        <div className="flex flex-col items-center gap-2">
            <Face h={h} m={m} className="w-52 h-52 sm:w-64 sm:h-64" />
            <Stepper label="short hand" minusOff={off} plusOff={off} onMinus={() => set({ h: h === 1 ? 12 : h - 1, m })} onPlus={() => set({ h: h === 12 ? 1 : h + 1, m })}>
                <span className="w-28 text-center font-black text-rose-600">Short hand</span>
            </Stepper>
            <Stepper label="long hand" minusOff={off} plusOff={off} onMinus={() => set({ h, m: (m + 60 - task.step) % 60 })} onPlus={() => set({ h, m: (m + task.step) % 60 })}>
                <span className="w-28 text-center font-black text-sky-700">Long hand</span>
            </Stepper>
        </div>
    );
}

const two = (n) => String(n).padStart(2, '0');

function Digital({ task, value, set, off }) {
    const { h, m } = value;
    return (
        <div className="flex flex-col items-center gap-3">
            {task.face && <Face h={task.face.h} m={task.face.m} className="w-36 h-36" />}
            <output data-testid="digital" className="rounded-2xl bg-slate-800 text-emerald-300 font-mono font-black text-5xl px-6 py-2">{two(h)}:{two(m)}</output>
            <Stepper label="hours" minusOff={off} plusOff={off} onMinus={() => set({ h: (h + 23) % 24, m })} onPlus={() => set({ h: (h + 1) % 24, m })}>
                <span className="w-24 text-center font-black text-slate-600">Hours</span>
            </Stepper>
            <Stepper label="minutes" minusOff={off} plusOff={off} onMinus={() => set({ h, m: (m + 60 - task.step) % 60 })} onPlus={() => set({ h, m: (m + task.step) % 60 })}>
                <span className="w-24 text-center font-black text-slate-600">Minutes</span>
            </Stepper>
        </div>
    );
}

function Pieces({ task, value, set, off, guide }) {
    const label = (v) => task.pieces.find((p) => p.value === v)?.label || pounds(v);
    const draw = (v) => (task.money
        ? <MoneyPiece value={v} coinSize={44} noteWidth={76} />
        : <span className="px-3 py-2 rounded-lg bg-sky-100 text-sky-900 font-black text-sm whitespace-nowrap">{label(v)}</span>);
    return (
        <div className="space-y-3">
            <div className="min-h-28 rounded-2xl border-2 border-dashed border-slate-300 bg-white p-2 flex flex-wrap items-center content-center justify-center gap-1.5" data-testid="placed">
                {value.length === 0 && <span className="text-sm font-bold text-slate-400">{task.money ? 'Your money goes here.' : 'What you add goes here.'}</span>}
                {value.map((v, i) => (
                    <button key={i} type="button" disabled={off} aria-label={`Take back ${label(v)}`} onClick={() => set(value.filter((_, j) => j !== i))} className={`rounded-lg ${RING}`}>
                        {draw(v)}
                    </button>
                ))}
            </div>
            <div className="flex flex-wrap justify-center items-center gap-2">
                {task.pieces.map((p, i) => (
                    <button key={p.value} type="button" disabled={off || value.length >= 40} aria-label={`Add ${p.label}`} data-value={p.value} onClick={() => set([...value, p.value])}
                        data-guide-start={i === 0 && !value.length ? guide : undefined}
                        className={`min-w-12 min-h-12 p-1 flex items-center justify-center ${TILE} ${PLAIN} ${task.money && isNoteValue(p.value) ? 'px-2' : ''}`}>
                        {draw(p.value)}
                    </button>
                ))}
            </div>
        </div>
    );
}

function Grid({ task, value, set, off }) {
    const { rows, cols } = value;
    return (
        <div>
            {/* Tapping a square makes the rectangle that reaches it. */}
            <div className="grid mx-auto gap-px bg-slate-300 border border-slate-300 w-full" style={{ gridTemplateColumns: `repeat(${task.size}, minmax(0, 1fr))`, maxWidth: task.size * 34 }}>
                {range(task.size * task.size).map((i) => {
                    const r = Math.floor(i / task.size);
                    const c = i % task.size;
                    return <button key={i} type="button" disabled={off} data-cell={`${r + 1}x${c + 1}`} aria-label={`${r + 1} rows of ${c + 1}`} onClick={() => set({ rows: r + 1, cols: c + 1 })}
                        className={`aspect-square focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-amber-400 ${r < rows && c < cols ? 'bg-sky-500' : 'bg-white'}`} />;
                })}
            </div>
            <p role="status" className="mt-2 text-center font-black text-slate-700">{rows ? `${rows} ${rows === 1 ? 'row' : 'rows'} × ${cols} in each row` : 'Tap a square to make a rectangle.'}</p>
        </div>
    );
}

function Mirror({ task, value, set, off }) {
    const half = task.cols / 2;
    const given = task.given.map(([x, y]) => `${x},${y}`);
    return (
        <div className="grid mx-auto w-full max-w-xs border-2 border-slate-600" style={{ gridTemplateColumns: `repeat(${task.cols}, minmax(0, 1fr))` }}>
            {range(task.cols * task.rows).map((i) => {
                const x = i % task.cols;
                const y = Math.floor(i / task.cols);
                const key = `${x},${y}`;
                const on = given.includes(key) || value.includes(key);
                return <button key={key} type="button" data-square={key} disabled={off || x < half} aria-pressed={on} aria-label={`Square ${x + 1} across, ${y + 1} down`}
                    onClick={() => set(on ? value.filter((v) => v !== key) : [...value, key])}
                    className={`aspect-square border border-slate-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-amber-400 ${x === half ? 'border-l-4 border-l-rose-500' : ''} ${on ? (x < half ? 'bg-amber-400' : 'bg-sky-500') : 'bg-white'}`} />;
            })}
        </div>
    );
}

function Point({ task, value, set, off }) {
    const at = (x, y) => [30 + x * 40, 260 - y * 40];
    return (
        <svg viewBox="0 0 290 290" className="w-full max-w-xs mx-auto">
            {range(task.size + 1).map((i) => (
                <g key={i}>
                    <line x1={at(i, 0)[0]} x2={at(i, 0)[0]} y1="20" y2="260" stroke={i ? '#cbd5e1' : '#334155'} strokeWidth={i ? 1 : 3} />
                    <line x1="30" x2="270" y1={at(0, i)[1]} y2={at(0, i)[1]} stroke={i ? '#cbd5e1' : '#334155'} strokeWidth={i ? 1 : 3} />
                    <text x={at(i, 0)[0]} y="281" textAnchor="middle" fontSize="14" fontWeight="800" fill="#334155">{i}</text>
                    {i > 0 && <text x="14" y={at(0, i)[1] + 5} textAnchor="middle" fontSize="14" fontWeight="800" fill="#334155">{i}</text>}
                </g>
            ))}
            {value && <circle cx={at(...value)[0]} cy={at(...value)[1]} r="10" fill="#0284c7" />}
            {range((task.size + 1) ** 2).map((i) => {
                const x = i % (task.size + 1);
                const y = Math.floor(i / (task.size + 1));
                const press = () => !off && set([x, y]);
                return <circle key={i} cx={at(x, y)[0]} cy={at(x, y)[1]} r="19" fill="transparent" role="button" tabIndex={off ? -1 : 0} aria-label={`Point ${x} across, ${y} up`} data-point={`${x},${y}`}
                    onClick={press} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); press(); } }} className="cursor-pointer focus:outline-none focus-visible:stroke-sky-500" strokeWidth="3" />;
            })}
        </svg>
    );
}

// One thing at a time: tap the box it belongs in.
function Sort({ task, value, set, off }) {
    const next = task.items.find((item) => !value[item.id]);
    const remove = (id) => set(Object.fromEntries(Object.entries(value).filter(([key]) => key !== id)));
    return (
        <div className="space-y-3">
            <div className="h-28 flex flex-col items-center justify-center gap-1" data-testid="hands-sort" data-bin={next?.bin}>
                {next ? (
                    <motion.div key={next.id} initial={{ scale: 0.6 }} animate={{ scale: 1 }} className="flex flex-col items-center">
                        {next.art && <Art art={next.art} big />}
                        {/* A shape's name would give away its box. */}
                        {(!next.art || next.art.type === 'img') && <span className={`font-black text-slate-800 ${next.art ? 'text-lg' : 'text-2xl text-center'}`}>{next.label}</span>}
                    </motion.div>
                ) : <span className="text-sm font-bold text-slate-400">All sorted. Press Check.</span>}
            </div>
            <div className="grid grid-cols-2 gap-2">
                {task.bins.map((bin) => (
                    <div key={bin.id} className="last:odd:col-span-2 rounded-2xl border-2 border-slate-300 bg-white p-1.5 flex flex-col gap-1.5">
                        <button type="button" data-bin={bin.id} disabled={off || !next} onClick={() => set({ ...value, [next.id]: bin.id })}
                            className={`min-h-12 px-2 py-1 text-sm leading-tight first-letter:uppercase ${TILE} ${CHOSEN}`}>{bin.label}</button>
                        <div className="min-h-10 flex flex-wrap justify-center gap-1">
                            {task.items.filter((item) => value[item.id] === bin.id).map((item) => (
                                <button key={item.id} type="button" disabled={off} aria-label={`Take back ${item.label}`} onClick={() => remove(item.id)} className={`rounded-lg p-0.5 ${RING}`}>
                                    {item.art ? <Art art={item.art} /> : <span className="text-xs font-bold text-slate-700">{item.label}</span>}
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function Pick({ task, value, set, off }) {
    const count = task.options.length;
    return (
        <div className="space-y-4">
            {task.row && (
                <div className="flex flex-wrap justify-center items-center gap-1" aria-label="Pattern" role="img">
                    {task.row.map((art, i) => <Art key={i} art={art} />)}
                    <span className="w-9 h-9 rounded-lg border-2 border-dashed border-slate-400 flex items-center justify-center font-black text-slate-400">?</span>
                </div>
            )}
            <div className="grid gap-1 sm:gap-2" style={{ gridTemplateColumns: `repeat(${count === 9 ? 9 : count === 4 ? 2 : count}, minmax(0, 1fr))` }}>
                {task.options.map((o) => (
                    <button key={o.id} type="button" disabled={off} aria-pressed={value === o.id} aria-label={o.label} data-option={o.id} onClick={() => set(o.id)}
                        className={`min-h-16 flex items-center justify-center ${count === 9 ? 'p-0' : 'p-2'} ${TILE} ${value === o.id ? CHOSEN : PLAIN}`}>
                        {o.art ? (count === 9 ? <Picture name={o.art.name} className="w-7 h-7" /> : <Art art={o.art} big={o.art.type === 'scene'} />) : <span className="text-4xl">{o.label}</span>}
                    </button>
                ))}
            </div>
        </div>
    );
}

function Tally({ n }) {
    return (
        <span className="flex gap-2" role="img" aria-label={`Tally of ${n}`}>
            {range(Math.ceil(n / 5)).map((g) => {
                const marks = Math.min(5, n - g * 5);
                return (
                    <svg key={g} width="24" height="20" viewBox="0 0 24 20" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round">
                        {range(Math.min(4, marks)).map((i) => <line key={i} x1={3 + i * 6} x2={3 + i * 6} y1="2" y2="18" />)}
                        {marks === 5 && <line x1="0" y1="15" x2="24" y2="5" />}
                    </svg>
                );
            })}
        </span>
    );
}

const BAR_ROWS = 10;

function Bars({ task, value, set, off }) {
    return (
        <div className="space-y-3">
            <table className="mx-auto text-sm font-black text-slate-700">
                <tbody>
                    {task.labels.map((label, i) => (
                        <tr key={label} data-row={label}>
                            <th scope="row" className="pr-3 text-right font-black">{label}</th>
                            <td className="h-6">
                                {task.show === 'tally' && <Tally n={task.target[i]} />}
                                {task.show === 'table' && task.target[i]}
                                {task.show === 'pictogram' && <span className="flex gap-0.5" role="img" aria-label={`${task.target[i] / task.key} stars`}>{range(task.target[i] / task.key).map((k) => <Picture key={k} name="star" className="w-5 h-5" />)}</span>}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="flex justify-center gap-2 max-w-sm mx-auto">
                <div className="flex flex-col-reverse text-xs font-black text-slate-500" aria-hidden="true">
                    <span className="h-5" />
                    {range(BAR_ROWS).map((r) => <span key={r} className="h-5 flex items-start justify-end">{(r + 1) * task.step}</span>)}
                </div>
                {task.labels.map((label, i) => (
                    <div key={label} className="flex-1 min-w-0 flex flex-col-reverse">
                        <span className="h-5 text-[11px] font-black text-slate-600 text-center truncate">{label}</span>
                        {range(BAR_ROWS).map((r) => {
                            const level = (r + 1) * task.step;
                            return <button key={r} type="button" disabled={off} data-bar={`${i}:${level}`} aria-label={`${label}: ${level}`}
                                // Tapping the top of a bar takes one step off it, down to nothing.
                                onClick={() => set(value.map((v, j) => (j === i ? (v === level ? level - task.step : level) : v)))}
                                className={`h-5 border-t border-slate-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-amber-400 ${value[i] >= level ? 'bg-sky-500' : 'bg-white'}`} />;
                        })}
                    </div>
                ))}
            </div>
        </div>
    );
}

function Roman({ value, set, off }) {
    return (
        <div className="space-y-4">
            <output data-testid="roman" className="block min-h-20 rounded-2xl bg-amber-50 border-2 border-amber-300 text-center text-5xl font-serif font-black text-slate-800 py-4 break-all">{value}</output>
            <div className="flex justify-center gap-2">
                {['I', 'V', 'X', 'L', 'C'].map((letter) => (
                    <button key={letter} type="button" disabled={off || value.length >= 12} onClick={() => set(value + letter)} className={`w-12 h-14 text-2xl font-serif ${TILE} ${PLAIN}`}>{letter}</button>
                ))}
                <button type="button" disabled={off || !value} onClick={() => set(value.slice(0, -1))} aria-label="Delete a letter" className={`w-12 h-14 flex items-center justify-center ${TILE} ${PLAIN} disabled:opacity-35`}><WpBackspace /></button>
            </div>
        </div>
    );
}

function Balance({ task, value, set, off }) {
    const tilt = (Math.max(-5, Math.min(5, task.target - value)) * 3 * Math.PI) / 180;
    // The heavier side goes down; the pans hang level from the ends of the beam.
    const end = (side) => [130 + side * 90 * Math.cos(tilt), 40 - side * 90 * Math.sin(tilt)];
    const pan = (side, children) => {
        const [x, y] = end(side);
        return <g transform={`translate(${x} ${y})`}><path d="M0 0 L-34 46 H34 Z" fill="none" stroke="#64748b" strokeWidth="2" /><rect x="-38" y="46" width="76" height="7" rx="3" fill="#475569" />{children}</g>;
    };
    return (
        <div className="flex flex-col items-center gap-3">
            <svg viewBox="0 0 260 150" className="w-full max-w-sm" role="img" aria-label={value === task.target ? 'The pans are level' : value < task.target ? 'The left pan is lower' : 'The right pan is lower'}>
                <path d="M130 40 L112 145 H148 Z" fill="#94a3b8" />
                <line x1={end(-1)[0]} y1={end(-1)[1]} x2={end(1)[0]} y2={end(1)[1]} stroke="#334155" strokeWidth="6" strokeLinecap="round" />
                <circle cx="130" cy="40" r="6" fill="#f59e0b" />
                {pan(-1, <image href={src(task.picture)} x="-21" y="6" width="42" height="42" />)}
                {pan(1, range(value).map((i) => <rect key={i} x={-30 + (i % 5) * 12} y={35 - Math.floor(i / 5) * 12} width="10" height="10" rx="2" fill="#38bdf8" stroke="#0c4a6e" />))}
            </svg>
            <Stepper label="blocks" minusOff={off || !value} plusOff={off || value >= 12} onMinus={() => set(value - 1)} onPlus={() => set(value + 1)}>
                <span className="w-24 text-center font-black text-slate-700">{value} {value === 1 ? 'block' : 'blocks'}</span>
            </Stepper>
        </div>
    );
}

const BOARDS = { basket: Basket, blocks: Blocks, line: Line, order: Order, plates: Plates, shade: Shade, clock: Clock, digital: Digital, pieces: Pieces, array: Grid, mirror: Mirror, point: Point, sort: Sort, pick: Pick, bars: Bars, roman: Roman, balance: Balance };

const spoken = (text) => text.replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/−/g, ' minus ').replace(/…/g, ' and ');

/** One task as a step of the lesson player. */
export default function HandsOnStep({ shell, theme, task, index, count, run, read, onRight, onWrong, onNext, onBack, words }) {
    const { t, say } = words;
    const start = initialState(task);
    const [value, setValue] = useState(start);
    const [tries, setTries] = useState(0);
    const [result, setResult] = useState(''); // '', 'right', 'wrong' or 'shown'
    const Board = BOARDS[task.kind];
    const done = result === 'right' || result === 'shown';
    const changed = JSON.stringify(value) !== JSON.stringify(start)
        // A thing taken out again is still an answer to sort, but an incomplete one.
        && (task.kind !== 'sort' || Object.keys(value).length === task.items.length);

    const set = (next) => {
        setValue(next);
        setResult('');
    };
    const check = () => {
        if (isCorrect(task, value)) {
            setResult('right');
            playSfx('correct');
            onRight(tries === 0);
        } else {
            setResult('wrong');
            setTries((n) => n + 1);
            playSfx('incorrect');
            onWrong();
        }
    };
    const show = () => {
        setValue(solution(task));
        setResult('shown');
    };
    const next = <PlayButton data-guide={`hands-next-${index}`} onClick={onNext}>{t('next')} <WpArrowRight /></PlayButton>;

    const footer = result === 'right' ? (
        <Feedback type="correct" run={run} title={t('correctText')} message={say(tries ? 'You got there!' : 'First try — brilliant!')} inARow={t('in_a_row')}>{next}</Feedback>
    ) : result === 'shown' ? (
        <div className="flex items-center justify-between gap-3">
            <p role="status" className="font-black text-slate-600">This is one way to do it.</p>
            {next}
        </div>
    ) : (
        <div className="space-y-2">
            {result === 'wrong' && <p role="status" className="text-center font-black text-rose-600">Not yet. {task.hint}</p>}
            <div className="flex gap-2">
                <PlayButton tone="plain" onClick={onBack} aria-label="Back" className="!px-4"><WpArrowLeft /></PlayButton>
                {tries >= 2
                    ? <PlayButton tone="plain" onClick={show} className="!px-4">Show me</PlayButton>
                    : <PlayButton tone="plain" onClick={onNext} className="!px-4">{t('skip')}</PlayButton>}
                <PlayButton tone={theme.solid} onClick={check} disabled={!changed || result === 'wrong'} data-guide={changed ? `hands-check-${index}` : undefined} className="flex-1">Check</PlayButton>
            </div>
        </div>
    );

    return (
        <LearnShell {...shell} footer={footer} footerTone={result === 'right' ? 'bg-emerald-50' : 'bg-white'}>
            <div data-testid="hands-on" data-kind={task.kind}>
                <p className={`font-black uppercase tracking-widest text-xs mb-2 ${theme.text}`}>{say('Your turn')} · {index + 1} / {count}</p>
                <div className="flex items-start gap-3 mb-4">
                    <AudioPlayer text={spoken(task.prompt)} autoPlay={read.auto} customClassName={`shrink-0 w-12 h-12 rounded-2xl ${theme.solid} text-white flex items-center justify-center border-b-[5px] border-black/25`} />
                    <h2 className={`flex-1 min-w-0 font-black text-slate-800 leading-snug ${task.prompt.length > 70 ? 'text-base sm:text-xl' : 'text-xl sm:text-2xl'}`}>{task.prompt}</h2>
                </div>
                <Board task={task} value={value} set={set} off={done} guide={index === 0 ? `hands-${task.kind}` : undefined} />
            </div>
        </LearnShell>
    );
}
