// Free maths practice, pre-school to Grade 10. Questions are made here in the
// browser, so nothing needs an account and nothing is sent anywhere.
//
// A question is { text, say, answer, choices?, pictures?, shape?, hint }.
// Without choices the answer is typed on the number pad.

const int = (rnd, low, high) => low + Math.floor(rnd() * (high - low + 1));
const pick = (rnd, list) => list[Math.floor(rnd() * list.length)];

export function shuffle(rnd, list) {
    const out = [...list];
    for (let i = out.length - 1; i > 0; i -= 1) {
        const j = Math.floor(rnd() * (i + 1));
        [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
}

const SPOKEN = [[/×/g, ' times '], [/÷/g, ' divided by '], [/−/g, ' minus '], [/\+/g, ' plus '], [/=\s*\?/g, ' equals what?'], [/=/g, ' equals '], [/²/g, ' squared'], [/³/g, ' cubed'], [/√/g, ' the square root of '], [/°/g, ' degrees'], [/π/g, 'pie']];
const spoken = (text) => SPOKEN.reduce((out, [sign, word]) => out.replace(sign, word), text).replace(/\s+/g, ' ').trim();

const ask = (text, answer, hint, extra = {}) => ({ text, say: spoken(text), answer: String(answer), hint, ...extra });

// The right answer among three wrong ones. `spare` fills any gap left by
// wrong answers that turned out to repeat.
function options(rnd, answer, wrong, spare = () => null) {
    const out = [String(answer)];
    const add = (value) => { if (value !== null && value !== undefined && !out.includes(String(value)) && out.length < 4) out.push(String(value)); };
    wrong.forEach(add);
    for (let i = 0; i < 40 && out.length < 4; i += 1) add(spare(i));
    return shuffle(rnd, out);
}
const near = (rnd, answer, hint, text, extra = {}) =>
    ask(text, answer, hint, { ...extra, choices: options(rnd, answer, shuffle(rnd, [answer - 1, answer + 1, answer - 2, answer + 2].filter((n) => n >= 0)), (i) => answer + 3 + i) });

const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const fraction = (n, d) => {
    const g = gcd(n, d) || 1;
    return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`;
};
// Wrong fractions are dropped if they are worth the same as the right one.
const value = (text) => { const [n, d = 1] = text.split('/').map(Number); return n / d; };
const fractionAsk = (rnd, text, n, d, wrong, hint) => {
    const answer = fraction(n, d);
    const others = wrong.map(([a, b]) => fraction(a, b)).filter((w) => Math.abs(value(w) - value(answer)) > 1e-9);
    return ask(text, answer, hint, { choices: options(rnd, answer, others, (i) => fraction(n + i + 1, d + i + 2) === answer ? null : fraction(n + i + 1, d + i + 2)) });
};

const signed = (n) => (n < 0 ? `−${-n}` : `${n}`);
const term = (n) => (n < 0 ? `− ${-n}` : `+ ${n}`);
const brackets = (a, b) => `(x ${term(a)})(x ${term(b)})`;

const PICTURES = ['red-apple', 'star', 'fish', 'balloon', 'banana', 'strawberry', 'butterfly', 'duck'];
const SHAPES = ['circle', 'square', 'triangle', 'rectangle', 'star'];

// The four operations, at every level. Each entry makes one sum for the level
// at that place in LEVELS (0 is pre-school).
const sum = (a, sign, b, answer, hint) => ask(`${a} ${sign} ${b} = ?`, answer, hint);
const tenths = (rnd, low, high) => int(rnd, low, high) / 10;
const round2 = (n) => Math.round(n * 100) / 100;
const addSum = (a, b) => sum(signed(a), '+', b < 0 ? `(${signed(b)})` : b, round2(a + b), b < 0 ? 'Adding a negative number moves you left.' : `Start at ${signed(a)} and count on ${b}.`);
const takeSum = (a, b) => sum(signed(a), '−', b < 0 ? `(${signed(b)})` : b, round2(a - b), b < 0 ? 'Taking away a negative number is the same as adding.' : `Start at ${signed(a)} and count back ${b}.`);
const timesSum = (a, b) => sum(signed(a), '×', b < 0 ? `(${signed(b)})` : b, round2(a * b), a < 0 || b < 0 ? 'Same signs make a positive answer, different signs a negative one.' : `Think of ${a} groups of ${b}.`);
// Built from the answer backwards, so it always divides exactly.
const divideSum = (by, q) => sum(signed(round2(by * q)), '÷', by < 0 ? `(${signed(by)})` : by, round2(q), `What times ${signed(by)} makes ${signed(round2(by * q))}?`);
const notZero = (rnd, low, high) => int(rnd, low, high) || low;

const ADD = [
    (rnd) => { const a = int(rnd, 1, 5); const b = int(rnd, 1, 4); const name = pick(rnd, PICTURES); return near(rnd, a + b, 'Count all the pictures.', `${a} + ${b} = ?`, { pictures: [{ name, count: a }, { name, count: b }], sign: '+' }); },
    (rnd) => { const a = int(rnd, 1, 10); const b = int(rnd, 1, 10); return near(rnd, a + b, `Start at ${a} and count on ${b}.`, `${a} + ${b} = ?`); },
    (rnd) => { const a = int(rnd, 11, 69); return addSum(a, int(rnd, 5, 99 - a)); },
    (rnd) => { const a = int(rnd, 100, 699); return addSum(a, int(rnd, 100, 999 - a)); },
    (rnd) => addSum(int(rnd, 1000, 7999), int(rnd, 200, 1999)),
    (rnd) => addSum(int(rnd, 10000, 79999), int(rnd, 1000, 19999)),
    (rnd) => addSum(tenths(rnd, 15, 999), tenths(rnd, 15, 999)),
    (rnd) => addSum(notZero(rnd, -30, 30), int(rnd, 2, 30)),
    (rnd) => addSum(notZero(rnd, -60, 60), notZero(rnd, -40, 40)),
    (rnd) => addSum(tenths(rnd, -500, 500) || 1.5, tenths(rnd, -300, 300) || 2.5),
    (rnd) => addSum(round2(int(rnd, -2000, 2000) / 100) || 1.25, round2(int(rnd, -2000, 2000) / 100) || 2.75),
];
const TAKE = [
    (rnd) => { const a = int(rnd, 3, 9); const b = int(rnd, 1, a - 1); return near(rnd, a - b, 'Count the pictures that are not crossed out.', `${a} − ${b} = ?`, { pictures: [{ name: pick(rnd, PICTURES), count: a, gone: b }] }); },
    (rnd) => { const a = int(rnd, 5, 20); const b = int(rnd, 1, a - 1); return near(rnd, a - b, `Start at ${a} and count back ${b}.`, `${a} − ${b} = ?`); },
    (rnd) => { const a = int(rnd, 30, 99); return takeSum(a, int(rnd, 5, a - 5)); },
    (rnd) => { const a = int(rnd, 300, 999); return takeSum(a, int(rnd, 100, a - 100)); },
    (rnd) => takeSum(int(rnd, 3000, 9999), int(rnd, 200, 2999)),
    (rnd) => takeSum(int(rnd, 30000, 99999), int(rnd, 1000, 29999)),
    (rnd) => { const a = int(rnd, 200, 999); return takeSum(a / 10, tenths(rnd, 15, a - 10)); },
    (rnd) => takeSum(notZero(rnd, -20, 20), int(rnd, 2, 30)),
    (rnd) => takeSum(notZero(rnd, -60, 60), notZero(rnd, -40, 40)),
    (rnd) => takeSum(tenths(rnd, -500, 500) || 1.5, tenths(rnd, -300, 300) || 2.5),
    (rnd) => takeSum(round2(int(rnd, -2000, 2000) / 100) || 1.25, round2(int(rnd, -2000, 2000) / 100) || 2.75),
];
const TIMES = [
    (rnd) => { const groups = int(rnd, 2, 3); const each = int(rnd, 1, 3); const name = pick(rnd, PICTURES); return near(rnd, groups * each, 'Count the pictures in every group.', `${groups} groups of ${each}. How many altogether?`, { pictures: Array.from({ length: groups }, () => ({ name, count: each })) }); },
    (rnd) => { const a = int(rnd, 2, 5); const b = pick(rnd, [2, 5, 10]); return near(rnd, a * b, `Count in ${b}s, ${a} times.`, `${a} × ${b} = ?`); },
    (rnd) => timesSum(int(rnd, 1, 10), pick(rnd, [2, 3, 4, 5, 10])),
    (rnd) => timesSum(int(rnd, 2, 12), int(rnd, 2, 12)),
    (rnd) => { const a = int(rnd, 13, 99); const b = int(rnd, 3, 9); return ask(`${a} × ${b} = ?`, a * b, `Work out ${a - (a % 10)} × ${b} and ${a % 10} × ${b}, then add.`); },
    (rnd) => { const a = int(rnd, 12, 79); const b = int(rnd, 11, 39); return ask(`${a} × ${b} = ?`, a * b, `Multiply by ${b - (b % 10)}, then by ${b % 10}, and add.`); },
    (rnd) => timesSum(tenths(rnd, 12, 99), int(rnd, 3, 12)),
    (rnd) => timesSum(notZero(rnd, -12, 12), int(rnd, 2, 12)),
    (rnd) => timesSum(notZero(rnd, -15, 15), notZero(rnd, -12, 12)),
    (rnd) => timesSum(tenths(rnd, 11, 99), tenths(rnd, 2, 9)),
    (rnd) => timesSum(tenths(rnd, -250, -11), int(rnd, 11, 25)),
];
const DIVIDE = [
    (rnd) => { const plates = int(rnd, 2, 3); const each = int(rnd, 1, 3); return near(rnd, each, 'Give one to each plate until none are left.', `Share ${plates * each} between ${plates} plates. How many on each?`, { pictures: [{ name: pick(rnd, PICTURES), count: plates * each }] }); },
    (rnd) => { const by = pick(rnd, [2, 5, 10]); const q = int(rnd, 1, 5); return near(rnd, q, `How many ${by}s make ${by * q}?`, `${by * q} ÷ ${by} = ?`); },
    (rnd) => divideSum(pick(rnd, [2, 3, 4, 5, 10]), int(rnd, 1, 10)),
    (rnd) => divideSum(int(rnd, 2, 12), int(rnd, 2, 12)),
    (rnd) => divideSum(int(rnd, 3, 9), int(rnd, 12, 60)),
    (rnd) => divideSum(int(rnd, 3, 9), int(rnd, 40, 150)),
    (rnd) => divideSum(int(rnd, 12, 30), int(rnd, 8, 40)),
    (rnd) => divideSum(notZero(rnd, -12, 12), int(rnd, 2, 15)),
    (rnd) => divideSum(notZero(rnd, -15, 15), notZero(rnd, -20, 20)),
    (rnd) => divideSum(tenths(rnd, 2, 9), int(rnd, 3, 40)),
    (rnd) => divideSum(int(rnd, -25, -12), tenths(rnd, 11, 99)),
];

export const OPERATIONS = [
    { id: 'add', name: 'Addition', sign: '+', sums: ADD },
    { id: 'take', name: 'Subtraction', sign: '−', sums: TAKE },
    { id: 'times', name: 'Multiplication', sign: '×', sums: TIMES },
    { id: 'divide', name: 'Division', sign: '÷', sums: DIVIDE },
];

const topic = (id, name, make) => ({ id, name, make });

const EXTRAS = [
    {
        id: 'preschool', name: 'Pre-school', ages: '3–5',
        topics: [
            topic('count', 'Count the pictures', (rnd) => {
                const n = int(rnd, 1, 9);
                return near(rnd, n, 'Touch each picture once and count out loud.', 'How many can you count?', { pictures: [{ name: pick(rnd, PICTURES), count: n }] });
            }),
            topic('more', 'Which has more?', (rnd) => {
                const [first, second] = shuffle(rnd, PICTURES);
                const a = int(rnd, 1, 8);
                const b = a + (a > 4 ? -int(rnd, 1, 3) : int(rnd, 1, 3));
                const word = (name) => name.replace('red-', '').replace(/y$/, 'ie').replace(/fish$/, 'fishe') + 's';
                return ask('Which group has more?', a > b ? word(first) : word(second), 'Count both groups. The bigger number has more.', { pictures: [{ name: first, count: a }, { name: second, count: b }], choices: [word(first), word(second)] });
            }),
            topic('next', 'What comes next?', (rnd) => {
                const n = int(rnd, 1, 7);
                return near(rnd, n + 3, 'Say the numbers in order.', `${n}, ${n + 1}, ${n + 2}, ?`);
            }),
            topic('shapes', 'Name the shape', (rnd) => {
                const shape = pick(rnd, SHAPES);
                return ask('What shape is this?', shape, 'Look at its sides and corners.', { shape, choices: options(rnd, shape, shuffle(rnd, SHAPES)) });
            }),
        ],
    },
    {
        id: 'grade-1', name: 'Grade 1', ages: '5–6',
        topics: [
            topic('order', 'Before and after', (rnd) => {
                const n = int(rnd, 2, 98); const after = rnd() < 0.5;
                return near(rnd, after ? n + 1 : n - 1, after ? 'After means one more.' : 'Before means one less.', `Which number comes ${after ? 'after' : 'before'} ${n}?`);
            }),
            topic('skip', 'Counting in 2s, 5s and 10s', (rnd) => {
                const step = pick(rnd, [2, 5, 10]); const start = step * int(rnd, 1, 5);
                return ask(`${start}, ${start + step}, ${start + step * 2}, ?`, start + step * 3, `Add ${step} each time.`, { choices: options(rnd, start + step * 3, [start + step * 3 + 1, start + step * 4, start + step * 2 + 1], (i) => start + step * 3 + i + 2) });
            }),
        ],
    },
    {
        id: 'grade-2', name: 'Grade 2', ages: '6–7',
        topics: [
        ],
    },
    {
        id: 'grade-3', name: 'Grade 3', ages: '7–8',
        topics: [
            topic('part', 'A fraction of a number', (rnd) => { const d = pick(rnd, [2, 3, 4, 5, 10]); const q = int(rnd, 2, 12); return ask(`What is 1/${d} of ${d * q}?`, q, `Split ${d * q} into ${d} equal parts.`); }),
        ],
    },
    {
        id: 'grade-4', name: 'Grade 4', ages: '8–9',
        topics: [
            topic('remainder', 'Remainders', (rnd) => { const d = int(rnd, 3, 9); const q = int(rnd, 3, 12); const r = int(rnd, 1, d - 1); return ask(`What is the remainder when ${d * q + r} is divided by ${d}?`, r, `Find the biggest multiple of ${d} that fits.`); }),
            topic('round', 'Rounding', (rnd) => {
                const to = pick(rnd, [10, 100, 1000]); const n = int(rnd, to + 1, to * 90);
                return ask(`Round ${n} to the nearest ${to}.`, Math.round(n / to) * to, 'Look at the digit to the right. 5 or more rounds up.');
            }),
            topic('perimeter', 'Perimeter', (rnd) => { const a = int(rnd, 3, 25); const b = int(rnd, 2, 20); return ask(`A rectangle is ${a} cm long and ${b} cm wide. What is its perimeter in cm?`, 2 * (a + b), 'Add all four sides.'); }),
        ],
    },
    {
        id: 'grade-5', name: 'Grade 5', ages: '9–10',
        topics: [
            topic('fractions', 'Adding fractions', (rnd) => {
                const d = int(rnd, 5, 12); const a = int(rnd, 1, d - 2); const b = int(rnd, 1, d - 1 - a);
                return fractionAsk(rnd, `${a}/${d} + ${b}/${d} = ?`, a + b, d, [[a + b, d * 2], [a + b + 1, d], [a * b, d], [a + b - 1 || d, d]], 'The bottom number stays the same. Add the top numbers.');
            }),
            topic('decimals', 'Decimals', (rnd) => { const a = int(rnd, 11, 99); const b = int(rnd, 11, 99); return ask(`${a / 10} + ${b / 10} = ?`, (a + b) / 10, 'Line up the decimal points.'); }),
            topic('area', 'Area', (rnd) => { const a = int(rnd, 4, 20); const b = int(rnd, 3, 15); return ask(`A rectangle is ${a} m long and ${b} m wide. What is its area in square metres?`, a * b, 'Area is length times width.'); }),
        ],
    },
    {
        id: 'grade-6', name: 'Grade 6', ages: '10–11',
        topics: [
            topic('percent', 'Percentages', (rnd) => { const p = pick(rnd, [10, 20, 25, 50, 75]); const n = 20 * int(rnd, 2, 30); return ask(`What is ${p}% of ${n}?`, (p * n) / 100, `10% of ${n} is ${n / 10}. Build the answer from that.`); }),
            topic('order', 'Order of operations', (rnd) => { const a = int(rnd, 2, 20); const b = int(rnd, 2, 9); const c = int(rnd, 2, 9); return ask(`${a} + ${b} × ${c} = ?`, a + b * c, 'Multiply before you add.'); }),
            topic('ratio', 'Ratio', (rnd) => {
                const [a, b] = pick(rnd, [[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5]]); const k = int(rnd, 2, 9);
                return ask(`Write ${a * k} : ${b * k} in its simplest form.`, `${a} : ${b}`, `Divide both numbers by ${k}.`, { choices: options(rnd, `${a} : ${b}`, [`${b} : ${a}`, `${a + 1} : ${b + 1}`, `${a} : ${b + 1}`, `${a + 1} : ${b}`]) });
            }),
            topic('unlike', 'Different denominators', (rnd) => {
                const [b, d] = pick(rnd, [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7]]); const a = 1; const c = int(rnd, 1, d - 1);
                return fractionAsk(rnd, `${a}/${b} + ${c}/${d} = ?`, a * d + c * b, b * d, [[a + c, b + d], [a + c, b * d], [a * d + c * b + 1, b * d], [a * d + c * b, b + d]], 'First give both fractions the same denominator.');
            }),
        ],
    },
    {
        id: 'grade-7', name: 'Grade 7', ages: '11–12',
        topics: [
            topic('negative', 'Negative numbers', (rnd) => {
                const a = int(rnd, -12, 12); const b = int(rnd, 2, 15); const plus = rnd() < 0.5;
                return ask(`${signed(a)} ${plus ? '+' : '−'} ${b} = ?`, plus ? a + b : a - b, `Start at ${signed(a)} on a number line and move ${plus ? 'right' : 'left'}.`);
            }),
            topic('equation', 'Solving equations', (rnd) => {
                const x = int(rnd, 2, 15); const k = int(rnd, 2, 9);
                if (rnd() < 0.5) return ask(`x + ${k} = ${x + k}. What is x?`, x, `Take ${k} from both sides.`);
                return ask(`${k}x = ${k * x}. What is x?`, x, `Divide both sides by ${k}.`);
            }),
            topic('angles', 'Angles', (rnd) => {
                if (rnd() < 0.5) { const a = int(rnd, 25, 155); return ask(`Two angles lie on a straight line. One is ${a}°. What is the other, in degrees?`, 180 - a, 'Angles on a straight line add up to 180°.'); }
                const a = int(rnd, 30, 80); const b = int(rnd, 30, 80); return ask(`A triangle has angles of ${a}° and ${b}°. What is the third angle, in degrees?`, 180 - a - b, 'The angles of a triangle add up to 180°.');
            }),
            topic('mean', 'Mean', (rnd) => {
                const mean = int(rnd, 6, 30); const x = int(rnd, 1, 4); const y = int(rnd, 1, 4);
                const list = shuffle(rnd, [mean - x, mean + x, mean - y, mean + y, mean]);
                return ask(`What is the mean of ${list.join(', ')}?`, mean, 'Add them all, then divide by how many there are.');
            }),
        ],
    },
    {
        id: 'grade-8', name: 'Grade 8', ages: '12–13',
        topics: [
            topic('twostep', 'Two-step equations', (rnd) => { const x = int(rnd, -6, 12); const a = int(rnd, 2, 9); const b = int(rnd, 1, 20); return ask(`${a}x + ${b} = ${signed(a * x + b)}. What is x?`, x, `Take ${b} from both sides, then divide by ${a}.`); }),
            topic('powers', 'Powers and roots', (rnd) => {
                const n = int(rnd, 2, 15);
                if (rnd() < 0.5) return ask(`√${n * n} = ?`, n, 'Which number times itself gives this?');
                if (rnd() < 0.5) return ask(`${n}² = ?`, n * n, `Multiply ${n} by itself.`);
                const m = int(rnd, 2, 6); return ask(`${m}³ = ?`, m ** 3, `Work out ${m} × ${m} × ${m}.`);
            }),
            topic('change', 'Percentage change', (rnd) => {
                const p = pick(rnd, [5, 10, 20, 25, 30]); const n = 20 * int(rnd, 3, 40); const up = rnd() < 0.5;
                return ask(`${up ? 'Increase' : 'Decrease'} ${n} by ${p}%.`, n + (up ? 1 : -1) * (n * p) / 100, `Find ${p}% of ${n}, then ${up ? 'add' : 'subtract'} it.`);
            }),
            topic('circle', 'Circumference', (rnd) => { const r = 7 * int(rnd, 1, 8); return ask(`A circle has radius ${r} cm. Using π = 22/7, what is its circumference in cm?`, (2 * 22 * r) / 7, 'Circumference is 2 × π × radius.'); }),
        ],
    },
    {
        id: 'grade-9', name: 'Grade 9', ages: '13–14',
        topics: [
            topic('expand', 'Expanding brackets', (rnd) => {
                const a = int(rnd, 2, 9); const b = int(rnd, 1, 9); const answer = `${a}x + ${a * b}`;
                return ask(`Expand ${a}(x + ${b})`, answer, `Multiply both terms inside by ${a}.`, { choices: options(rnd, answer, [`${a}x + ${b}`, `x + ${a * b}`, `${a}x + ${a + b}`], (i) => `${a}x + ${a * b + i + 1}`) });
            }),
            topic('pair', 'Simultaneous equations', (rnd) => { const y = int(rnd, 1, 9); const x = y + int(rnd, 1, 9); return ask(`x + y = ${x + y} and x − y = ${x - y}. What is x?`, x, 'Add the two equations together.'); }),
            topic('pythagoras', 'Pythagoras', (rnd) => {
                const [a, b, c] = pick(rnd, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]).map((n, i, all) => n * (all[2] < 14 ? int(() => 0.34, 1, 3) : 1));
                return rnd() < 0.5
                    ? ask(`A right-angled triangle has shorter sides ${a} cm and ${b} cm. How long is the longest side, in cm?`, c, 'Square both sides, add, then take the square root.')
                    : ask(`A right-angled triangle has longest side ${c} cm and another side ${a} cm. How long is the third side, in cm?`, b, 'Square both, subtract, then take the square root.');
            }),
            topic('standard', 'Standard form', (rnd) => {
                const d = int(rnd, 11, 99) / 10; const p = int(rnd, 3, 6); const answer = `${d} × 10^${p}`;
                return ask(`Write ${Math.round(d * 10 ** p).toLocaleString('en-GB')} in standard form.`, answer, 'The first number must be between 1 and 10.', { choices: options(rnd, answer, [`${d} × 10^${p - 1}`, `${d} × 10^${p + 1}`, `${Math.round(d * 10)} × 10^${p - 1}`]) });
            }),
        ],
    },
    {
        id: 'grade-10', name: 'Grade 10', ages: '14–15',
        topics: [
            topic('factorise', 'Factorising quadratics', (rnd) => {
                const a = int(rnd, 1, 8); const b = int(rnd, 1, 8); const answer = brackets(Math.min(a, b), Math.max(a, b));
                return ask(`Factorise x² + ${a + b}x + ${a * b}`, answer, `Find two numbers that add to ${a + b} and multiply to ${a * b}.`, { choices: options(rnd, answer, [brackets(-a, -b), brackets(1, a * b === a + b ? a * b + 1 : a * b), brackets(a, -b)], (i) => brackets(a + i + 1, b + i + 1)) });
            }),
            topic('roots', 'Solving quadratics', (rnd) => {
                const a = int(rnd, 1, 6); const b = a + int(rnd, 1, 5); const roots = (p, q) => `x = ${signed(p)} or ${signed(q)}`;
                return ask(`Solve x² − ${a + b}x + ${a * b} = 0`, roots(a, b), 'Factorise first, then make each bracket zero.', { choices: options(rnd, roots(a, b), [roots(-a, -b), roots(a, -b), roots(-a, b)]) });
            }),
            topic('trig', 'Trigonometry', (rnd) => {
                const [q, answer] = pick(rnd, [['sin 30°', '1/2'], ['cos 60°', '1/2'], ['tan 45°', '1'], ['sin 90°', '1'], ['cos 0°', '1'], ['sin 0°', '0'], ['cos 90°', '0'], ['sin 60°', '√3/2'], ['cos 30°', '√3/2'], ['sin 45°', '√2/2'], ['tan 60°', '√3'], ['tan 30°', '√3/3']]);
                return ask(`${q} = ?`, answer, 'Draw the 30-60-90 or 45-45-90 triangle.', { choices: options(rnd, answer, shuffle(rnd, ['0', '1/2', '1', '√3/2', '√2/2', '√3', '√3/3'])) });
            }),
            topic('chance', 'Probability', (rnd) => {
                const red = int(rnd, 2, 7); const blue = int(rnd, 2, 7); const all = red + blue;
                return fractionAsk(rnd, `A bag has ${red} red and ${blue} blue balls. What is the probability of picking a red one?`, red, all, [[red, blue], [blue, all], [1, all], [red + 1, all]], 'Red balls out of all the balls.');
            }),
        ],
    },
];

export const LEVELS = EXTRAS.map((level, i) => ({
    ...level,
    topics: [...OPERATIONS.map((op) => ({ ...topic(op.id, op.name, op.sums[i]), operation: true })), ...level.topics],
}));

export const ROUND = 10;

export const MIXED = { id: 'mixed', name: 'A bit of everything' };

/** A round of different questions from one topic, or from all of a level's. */
export function makeRound(levelId, topicId, rnd = Math.random) {
    const level = LEVELS.find((l) => l.id === levelId) || LEVELS[0];
    const chosen = level.topics.filter((t) => t.id === topicId);
    const topics = chosen.length ? chosen : shuffle(rnd, level.topics);
    const questions = [];
    const seen = new Set();
    for (let i = 0; questions.length < ROUND && i < 200; i += 1) {
        const question = topics[questions.length % topics.length].make(rnd);
        const key = JSON.stringify([question.text, question.pictures, question.shape]);
        // A small topic can run out of different questions: allow repeats then.
        if (seen.has(key) && i < 100) continue;
        seen.add(key);
        questions.push(question);
    }
    return questions;
}

/** Typed numbers count however they are written: "05" is 5, "2.50" is 2.5. */
export function isRight(question, given) {
    const text = String(given).trim().replace('−', '-');
    if (question.choices) return String(given) === question.answer;
    return text !== '' && Number(text) === Number(question.answer);
}
