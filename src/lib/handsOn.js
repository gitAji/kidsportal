// Hands-on maths practice for Grades 1 to 3: the child builds, shades, shares,
// sorts or sets something, and it can be right or wrong. Every built-in maths
// lesson in those grades has an entry in LESSONS. Numbers are new each time.
//
// A task is { kind, prompt, hint, ...what that kind needs }. `initialState`,
// `isCorrect` and `solution` say what the child starts with, what counts, and
// what "Show me" puts on screen. The drawing is in components/learn/HandsOn.js.

export const ROUNDS = 4;

const int = (rnd, low, high) => low + Math.floor(rnd() * (high - low + 1));
const pick = (rnd, list) => list[Math.floor(rnd() * list.length)];
const shuffle = (rnd, list) => {
    const out = [...list];
    for (let i = out.length - 1; i > 0; i -= 1) {
        const j = Math.floor(rnd() * (i + 1));
        [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
};
const some = (rnd, list, n) => shuffle(rnd, list).slice(0, n);
const numbers = (rnd, n, low, high) => some(rnd, Array.from({ length: high - low + 1 }, (_, i) => low + i), n);
const range = (n) => Array.from({ length: n }, (_, i) => i);

export const pounds = (pence) => (pence < 100 ? `${pence}p` : `£${(pence / 100).toFixed(pence % 100 ? 2 : 0)}`);

// ---- One builder for each kind of activity ----

const basket = (picture, many, start, target, prompt, extra = {}) =>
    ({ kind: 'basket', picture, many, start, target, prompt, hint: 'Count one at a time as you add.', ...extra });

const blocks = (places, target, prompt, hint = 'Fill the biggest column first.') => ({ kind: 'blocks', places, target, prompt, hint });

// `target` and the ends are whole steps; `scale` 10 shows them as tenths.
const line = (min, max, target, prompt, extra = {}) =>
    ({ kind: 'line', min, max, step: 1, scale: 1, target, prompt, hint: 'Start at a number you can see and count along.', ...extra });

const order = (rnd, inOrder, prompt, hint = 'Find the first one, then the next.') => {
    const items = inOrder.map((item, i) => ({ id: `i${i}`, ...item }));
    let shown = shuffle(rnd, items);
    // Never hand it over already in order.
    if (shown.every((item, i) => item.id === `i${i}`)) shown = [...shown.slice(1), shown[0]];
    return { kind: 'order', items: shown, answer: items.map((i) => i.id), prompt, hint };
};
const orderNumbers = (rnd, list, down = false) =>
    order(rnd, [...list].sort((a, b) => (down ? b - a : a - b)).map((n) => ({ label: String(n) })),
        down ? 'Tap the numbers from biggest to smallest.' : 'Tap the numbers from smallest to biggest.', 'Look at the hundreds, then the tens, then the ones.');

// `total` is the pile to share out; without it there is as much as the child wants.
const plates = (count, each, picture, prompt, hint = 'Give each plate one, then go round again.', total) => ({ kind: 'plates', count, each, picture, total, prompt, hint });

const shade = (parts, target, prompt, extra = {}) =>
    ({ kind: 'shade', parts, cols: parts, target, prompt, hint: 'Count the equal parts.', ...extra });

const clock = (h, m, step, prompt) => ({ kind: 'clock', target: { h, m }, step, prompt, hint: 'The short hand shows the hour. The long hand shows the minutes.' });
const digital = (h, m, prompt, extra = {}) => ({ kind: 'digital', target: { h, m }, step: 5, prompt, hint: 'After midday, add 12 to the hour.', ...extra });

const COINS = [1, 2, 5, 10, 20, 50, 100, 200];
const money = (values, target, prompt, hint = 'Start with the biggest coin that fits.') =>
    ({ kind: 'pieces', money: true, pieces: values.map((value) => ({ value, label: pounds(value) })), target, unit: 'money', prompt, hint });
const pieces = (unit, list, target, prompt, hint = 'Start with the biggest one that fits.') =>
    ({ kind: 'pieces', pieces: list.map(([value, label]) => ({ value, label })), target, unit, prompt, hint });

const array = (size, goal, prompt, hint = 'Count the rows, then how many are in one row.') => ({ kind: 'array', size, goal, prompt, hint });
const times = (size, a, b) => array(size, { factors: [a, b] }, `Make ${a} × ${b} with squares.`, `${a} rows with ${b} in each row, or the other way round.`);

const sort = (rnd, bins, list, prompt, hint = 'Look at one thing at a time.') => {
    const items = shuffle(rnd, list).map(([label, art, bin], i) => ({ id: `s${i}`, label, art, bin }));
    return { kind: 'sort', bins: bins.map(([id, label]) => ({ id, label })), items, prompt, hint };
};
// A few from each basket, so that no basket is left empty.
const sortSome = (rnd, bins, list, prompt, perBin = 2, hint) =>
    sort(rnd, bins, bins.flatMap(([id]) => some(rnd, list.filter((i) => i[2] === id), perBin)), prompt, hint);

// `options` are [label, art]; the first one is right. `keep` leaves them as given.
const choose = (rnd, options, prompt, { row, keep, answer = 0, hint = 'Look at each one carefully.' } = {}) => {
    const all = options.map(([label, art], i) => ({ id: `o${i}`, label, art }));
    return { kind: 'pick', options: keep ? all : shuffle(rnd, all), answer: `o${answer}`, row, prompt, hint };
};

const bars = (labels, values, show, prompt, extra = {}) =>
    ({ kind: 'bars', labels, target: values, show, step: 1, key: 1, prompt, hint: 'Make one bar at a time.', ...extra });

const ROMAN = [[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
export const toRoman = (n) => ROMAN.reduce((out, [value, letters]) => {
    while (n >= value) { out += letters; n -= value; }
    return out;
}, '');
const roman = (n, prompt = `Write ${n} in Roman numerals.`) => ({ kind: 'roman', target: n, prompt, hint: 'I is 1, V is 5, X is 10, L is 50 and C is 100.' });

const balance = (weight, picture) => ({ kind: 'balance', target: weight, picture, prompt: 'Add blocks until both pans are level.', hint: 'The heavier side goes down.' });

// ---- Pictures used more than once ----

const img = (name) => ({ type: 'img', name });
const flat = (name) => ({ type: 'shape', name });
const solid = (name) => ({ type: 'solid', name });
const angle = (degrees, turn = 0) => ({ type: 'angle', degrees, turn });
const THINGS = [['red-apple', 'apples'], ['banana', 'bananas'], ['strawberry', 'strawberries'], ['star', 'stars'], ['balloon', 'balloons'], ['fish', 'fish'], ['cookie', 'cookies'], ['egg', 'eggs']];
const thing = (rnd) => pick(rnd, THINGS);
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const inARow = (rnd, list, n) => { const from = int(rnd, 0, list.length - n); return list.slice(from, from + n).map((label) => ({ label })); };

const clockWords = (h, m) => {
    const next = (h % 12) + 1;
    if (m === 0) return `${h} o’clock`;
    if (m === 15) return `quarter past ${h}`;
    if (m === 30) return `half past ${h}`;
    if (m === 45) return `quarter to ${next}`;
    return m < 30 ? `${m} minutes past ${h}` : `${60 - m} minutes to ${next}`;
};
const setClock = (h, m, step) => clock(h, m, step, `Set the clock to ${clockWords(h, m)}.`);

// ---- Shared makers ----

const makeNumber = (places, low, high) => (rnd) => { const n = int(rnd, low, high); return blocks(places, n, `Build ${n.toLocaleString('en-GB')} with blocks.`); };
const addUp = (places, low, high) => (rnd) => { const a = int(rnd, low, high); const b = int(rnd, low, high); return blocks(places, a + b, `Work out ${a} + ${b}. Build the answer.`, 'Add the ones first. Ten ones make one ten.'); };
const takeAway = (places, low, high) => (rnd) => { const a = int(rnd, low + 20, high); const b = int(rnd, low, a - 10); return blocks(places, a - b, `Work out ${a} − ${b}. Build the answer.`, 'Start with the ones. Exchange a ten if you need to.'); };
const factPairs = (size, tables) => (rnd) => times(size, int(rnd, 2, Math.min(6, size)), pick(rnd, tables));
const groupsOf = (maxGroups, maxEach) => (rnd) => { const g = int(rnd, 2, maxGroups); const e = int(rnd, 2, maxEach); const [p, many] = thing(rnd); return plates(g, e, p, `Make ${g} groups of ${e} ${many}.`, `Put ${e} on every plate.`); };
const shareOut = (maxPlates, maxTotal) => (rnd) => {
    const g = int(rnd, 2, maxPlates); const e = int(rnd, 2, Math.floor(maxTotal / g)); const [p, many] = thing(rnd);
    return plates(g, e, p, `Share ${g * e} ${many} equally between ${g} plates.`, undefined, g * e);
};
const tally = (rnd) => {
    const labels = some(rnd, ['Apples', 'Pears', 'Plums', 'Figs', 'Limes'], 4);
    return bars(labels, numbers(rnd, 4, 2, 10), 'tally', 'Make the bar chart match the tally chart.');
};
const table = (step) => (rnd) => {
    const labels = some(rnd, ['Red', 'Blue', 'Green', 'Yellow', 'Purple'], 4);
    return bars(labels, numbers(rnd, 4, 1, 8).map((n) => n * step), 'table', 'Make the bar chart match the table.', { step });
};
const pictogram = (rnd) => {
    const labels = some(rnd, ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], 4);
    return bars(labels, numbers(rnd, 4, 1, 6).map((n) => n * 2), 'pictogram', 'Each star means 2. Make the bar chart.', { step: 2, key: 2 });
};
const pattern = (rnd) => {
    const [a, b, c] = some(rnd, ['red-circle', 'red-triangle', 'blue-square', 'star', 'leaf', 'balloon'], 3).map((name) => [name.replace('-', ' '), img(name)]);
    const core = pick(rnd, [[a, b], [a, a, b], [a, b, c], [a, b, b]]);
    const shown = range(core.length * 2 + int(rnd, 0, core.length - 1)).map((i) => core[i % core.length]);
    const next = core[shown.length % core.length];
    return choose(rnd, [next, ...[a, b, c].filter((x) => x !== next)], 'What comes next in the pattern?', { row: shown.map((x) => x[1]), hint: 'Find the part that repeats.' });
};
const ribbons = (kind, superlative) => (rnd) => {
    const sizes = numbers(rnd, 3, 2, 9).sort((a, b) => a - b);
    const names = some(rnd, ['red', 'blue', 'green', 'purple', 'orange'], 3);
    const things = sizes.map((size, i) => ({ label: `${names[i]} ${kind.thing}`, art: { type: 'bar', size, colour: names[i], tall: kind.tall } }));
    return order(rnd, things, `Tap the ${kind.thing}s from ${superlative[0]} to ${superlative[1]}.`, 'Compare where they end.');
};
const scene = (rnd) => {
    const places = ['in front of', 'behind', 'above', 'under'];
    const [right, ...others] = some(rnd, places, 3);
    return choose(rnd, [right, ...others].map((where) => [`ball ${where} the box`, { type: 'scene', where }]), `Tap the picture where the ball is ${right} the box.`);
};
const ordinal = (rnd) => {
    const [p] = thing(rnd);
    const n = int(rnd, 1, 9);
    const name = `${n}${['st', 'nd', 'rd'][n - 1] || 'th'}`;
    return choose(rnd, range(9).map((i) => [`number ${i + 1} from the left`, img(p)]), `Count from the left. Tap the ${name} one.`, { keep: true, answer: n - 1, hint: '1st is the one on the far left.' });
};

const FOOD_OR_ANIMAL = [['apple', img('red-apple'), 'eat'], ['banana', img('banana'), 'eat'], ['bread', img('bread'), 'eat'], ['carrot', img('carrot'), 'eat'],
    ['dog', img('dog-face'), 'animal'], ['elephant', img('elephant'), 'animal'], ['frog', img('frog'), 'animal'], ['duck', img('duck'), 'animal']];
const RIDE_OR_WEAR = [['bus', img('bus'), 'ride'], ['bicycle', img('bicycle'), 'ride'], ['train', img('locomotive'), 'ride'], ['aeroplane', img('airplane'), 'ride'],
    ['shirt', img('t-shirt'), 'wear'], ['shoe', img('running-shoe'), 'wear'], ['bag', img('backpack'), 'wear']];
const SHAPES = ['circle', 'square', 'triangle', 'rectangle'];
const SOLIDS = ['cube', 'sphere', 'cylinder', 'cone'];

const events = (rnd) => order(rnd, [['Wake up', 'alarm-clock'], ['Eat breakfast', 'bread'], ['Go to school', 'school'], ['Eat dinner', 'fork-and-knife-with-plate'], ['Go to sleep', 'crescent-moon']]
    .map(([label, name]) => ({ label, art: img(name) })), 'Put the day in order. What comes first?');
const seasons = (rnd) => order(rnd, [['Spring', 'seedling'], ['Summer', 'sun'], ['Autumn', 'leaf'], ['Winter', 'snowflake']]
    .map(([label, name]) => ({ label, art: img(name) })), 'Put the seasons in order, starting with spring.');

// ---- The lessons ----
// One entry per level, in the order a child meets them. The makers in an entry
// take turns until there are ROUNDS tasks.

const TO_20 = (rnd) => { const s = int(rnd, 11, 19); const [p, many] = thing(rnd); return basket(p, many, s, 20, `There are ${s} ${many}. Add more to make 20.`, { hint: 'Count on to 20.' }); };

const grade1 = [
    // 1 Number bonds
    [(rnd) => { const s = int(rnd, 2, 8); const [p, many] = thing(rnd); return basket(p, many, s, 10, `There are ${s} ${many}. Add more to make 10.`, { hint: 'Count on to 10.' }); },
        (rnd) => { const n = int(rnd, 5, 12); const [p, many] = thing(rnd); return basket(p, many, 0, n, `Put ${n} ${many} in the basket.`); }, TO_20],
    // 2 One to one
    [(rnd) => { const n = int(rnd, 3, 8); return basket('carrot', 'carrots', 0, n, 'Give every rabbit one carrot.', { model: { picture: 'rabbit', count: n }, hint: 'One carrot for each rabbit.' }); },
        (rnd) => { const n = int(rnd, 3, 6); return plates(n, 1, 'egg', 'Put one egg on each plate.', 'No plate gets two.', n); }],
    // 3 Comparing and ordering
    [(rnd) => orderNumbers(rnd, numbers(rnd, 4, 1, 60)), (rnd) => { const [a, b] = numbers(rnd, 2, 10, 99); return choose(rnd, [[String(Math.max(a, b))], [String(Math.min(a, b))]], 'Tap the bigger number.', { hint: 'Look at the tens first.' }); },
        (rnd) => orderNumbers(rnd, numbers(rnd, 4, 1, 60), true)],
    // 4 Before and after
    [(rnd) => { const n = int(rnd, 2, 18); return line(0, 20, n + 1, `Tap the number just after ${n}.`); },
        (rnd) => { const n = int(rnd, 2, 19); return line(0, 20, n - 1, `Tap the number just before ${n}.`); },
        (rnd) => { const n = int(rnd, 2, 18); return line(0, 20, n, `Tap the number between ${n - 1} and ${n + 1}.`); }],
    // 5 Ordinals
    [ordinal],
    // 6 Place value
    [makeNumber([10, 1], 11, 99), (rnd) => { const n = int(rnd, 12, 85); return blocks([10, 1], n + 10, `Build 10 more than ${n}.`, 'Only the tens change.'); }],
    // 7 Skip counting
    [...[2, 5, 10].map((k) => (rnd) => { const j = int(rnd, 3, 8); return line(0, 10 * k, j * k, `Count in ${k}s from 0. Tap where ${j} jumps land.`, { step: k, ends: true, hint: `Each mark is ${k} more.` }); }),
        (rnd) => { const k = pick(rnd, [2, 5, 10]); const from = int(rnd, 1, 4); return order(rnd, range(5).map((i) => ({ label: String((from + i) * k) })), `Count in ${k}s. Tap the numbers in order.`); }],
    // 8 Patterns
    [pattern],
    // 9 Word problems
    [(rnd) => { const a = int(rnd, 2, 9); const b = int(rnd, 1, 6); return basket('red-apple', 'apples', 0, a + b, `Ann has ${a} apples. She gets ${b} more. Put all her apples in the basket.`, { hint: 'More means add.' }); },
        (rnd) => { const a = int(rnd, 5, 12); const b = int(rnd, 2, a - 2); return basket('balloon', 'balloons', 0, a - b, `Raj has ${a} balloons. ${b} fly away. Put the ones he still has in the basket.`, { hint: 'Fly away means take away.' }); }],
    // 10 Doubling, halving, sharing
    [shareOut(2, 16), (rnd) => { const n = int(rnd, 2, 7); const [p, many] = thing(rnd); return basket(p, many, 0, n * 2, `Put double ${n} ${many} in the basket.`, { hint: `Double means ${n} and ${n} again.` }); },
        (rnd) => { const n = int(rnd, 2, 8); const [p, many] = thing(rnd); return basket(p, many, 0, n, `Put half of ${n * 2} ${many} in the basket.`, { hint: 'Half is one of two equal parts.' }); }],
    // 11 Halves and quarters
    [() => shade(2, 1, 'Colour one half.'), () => shade(4, 1, 'Colour one quarter.'), () => shade(4, 2, 'Colour one half.'), (rnd) => pick(rnd, [shade(4, 3, 'Colour three quarters.'), shade(8, 4, 'Colour one half.', { cols: 4 })])],
    // 12 Sorting objects
    [(rnd) => sortSome(rnd, [['eat', 'Food'], ['animal', 'Animals']], FOOD_OR_ANIMAL, 'Sort them: food or animals?', 3),
        (rnd) => sortSome(rnd, [['ride', 'We ride it'], ['wear', 'We wear it']], RIDE_OR_WEAR, 'Sort them: do we ride it or wear it?', 3)],
    // 13 2D shapes
    [(rnd) => sort(rnd, SHAPES.map((s) => [s, s]), [...SHAPES, pick(rnd, SHAPES), pick(rnd, SHAPES)].map((s) => [s, flat(s), s]), 'Put each shape in its box.', 'Count the sides.')],
    // 14 3D shapes
    [(rnd) => sort(rnd, SOLIDS.map((s) => [s, s]), SOLIDS.map((s) => [s, solid(s), s]), 'Put each solid shape in its box.'),
        (rnd) => sortSome(rnd, [['yes', 'It can roll'], ['no', 'It cannot roll']], [['ball', solid('sphere'), 'yes'], ['tin', solid('cylinder'), 'yes'], ['cone', solid('cone'), 'yes'], ['dice', solid('cube'), 'no'], ['box', solid('cuboid'), 'no'], ['pyramid', solid('pyramid'), 'no']], 'Which shapes can roll?', 2, 'Curved sides can roll.')],
    // 15 Position
    [scene],
    // 16 Length and height
    [ribbons({ thing: 'ribbon' }, ['shortest', 'longest']), ribbons({ thing: 'tower', tall: true }, ['tallest', 'shortest']), ribbons({ thing: 'ribbon' }, ['longest', 'shortest']), ribbons({ thing: 'tower', tall: true }, ['shortest', 'tallest'])],
    // 17 Weight
    [(rnd) => balance(int(rnd, 3, 9), pick(rnd, ['bear', 'books', 'watermelon'])),
        (rnd) => sortSome(rnd, [['heavy', 'Heavy'], ['light', 'Light']], [['elephant', img('elephant'), 'heavy'], ['bus', img('bus'), 'heavy'], ['tractor', img('tractor'), 'heavy'], ['ant', img('ant'), 'light'], ['leaf', img('leaf'), 'light'], ['pencil', img('pencil'), 'light']], 'Sort them: heavy or light?')],
    // 18 Daily and seasonal time
    [events, seasons, (rnd) => order(rnd, inARow(rnd, DAYS, 4), 'Put the days in order.')],
    // 19 Hour and half hour
    [(rnd) => setClock(int(rnd, 1, 11), 0, 30), (rnd) => setClock(int(rnd, 1, 11), 30, 30)],
    // 20 Coins
    [(rnd) => { const n = int(rnd, 3, 20); return money([1, 2, 5, 10], n, `Make ${n}p.`); }],
    // 21 Totals and change
    [(rnd) => { const a = int(rnd, 3, 12); const b = int(rnd, 2, 8); return money([1, 2, 5, 10], a + b, `A pencil costs ${a}p and a rubber costs ${b}p. Pay the total.`, 'Add the two prices first.'); },
        (rnd) => { const paid = pick(rnd, [10, 20]); const cost = int(rnd, 3, paid - 2); return money([1, 2, 5, 10], paid - cost, `You pay ${paid}p for a ${cost}p toy. Make the change.`, 'Count up from the price to what you paid.'); }],
];
// 22 Challenge: one from several of the lessons above.
grade1.push([grade1[5][0], grade1[3][0], grade1[18][1], grade1[19][0]]);

const grade2 = [
    // 1 Place value to 1,000
    [makeNumber([100, 10, 1], 111, 999), (rnd) => { const n = int(rnd, 1, 9) * 100 + int(rnd, 1, 9); return blocks([100, 10, 1], n, `Build ${n} with blocks.`, 'A zero means that column stays empty.'); }],
    // 2 Ordering to 100
    [(rnd) => orderNumbers(rnd, numbers(rnd, 5, 10, 99)), (rnd) => {
        const a = int(rnd, 20, 99); const b = pick(rnd, [a, a - int(rnd, 1, 9), Math.min(99, a + int(rnd, 1, 9))]);
        const right = a > b ? '>' : a < b ? '<' : '=';
        return choose(rnd, ['>', '<', '='].map((s) => [s]), `Which sign fits: ${a} … ${b}?`, { keep: true, answer: ['>', '<', '='].indexOf(right), hint: '> means is greater than. < means is less than.' });
    }],
    // 3 Addition and subtraction
    [addUp([100, 10, 1], 15, 89), takeAway([100, 10, 1], 12, 99)],
    // 4 2, 5 and 10 times tables
    [factPairs(10, [2, 5, 10]), groupsOf(4, 5)],
    // 5 3 and 4 times tables
    [factPairs(10, [3, 4])],
    // 6 3, 4 and 8 times tables
    [factPairs(10, [3, 4, 8]), shareOut(3, 24)],
    // 7 Sharing
    [shareOut(5, 20), (rnd) => { const e = int(rnd, 2, 5); const g = int(rnd, 2, 4); return plates(g, e, 'cookie', `${g * e} ÷ ${g}: share the cookies to find out.`, undefined, g * e); }],
    // 8 Halves and quarters
    [() => shade(2, 1, 'Colour 1/2.'), () => shade(4, 1, 'Colour 1/4.'), (rnd) => { const n = int(rnd, 2, 4) * 4; return shade(n, n / 4, `Colour a quarter of the ${n} squares.`, { cols: 4 }); },
        (rnd) => { const n = int(rnd, 3, 8) * 2; return shade(n, n / 2, `Colour half of the ${n} squares.`, { cols: n / 2 }); }],
    // 9 Fractions of shapes and amounts
    [(rnd) => { const d = pick(rnd, [3, 4, 5]); const n = int(rnd, 1, d - 1); return shade(d, n, `Colour ${n}/${d}.`); },
        (rnd) => { const d = pick(rnd, [3, 4]); const group = int(rnd, 2, 4); return shade(d * group, group, `Colour 1/${d} of the ${d * group} squares.`, { cols: group, hint: `Share the squares into ${d} equal groups.` }); }],
    // 10 Tenths and equivalents
    [(rnd) => { const n = int(rnd, 2, 9); return shade(10, n, `Colour ${n}/10.`); }, () => shade(10, 5, 'Colour the same amount as the top bar.', { model: { parts: 2, shaded: 1 } }),
        () => shade(4, 2, 'Colour the same amount as the top bar.', { model: { parts: 2, shaded: 1 } })],
    // 11 Coins and notes
    [(rnd) => { const n = int(rnd, 5, 39) * 5; return money([...COINS, 500], n, `Make ${pounds(n)}.`); }, (rnd) => { const n = int(rnd, 21, 180) * 5; return money([...COINS, 500], n, `Make ${pounds(n)}.`); }],
    // 12 Money problems
    [(rnd) => { const c = int(rnd, 5, 18) * 5; return money(COINS.slice(0, 7), 100 - c, `You pay £1 for a ${c}p book. Make the change.`, 'Count up from the price to £1.'); },
        (rnd) => { const a = int(rnd, 3, 12) * 5; const b = int(rnd, 3, 12) * 5; return money(COINS, a + b, `A ball costs ${pounds(a)} and a kite costs ${pounds(b)}. Pay for both.`, 'Add the two prices first.'); }],
    // 13 Days and months
    [(rnd) => order(rnd, inARow(rnd, DAYS, 5), 'Put the days in order.'), (rnd) => order(rnd, inARow(rnd, MONTHS, 4), 'Put the months in order.')],
    // 14 Five minutes
    [(rnd) => setClock(int(rnd, 1, 11), 15, 5), (rnd) => setClock(int(rnd, 1, 11), 45, 5), (rnd) => setClock(int(rnd, 1, 11), int(rnd, 1, 5) * 5, 5), (rnd) => setClock(int(rnd, 1, 11), int(rnd, 7, 11) * 5, 5)],
    // 15 Sides and vertices
    [(rnd) => sort(rnd, [['3', '3 sides'], ['4', '4 sides'], ['more', '5 or 6 sides']],
        [['triangle', flat('triangle'), '3'], [pick(rnd, ['triangle', 'thin triangle']), flat('thin-triangle'), '3'], ['square', flat('square'), '4'], ['rectangle', flat('rectangle'), '4'], ['pentagon', flat('pentagon'), 'more'], ['hexagon', flat('hexagon'), 'more']], 'Sort the shapes by their sides.', 'Count the straight sides.')],
    // 16 Solid shapes
    [(rnd) => sortSome(rnd, [['flat', 'Only flat faces'], ['curved', 'Has a curved surface']], [['cube', solid('cube'), 'flat'], ['cuboid', solid('cuboid'), 'flat'], ['pyramid', solid('pyramid'), 'flat'], ['sphere', solid('sphere'), 'curved'], ['cylinder', solid('cylinder'), 'curved'], ['cone', solid('cone'), 'curved']], 'Sort the solid shapes.', 3)],
    // 17 Angles
    [(rnd) => sort(rnd, [['acute', 'Smaller than a right angle'], ['right', 'Right angle'], ['obtuse', 'Bigger than a right angle']],
        [[30, 'acute'], [50, 'acute'], [90, 'right'], [90, 'right'], [130, 'obtuse'], [150, 'obtuse']].map(([d, bin], i) => [`angle ${i + 1}`, angle(d, int(rnd, 0, 3) * 90), bin]), 'Sort the angles.', 'A right angle looks like the corner of a book.')],
    // 18 Perimeter
    [(rnd) => { const p = 2 * (int(rnd, 2, 5) + int(rnd, 1, 4)); return array(8, { perimeter: p }, `Make a rectangle with a perimeter of ${p}.`, 'Perimeter is the distance all the way round.'); }],
    // 19 Mass and capacity
    [(rnd) => { const n = int(rnd, 3, 19) * 50; return pieces('ml', [[500, '500 ml'], [100, '100 ml'], [50, '50 ml']], n, `Pour ${n} ml into the jug.`); },
        (rnd) => { const n = int(rnd, 3, 18) * 50; return pieces('g', [[500, '500 g'], [200, '200 g'], [100, '100 g'], [50, '50 g']], n, `Put ${n} g on the scale.`); }],
    // 20 Grams and kilograms
    [(rnd) => { const n = int(rnd, 3, 19) * 50; return pieces('g', [[500, '500 g'], [200, '200 g'], [100, '100 g'], [50, '50 g']], n, `Put ${n} g on the scale.`); },
        (rnd) => { const n = int(rnd, 11, 29) * 100; return pieces('g', [[1000, '1 kg'], [500, '500 g'], [100, '100 g']], n, `Put ${Math.floor(n / 1000)} kg${n % 1000 ? ` and ${n % 1000} g` : ''} on the scale.`, '1 kg is 1000 g.'); }],
    // 21 Tally charts
    [tally],
    // 22 Bar charts
    [table(1), table(2)],
];

// The hours that are called that part of the day.
const DAY_PARTS = { morning: [6, 11], afternoon: [1, 5], evening: [6, 9] };
const clockAt = (part) => (rnd) => {
    const h = int(rnd, ...DAY_PARTS[part]); const m = pick(rnd, [0, 15, 30, 45]);
    const late = part !== 'morning';
    return digital(late ? h + 12 : h, m, `It is ${clockWords(h, m)} in the ${part}. Set the 24-hour clock.`, { face: { h, m } });
};

const grade3 = [
    // 1 Place value to 10,000
    [makeNumber([1000, 100, 10, 1], 1111, 9999), (rnd) => { const n = int(rnd, 1, 9) * 1000 + int(rnd, 1, 99); return blocks([1000, 100, 10, 1], n, `Build ${n.toLocaleString('en-GB')} with blocks.`, 'A zero means that column stays empty.'); }],
    // 2 Negative numbers
    [(rnd) => { const n = -int(rnd, 1, 9); return line(-10, 10, n, `Tap −${-n}.`); },
        (rnd) => { const from = int(rnd, -2, 5); const down = int(rnd, 3, 8); return line(-10, 10, from - down, `It is ${from} degree${Math.abs(from) === 1 ? '' : 's'}. It gets ${down} degrees colder. Tap the new temperature.`.replace(/-/g, '−'), { mark: from, hint: 'Colder means move left.' }); },
        (rnd) => { const from = -int(rnd, 3, 9); const up = int(rnd, 2, 9); return line(-10, 10, from + up, `Start at −${-from}. Count up ${up}. Where do you land?`, { mark: from, hint: 'Count up means move right.' }); }],
    // 3 Roman numerals
    [(rnd) => roman(int(rnd, 4, 20)), (rnd) => roman(int(rnd, 21, 100))],
    // 4 Column addition and subtraction
    [addUp([1000, 100, 10, 1], 125, 4999), takeAway([1000, 100, 10, 1], 120, 4999)],
    // 5 Times tables to 12×12
    [(rnd) => times(12, int(rnd, 3, 12), int(rnd, 3, 12)), (rnd) => { const a = int(rnd, 3, 12); const b = int(rnd, 3, 12); return array(12, { factors: [a, b] }, `${a * b} ÷ ${a} = ? Make ${a} rows that use ${a * b} squares.`, `How many go in each row if ${a} rows use ${a * b}?`); }],
    // 6 2-digit × 1-digit
    [(rnd) => { const a = int(rnd, 12, 49); const b = int(rnd, 3, 6); return blocks([100, 10, 1], a * b, `Work out ${a} × ${b}. Build the answer.`, `Do ${Math.floor(a / 10) * 10} × ${b}, then ${a % 10} × ${b}, and add.`); }],
    // 7 Equivalent fractions
    [...[[2, 1, 6], [2, 1, 8], [3, 1, 6], [3, 2, 9], [4, 3, 8], [5, 2, 10]].map(([d, n, parts]) => () => shade(parts, (n * parts) / d, `The top bar shows ${n}/${d}. Colour the same amount.`, { model: { parts: d, shaded: n } }))],
    // 8 Adding and subtracting fractions
    [(rnd) => { const d = int(rnd, 5, 9); const a = int(rnd, 1, d - 2); const b = int(rnd, 1, d - a); return shade(d, a + b, `Colour the answer to ${a}/${d} + ${b}/${d}.`, { hint: 'Add the top numbers.' }); },
        (rnd) => { const d = int(rnd, 5, 9); const a = int(rnd, 3, d); const b = int(rnd, 1, a - 1); return shade(d, a - b, `Colour the answer to ${a}/${d} − ${b}/${d}.`, { hint: 'Take away the top numbers.' }); }],
    // 9 Decimals
    [(rnd) => { const n = int(rnd, 2, 9); return shade(10, n, `Colour 0.${n} of the bar.`, { hint: 'Each part is one tenth.' }); },
        (rnd) => { const n = pick(rnd, [int(rnd, 1, 9), int(rnd, 11, 19)]); return line(0, 20, n, `Tap ${(n / 10).toFixed(1)} on the number line.`, { scale: 10, hint: 'Each mark is one tenth.' }); }],
    // 10 Money and decimals
    [(rnd) => { const n = int(rnd, 105, 495); return money(COINS, n, `Make £${(n / 100).toFixed(2)}.`); },
        (rnd) => { const cost = int(rnd, 21, 95) * 5; return money(COINS, 500 - cost, `You pay £5 for a £${(cost / 100).toFixed(2)} game. Make the change.`, 'Count up from the price to £5.'); }],
    // 11 Digital and 24-hour clocks
    [(rnd) => { const h = int(rnd, 6, 11); const m = int(rnd, 0, 11) * 5; return digital(h, m, `The clock shows morning time. Set the digital clock.`, { face: { h, m }, hint: 'Short hand for the hour, long hand for the minutes.' }); },
        clockAt('afternoon'), clockAt('evening')],
    // 12 24-hour clock
    [clockAt('afternoon'), clockAt('morning'), clockAt('evening'), (rnd) => { const h = int(rnd, 1, 11); const m = int(rnd, 1, 11) * 5; return digital(h + 12, m, `The bus leaves at ${h}:${String(m).padStart(2, '0')} p.m. Show that on the 24-hour clock.`); }],
    // 13 Units of time
    [(rnd) => { const n = int(rnd, 13, 36) * 5; return pieces('min', [[60, '1 hour'], [30, '30 min'], [10, '10 min'], [5, '5 min']], n, `Make ${n} minutes.`, '1 hour is 60 minutes.'); },
        (rnd) => { const n = int(rnd, 70, 250); return pieces('s', [[60, '1 minute'], [10, '10 seconds'], [1, '1 second']], n, `Make ${n} seconds.`, '1 minute is 60 seconds.'); },
        (rnd) => { const n = int(rnd, 9, 27); return pieces('days', [[7, '1 week'], [1, '1 day']], n, `Make ${n} days.`, '1 week is 7 days.'); }],
    // 14 Litres and millilitres
    [(rnd) => { const n = int(rnd, 21, 59) * 50; return pieces('ml', [[1000, '1 l'], [500, '500 ml'], [100, '100 ml'], [50, '50 ml']], n, `Pour ${Math.floor(n / 1000)} l${n % 1000 ? ` ${n % 1000} ml` : ''} into the jug.`, '1 litre is 1000 ml.'); }],
    // 15 Perimeter
    [(rnd) => { const p = 2 * (int(rnd, 3, 8) + int(rnd, 2, 6)); return array(10, { perimeter: p }, `Make a rectangle with a perimeter of ${p}.`, 'Add all four sides.'); },
        (rnd) => { const s = int(rnd, 2, 9); return array(10, { perimeter: 4 * s, square: true }, `Make a square with a perimeter of ${4 * s}.`, 'A square has four equal sides.'); }],
    // 16 Area
    [(rnd) => { const a = pick(rnd, [8, 12, 16, 18, 20, 24, 30, 36]); return array(10, { area: a }, `Make a rectangle with an area of ${a} squares.`, 'Area is rows × columns.'); }],
    // 17 Area and perimeter
    [(rnd) => { const r = int(rnd, 2, 6); const c = int(rnd, 3, 8); return array(10, { area: r * c, perimeter: 2 * (r + c) }, `Make a rectangle with area ${r * c} and perimeter ${2 * (r + c)}.`, 'Try the sides that multiply to the area.'); }],
    // 18 Symmetry and coordinates
    [(rnd) => ({ kind: 'mirror', cols: 6, rows: 5, given: some(rnd, range(15), int(rnd, 4, 6)).map((i) => [i % 3, Math.floor(i / 3)]), prompt: 'Colour the mirror picture on the other side.', hint: 'Count how far each square is from the middle line.' }),
        (rnd) => { const x = int(rnd, 0, 6); const y = int(rnd, 1, 6); return { kind: 'point', size: 6, target: [x, y], prompt: `Tap the point (${x}, ${y}).`, hint: 'Go across first, then up.' }; }],
    // 19 Bar charts and pictograms
    [pictogram, table(2), table(5)],
    // 20 Discrete and continuous data
    [(rnd) => sortSome(rnd, [['count', 'Discrete (we count it)'], ['measure', 'Continuous (we measure it)']],
        [['pupils in a class', null, 'count'], ['goals in a match', null, 'count'], ['books on a shelf', null, 'count'], ['eggs in a box', null, 'count'], ['pets at home', null, 'count'],
            ['height of a plant', null, 'measure'], ['time to run a race', null, 'measure'], ['temperature', null, 'measure'], ['weight of a bag', null, 'measure'], ['length of a river', null, 'measure']],
        'Counted or measured?', 3)],
    // 21 Two-step problems
    [(rnd) => { const a = int(rnd, 3, 9); const b = int(rnd, 4, 8); const c = int(rnd, 5, a * b - 5); return blocks([100, 10, 1], a * b - c, `There are ${a} boxes of ${b} pens. ${c} pens are used. Build how many are left.`, 'Multiply first, then take away.'); },
        (rnd) => { const a = int(rnd, 200, 480); const b = int(rnd, 25, 90); const c = int(rnd, 25, 90); return blocks([100, 10, 1], a - b - c, `A shop has ${a} apples. It sells ${b}, then ${c}. Build how many are left.`, 'Take away one sale at a time.'); }],
    // 22 Three-step problems
    [(rnd) => { const a = int(rnd, 3, 6); const b = int(rnd, 6, 12); const c = int(rnd, 5, 15); const d = int(rnd, 3, 9); return blocks([100, 10, 1], a * b + c - d, `Sam buys ${a} packs of ${b} cards, finds ${c} more and gives away ${d}. Build how many Sam has.`, 'Do one step at a time.'); },
        (rnd) => { const a = int(rnd, 12, 30); const b = int(rnd, 3, 6); const c = int(rnd, 2, 5); return blocks([100, 10, 1], (a + b * c) * 2, `A club has ${a} children. ${b} teams of ${c} join. Then the number doubles. Build the new number.`, 'Work out the teams first.'); }],
];

// The number in each level's lesson id, in that same order. Ids were given
// before the levels were put in this order, so the two don't match.
const IDS = [
    [1, 8, 3, 21, 20, 7, 9, 6, 5, 2, 18, 4, 13, 14, 19, 10, 12, 11, 17, 15, 16, 22],
    [1, 10, 2, 11, 14, 3, 17, 18, 12, 4, 19, 6, 7, 16, 15, 20, 8, 5, 13, 21, 22, 9],
    [1, 2, 22, 11, 3, 14, 17, 12, 4, 6, 13, 19, 7, 18, 15, 20, 5, 8, 16, 9, 10, 21],
];

export const LESSONS = Object.fromEntries([grade1, grade2, grade3].flatMap((levels, g) =>
    levels.map((makers, i) => [`math-${g + 1}-level-${IDS[g][i]}-lesson`, makers])));

/** The tasks for a lesson, or null if it has none. */
export function handsOnFor(taskId, rnd = Math.random) {
    const makers = LESSONS[taskId];
    if (!makers) return null;
    const tasks = [];
    const asked = new Set();
    for (let i = 0; i < ROUNDS; i += 1) {
        let task;
        // Try for a task not asked already; a few lessons only have so many.
        for (let tries = 0; tries < 12; tries += 1) {
            task = makers[i % makers.length](rnd);
            if (!asked.has(JSON.stringify(task))) break;
        }
        asked.add(JSON.stringify(task));
        tasks.push(task);
    }
    return tasks;
}

// ---- What the child has in front of them ----

export function initialState(task) {
    switch (task.kind) {
        case 'basket': return task.start;
        case 'blocks': return task.places.map(() => 0);
        case 'plates': return range(task.count).map(() => 0);
        case 'order': case 'shade': case 'pieces': case 'mirror': return [];
        case 'clock': return { h: 12, m: 0 };
        case 'digital': return { h: 0, m: 0 };
        case 'array': return { rows: 0, cols: 0 };
        case 'sort': return {};
        case 'bars': return task.labels.map(() => 0);
        case 'roman': return '';
        case 'balance': return 0;
        default: return null; // line, point, pick
    }
}

const rectangle = (goal, rows, cols) => rows > 0 && cols > 0
    && (!goal.factors || (rows === goal.factors[0] && cols === goal.factors[1]) || (rows === goal.factors[1] && cols === goal.factors[0]))
    && (!goal.area || rows * cols === goal.area)
    && (!goal.perimeter || 2 * (rows + cols) === goal.perimeter)
    && (!goal.square || rows === cols);

const mirrored = (task) => task.given.map(([x, y]) => `${task.cols - 1 - x},${y}`).sort().join(' ');

export function isCorrect(task, state) {
    switch (task.kind) {
        case 'basket': case 'balance': case 'line': return state === task.target;
        case 'blocks': return task.places.reduce((sum, place, i) => sum + place * state[i], 0) === task.target;
        case 'plates': return state.every((n) => n === task.each);
        case 'order': return state.join() === task.answer.join();
        case 'shade': return state.length === task.target;
        case 'clock': return state.h % 12 === task.target.h % 12 && state.m === task.target.m;
        case 'digital': return state.h === task.target.h && state.m === task.target.m;
        case 'pieces': return state.reduce((sum, v) => sum + v, 0) === task.target;
        case 'array': return rectangle(task.goal, state.rows, state.cols);
        case 'mirror': return [...state].sort().join(' ') === mirrored(task);
        case 'point': return !!state && state[0] === task.target[0] && state[1] === task.target[1];
        case 'sort': return task.items.every((item) => state[item.id] === item.bin);
        case 'pick': return state === task.answer;
        case 'bars': return state.every((v, i) => v === task.target[i]);
        case 'roman': return state === toRoman(task.target);
        default: return false;
    }
}

export function solution(task) {
    switch (task.kind) {
        case 'basket': case 'balance': case 'line': return task.target;
        case 'blocks': {
            let left = task.target;
            return task.places.map((place) => { const n = Math.floor(left / place); left -= n * place; return n; });
        }
        case 'plates': return range(task.count).map(() => task.each);
        case 'order': return [...task.answer];
        case 'shade': return range(task.target);
        case 'clock': case 'digital': return { ...task.target };
        case 'pieces': {
            let left = task.target;
            const out = [];
            for (const { value } of [...task.pieces].sort((a, b) => b.value - a.value)) {
                while (left >= value) { out.push(value); left -= value; }
            }
            return out;
        }
        case 'array': {
            for (let rows = 1; rows <= task.size; rows += 1) {
                for (let cols = 1; cols <= task.size; cols += 1) if (rectangle(task.goal, rows, cols)) return { rows, cols };
            }
            return initialState(task);
        }
        case 'mirror': return mirrored(task).split(' ');
        case 'point': return [...task.target];
        case 'sort': return Object.fromEntries(task.items.map((item) => [item.id, item.bin]));
        case 'pick': return task.answer;
        case 'bars': return [...task.target];
        case 'roman': return toRoman(task.target);
        default: return null;
    }
}
