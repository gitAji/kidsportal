// What the llms files say about the product, for AI assistants and answer
// engines. They get quoted, so only state what the shipped product does.
import db from '@/app/data/db.json';
import { faqs } from '@/app/(parent)/help/faqData';
import { CURRENCY_PRICES, NATIVE_CURRENCIES, PLAN_META } from '@/lib/pricingConfig';
import { SITE_URL, SITE_NAME, GRADE_RANGE, PUBLIC_PAGES } from '@/lib/seo';

const curriculum = db.grades.map((grade) => ({
    name: grade.gradeName,
    subjects: (grade.subjects || []).map((subject) => ({
        name: subject.subjectName,
        levels: subject.levels?.length || 0,
        modules: [...new Set((subject.levels || []).map((l) => l.moduleName?.replace(/^Module \d+:\s*/, '')).filter(Boolean))],
    })),
}));

const subjects = [...new Set(curriculum.flatMap((g) => g.subjects.map((s) => s.name)))];

const prices = [...NATIVE_CURRENCIES]
    .map((code) => `${code} ${CURRENCY_PRICES[code].monthly} a month or ${CURRENCY_PRICES[code].yearly} a year`)
    .join('; ');

export const llms = {
    name: SITE_NAME,
    url: SITE_URL,
    summary: `${SITE_NAME} is an online learning site for children from ${GRADE_RANGE}, with gamified lessons, quizzes and exams and progress reports for parents.`,
    facts: [
        `Subjects: ${subjects.join(', ')}. Which subjects are offered depends on the grade.`,
        'Each subject is a path of levels with lessons, practice quizzes and exams. Lessons can be read aloud.',
        'Parents set daily and weekly time limits for each child. A child can ask for more time and the parent decides.',
        'Parents see completed work and weekly trends, and can download certificates. Children earn XP, stickers and avatar items.',
        'No advertisements, no third-party links and no ad tracking. Optional analytics runs only with consent, never in the children\'s learning area.',
        `Free trial: one month, no credit card, up to ${PLAN_META.trial.children} children. Without a subscription the first level of every subject stays open.`,
        `Premium: every level, up to ${PLAN_META.premium_monthly.children} children. ${prices}.`,
        `AI Tutor Pack: an optional monthly add-on on top of any plan (${[...NATIVE_CURRENCIES].map((code) => `${code} ${CURRENCY_PRICES[code].tutor}`).join(', ')} a month), giving simpler explanations, examples and challenge questions on lessons. The AI tutor is not included in the free trial or Premium by itself.`,
    ],
    pages: PUBLIC_PAGES.map((p) => ({ ...p, url: `${SITE_URL}${p.path === '/' ? '' : p.path}` })),
    curriculum,
    // The plan comparison is stated above, from what the product enforces.
    faq: faqs.filter((f) => f.category !== 'billing'),
};

export function llmsText({ full = false } = {}) {
    const grades = llms.curriculum.map((grade) => {
        if (!full) return `- ${grade.name}: ${grade.subjects.map((s) => s.name).join(', ')}`;
        const rows = grade.subjects.map((s) => `- ${s.name} (${s.levels} levels): ${s.modules.join('; ')}`);
        return `### ${grade.name}\n${rows.join('\n')}`;
    });
    return [
        `# ${llms.name}`,
        `> ${llms.summary}`,
        `## Key facts\n${llms.facts.map((f) => `- ${f}`).join('\n')}`,
        `## Pages\n${llms.pages.map((p) => `- [${p.name}](${p.url}): ${p.summary}`).join('\n')}`,
        `## Curriculum\n${grades.join(full ? '\n\n' : '\n')}`,
        full
            ? `## Common questions\n${llms.faq.map((f) => `### ${f.question}\n${f.answer}`).join('\n\n')}`
            : `## Optional\n- [Full details](${SITE_URL}/llms-full.txt): every module by grade, and common questions.`,
    ].join('\n\n') + '\n';
}

const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]);
const tag = (name, body, attrs = {}) =>
    `<${name}${Object.entries(attrs).map(([k, v]) => ` ${k}="${esc(v)}"`).join('')}>${body}</${name}>`;

export function llmsXml() {
    const site = [
        tag('summary', esc(llms.summary)),
        tag('facts', llms.facts.map((f) => tag('fact', esc(f))).join('')),
        tag('pages', llms.pages.map((p) => tag('page', esc(p.summary), { name: p.name, url: p.url })).join('')),
        tag('curriculum', llms.curriculum.map((g) => tag('grade', g.subjects.map((s) =>
            tag('subject', s.modules.map((m) => tag('module', esc(m))).join(''), { name: s.name, levels: s.levels })).join(''), { name: g.name })).join('')),
        tag('faq', llms.faq.map((f) => tag('item', tag('question', esc(f.question)) + tag('answer', esc(f.answer)))).join('')),
    ].join('\n');
    return `<?xml version="1.0" encoding="UTF-8"?>\n${tag('site', `\n${site}\n`, { name: llms.name, url: llms.url })}\n`;
}
