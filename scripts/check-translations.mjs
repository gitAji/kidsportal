// Checks the Norwegian text: every English string the pages translate needs an
// entry in src/app/i18n/nb.js, with the same {placeholders}.
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { parse } = require('@babel/parser');
const traverse = require('@babel/traverse').default;

const nbSource = readFileSync('src/app/i18n/nb.js', 'utf8');
const nb = (await import(`data:text/javascript,${encodeURIComponent(nbSource)}`)).default;

const files = readdirSync('src', { recursive: true })
    .filter((f) => f.endsWith('.js') && !f.includes('i18n/nb.js'))
    .map((f) => `src/${f}`);

const used = new Map();
for (const file of files) {
    const source = readFileSync(file, 'utf8');
    const add = (node) => {
        if (node?.type === 'StringLiteral') used.set(node.value, file);
        if (node?.type === 'ConditionalExpression') { add(node.consequent); add(node.alternate); }
        if (node?.type === 'LogicalExpression') { add(node.left); add(node.right); }
    };
    traverse(parse(source, { sourceType: 'module', plugins: ['jsx'] }), {
        CallExpression({ node }) {
            if (['tr', 'msg', 'translate'].includes(node.callee.name)) add(node.arguments[0]);
        },
        JSXElement({ node }) {
            if (node.openingElement.name.name !== 'T') return;
            for (const child of node.children) if (child.type === 'JSXExpressionContainer') add(child.expression);
        },
    });
}

// The syllabus cards take their words from the curriculum data.
for (const doc of JSON.parse(readFileSync('src/app/data/db.json', 'utf8')).syllabusDocuments || []) {
    for (const text of [doc.title, doc.description, doc.gradeRange]) used.set(text, 'src/app/data/db.json');
}

const holes = (text) => (text.match(/\{\w+\}/g) || []).sort().join();
const problems = [];
for (const [text, file] of used) {
    if (!(text in nb)) problems.push(`No Norwegian for ${JSON.stringify(text)} (${file})`);
    else if (holes(text) !== holes(nb[text])) problems.push(`Placeholders differ for ${JSON.stringify(text)}`);
}

if (process.argv.includes('--list')) {
    console.log(JSON.stringify([...used.keys()].filter((t) => !(t in nb))));
} else if (problems.length) {
    console.error(problems.join('\n'));
    process.exit(1);
} else {
    console.log(`${used.size} strings have Norwegian text.`);
}
