// Checks the translations: every English string the pages translate needs an
// entry in each language file in src/app/i18n, with the same {placeholders}.
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { parse } = require('@babel/parser');
const traverse = require('@babel/traverse').default;

const LANGUAGES = ['nb', 'nl'];
const tables = {};
for (const code of LANGUAGES) {
    const source = readFileSync(`src/app/i18n/${code}.js`, 'utf8');
    tables[code] = (await import(`data:text/javascript,${encodeURIComponent(source)}`)).default;
}

const files = readdirSync('src', { recursive: true })
    .filter((f) => f.endsWith('.js') && !/i18n\/\w\w\.js$/.test(f))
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
for (const [code, table] of Object.entries(tables)) {
    for (const [text, file] of used) {
        if (!(text in table)) problems.push(`${code}: nothing for ${JSON.stringify(text)} (${file})`);
        else if (holes(text) !== holes(table[text])) problems.push(`${code}: placeholders differ for ${JSON.stringify(text)}`);
    }
}

if (process.argv.includes('--list')) {
    console.log(JSON.stringify([...used.keys()].filter((t) => LANGUAGES.some((code) => !(t in tables[code])))));
} else if (problems.length) {
    console.error(problems.join('\n'));
    process.exit(1);
} else {
    console.log(`${used.size} strings have text in ${LANGUAGES.join(', ')}.`);
}
