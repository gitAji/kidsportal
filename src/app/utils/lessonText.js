// Shared text handling for lessons, quizzes and exams.

// Strips authoring prefixes like "[EXAM 2]", "Quiz 1:" or "Option A:".
export function cleanLabel(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    // Only authoring tags: a plain "[" starts a list in a coding answer.
    .replace(/^\[\s*(quizz|quiz|exam|lesson|test|easy|medium|hard)\b[^\]]*\]\s*/i, '')
    .replace(/^(quizz|quiz|exam|lesson)\s*\d*\s*[:\-–]\s*/i, '')
    .replace(/^(quizz|quiz|exam|lesson)\s*\d+\s*/i, '')
    .replace(/^option\s*[a-z0-9]+\s*[:\-–]\s*/i, '')
    .trim();
}

// A line of program code, as opposed to a sentence about it.
const CODE_LINE = /^(#|@\w|(def|class|for|while|if|elif|with|except)\b.*:|(else|try|finally)\s*:|(return|from|import)\b|print\(|[\w.]+(\[[^\]]*\])?\s*[-+*/]?=\s*\S|[\w.]+\(.*\)\s*(#.*)?$)/;

// True when every line is code (indented lines count as part of the block).
export function isCode(text) {
  const lines = String(text || '').split('\n').filter(l => l.trim());
  const starts = (l) => CODE_LINE.test(l.trim()) && !/[.!?]$/.test(l.trim());
  return lines.some(starts) && lines.every(l => /^\s{2,}/.test(l) || starts(l));
}

// One card per full sentence. Decimals ("3.5") and "e.g. apples" stay whole, and
// a block of code stays on one card with its lines and indentation.
export function splitSentences(content) {
  const sentences = [];
  for (const block of String(content || '').split(/\n[ \t]*\n/)) {
    if (isCode(block)) {
      const code = block.replace(/^\n+|\s+$/g, '');
      // A blank line inside a program (between two methods) doesn't split it.
      if (sentences.length && isCode(sentences[sentences.length - 1])) sentences[sentences.length - 1] += `\n\n${code}`;
      else sentences.push(code);
      continue;
    }
    for (const line of block.split('\n')) {
      // Markdown bold and headings only: * # _ are meaningful in maths and code.
      const prose = line.replace(/\*\*(\S(?:[^*]*\S)?)\*\*/g, '$1').replace(/^#{1,6}\s+/, '');
      const parts = prose.match(/(?:[^.!?]|[.!?](?![\s"')\]]|$))+[.!?]*["')\]]*/g) || [];
      parts.forEach((part, i) => {
        const text = part.trim();
        if (!text) return;
        if (i > 0 && /^[a-z]/.test(text) && sentences.length) sentences[sentences.length - 1] += ` ${text}`;
        else sentences.push(cleanLabel(text));
      });
    }
  }
  return sentences.filter(Boolean);
}

const STOPWORDS = new Set(`about after again against almost along already also although always among another
around because been before being below between both could during each either every from have having
here into just like made make makes many might more most much must never often only other over same
should since some such than that their them then there these they thing things this those through
under until used using very want well were what when where which while will with without would your
called means words example important different`.split(/\s+/));

const WORD = /[\p{L}\p{M}\p{N}]+(?:['’.-][\p{L}\p{M}\p{N}]+)*/gu;

function keyWordOf(sentence) {
  const words = [...sentence.matchAll(WORD)];
  const once = words.filter(m => words.filter(o => o[0].toLowerCase() === m[0].toLowerCase()).length === 1);
  const number = once.find(m => /^\d+$/.test(m[0]));
  if (number) return number;
  return once
    .filter(m => m[0].length >= 4 && !STOPWORDS.has(m[0].toLowerCase()))
    .sort((a, b) => b[0].length - a[0].length)[0];
}

// Tapped choices are compared exactly, because some questions differ only in
// capitals or punctuation. Typed answers are forgiving about both.
// A typed answer written as a phrase or sentence. A child can't be expected to
// match it word for word, so it is graded on meaning or checked by the child.
export function isOpenAnswer(question) {
  return question?.type === 'identification' && !question.strict
    && String(question.correctAnswer ?? '').trim().split(/\s+/).length >= 4;
}

export function isRightAnswer(question, given) {
  const exact = (v) => String(v ?? '').trim();
  const loose = (v) => {
    const text = exact(v).toLowerCase().replace(/[‘’]/g, "'").replace(/\s+/g, ' ');
    // Keep an answer that is only punctuation, or "?" would match ".".
    return text.replace(/[.!?,;:]+$/, '') || text;
  };
  const answer = question?.correctAnswer;
  if (question?.options?.includes(answer)) return exact(given) === exact(answer);
  // `accept` lists other ways of writing the same answer ("3/6" for "1/2").
  return [answer, ...(question?.accept || [])].some(a => loose(given) === loose(a));
}

export function shuffled(list, random = Math.random) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// "Fill the gap" warm-up built from the lesson's own sentences. Unscored.
export function buildQuickCheck(sentences, max = 3) {
  const candidates = sentences
    .filter(sentence => !isCode(sentence))
    .map(sentence => ({ sentence, match: keyWordOf(sentence) }))
    .filter(c => c.match && c.sentence.split(/\s+/).length >= 5);
  const pool = [...new Set(candidates.map(c => c.match[0]))];

  return shuffled(candidates).slice(0, max).map(({ sentence, match }) => {
    const answer = match[0];
    const isNumber = /^\d+$/.test(answer);
    const others = isNumber
      ? [Number(answer) + 1, Number(answer) + 2, Math.max(0, Number(answer) - 1), Number(answer) * 2].map(String)
      : shuffled(pool);
    // One per spelling, so "Computers" and "computers" aren't both offered.
    const distractors = [...new Map(others.map(o => [o.toLowerCase(), o])).values()]
      .filter(o => o.toLowerCase() !== answer.toLowerCase() && /^\d+$/.test(o) === isNumber)
      .slice(0, 2);
    return {
      prompt: `${sentence.slice(0, match.index)}_____${sentence.slice(match.index + answer.length)}`,
      sentence,
      answer,
      options: shuffled([answer, ...distractors]),
    };
  }).filter(q => q.options.length >= 2);
}

// A lesson may carry its own gap-fill cards ({ sentence, answer, options }).
// They apply only while their sentence is still in the lesson, so an edited or
// translated lesson falls back to the generated ones.
export function quickChecksFor(task, sentences) {
  const own = (task?.checks || [])
    .filter(c => sentences.includes(c.sentence) && c.sentence.includes(c.answer))
    .map(c => ({ ...c, prompt: c.sentence.replace(new RegExp(`\\b${c.answer}\\b`), '_____'), options: shuffled(c.options) }));
  return own.length ? own : buildQuickCheck(sentences);
}
