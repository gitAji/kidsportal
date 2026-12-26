"use client";
// Maths practice anyone can use: no account, nothing saved, nothing sent.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { WpArrowLeft, WpBackspace, WpStar, WpVolumeUp } from '@/app/components/ui/glyphs';
import { PageShell, Section, ClosingPanel, Highlight, BUTTONS, CARD, TONES, toneAt } from "@/app/components/pages/PageKit";
import { narrate, stopNarration } from "@/app/utils/narrator";
import { LEVELS, MIXED, OPERATIONS, ROUND, isRight, makeRound } from "@/lib/mathPractice";
import { CalculatorIcon } from '@/app/components/ui/Drawings';

const minus = (text) => String(text).replace(/^-/, "−");

function Shape({ name }) {
  const style = { fill: "#4080f0", stroke: "#103070", strokeWidth: 4 };
  return (
    <svg viewBox="0 0 120 120" role="img" aria-label="A shape" className="mx-auto mt-6 h-36 w-36">
      {name === "circle" && <circle cx="60" cy="60" r="50" {...style} />}
      {name === "square" && <rect x="15" y="15" width="90" height="90" {...style} />}
      {name === "rectangle" && <rect x="5" y="30" width="110" height="60" {...style} />}
      {name === "triangle" && <polygon points="60,10 112,105 8,105" {...style} />}
      {name === "star" && <polygon points="60,6 74,44 115,45 82,70 94,110 60,86 26,110 38,70 5,45 46,44" {...style} />}
    </svg>
  );
}

// Groups of things to count. `gone` ones are crossed out, for taking away.
function Pictures({ groups, sign }) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
      {groups.map((group, g) => (
        <div key={g} className="flex items-center gap-3">
          {g > 0 && sign && <span aria-hidden="true" className="text-4xl font-extrabold text-wp-ink">{sign}</span>}
          <div className={`flex max-w-[17rem] flex-wrap justify-center gap-2 ${groups.length > 1 ? "rounded-3xl border-2 border-dashed border-wp-ink/20 p-3" : ""}`}>
            {Array.from({ length: group.count }, (_, i) => {
              const crossed = i >= group.count - (group.gone || 0);
              return (
                <span key={i} className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/images/lesson/${group.name}.svg`} alt={crossed ? "Taken away" : "Picture to count"} className={`h-12 w-12 ${crossed ? "opacity-25" : ""}`} />
                  {crossed && <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center text-4xl font-extrabold text-wp-red">✕</span>}
                </span>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function Round({ level, topic, onLeave }) {
  const [questions, setQuestions] = useState(() => makeRound(level.id, topic.id));
  const [at, setAt] = useState(0);
  const [given, setGiven] = useState("");
  const [tries, setTries] = useState(0);
  const [state, setState] = useState("asking"); // asking | wrong | right | shown
  const [score, setScore] = useState(0);
  const next = useRef(null);
  const input = useRef(null);
  const done = at >= questions.length;
  const question = questions[at];
  const answered = state === "right" || state === "shown";

  useEffect(() => () => stopNarration(), []);
  useEffect(() => {
    if (answered) next.current?.focus({ preventScroll: true });
    else input.current?.focus({ preventScroll: true });
  }, [answered, at]);

  const check = (answer) => {
    if (answered || answer === "") return;
    if (isRight(question, answer)) {
      setState("right");
      if (tries === 0) setScore((s) => s + 1);
    } else {
      setState(tries === 0 ? "wrong" : "shown");
      setTries(tries + 1);
      if (!question.choices) setGiven(tries === 0 ? "" : answer);
    }
  };
  const move = () => {
    stopNarration();
    setAt(at + 1);
    setGiven("");
    setTries(0);
    setState("asking");
  };
  const again = () => {
    setQuestions(makeRound(level.id, topic.id));
    setAt(0);
    setScore(0);
    setGiven("");
    setTries(0);
    setState("asking");
  };
  const press = (key) => {
    if (answered) return;
    setState((s) => (s === "wrong" ? "asking" : s));
    setGiven((text) => {
      if (key === "back") return text.slice(0, -1);
      if (key === "−") return text.startsWith("-") ? text.slice(1) : `-${text}`;
      if (key === "." && text.includes(".")) return text;
      return text.length < 9 ? text + key : text;
    });
  };

  if (done) {
    const stars = score >= 9 ? 3 : score >= 6 ? 2 : score >= 3 ? 1 : 0;
    return (
      <div className={`${CARD} p-7 text-center sm:p-10`}>
        <p aria-label={`${stars} of 3 stars`} className="flex justify-center gap-3 text-5xl">
          {[1, 2, 3].map((n) => <WpStar key={n} aria-hidden="true" className={n <= stars ? "text-wp-sun" : "text-wp-ink/10"} />)}
        </p>
        <h2 className="mt-5 font-learn text-3xl font-extrabold text-wp-ink">You got {score} out of {questions.length}</h2>
        <p className="mt-2 font-semibold text-slate-600">{stars === 3 ? "Brilliant work!" : stars > 0 ? "Well done. Try again for more stars." : "Good try. Practice makes it easier."}</p>
        <div className="mt-7 flex flex-col justify-center gap-4 sm:flex-row">
          <button type="button" onClick={again} className={BUTTONS.primary}>Play again</button>
          <button type="button" onClick={onLeave} className={BUTTONS.secondary}>Choose something else</button>
        </div>
      </div>
    );
  }

  return (
    <div className={`${CARD} p-5 sm:p-9`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={onLeave} className="inline-flex min-h-[44px] items-center gap-2 font-extrabold text-slate-600 hover:text-wp-blue">
          <WpArrowLeft aria-hidden="true" /> Back
        </button>
        <p className="font-extrabold text-wp-ink">{level.name} · {topic.name}</p>
        <p className="font-extrabold text-wp-green">Score {score}</p>
      </div>
      <div className="mt-4 flex gap-1.5" aria-hidden="true">
        {questions.map((_, i) => <span key={i} className={`h-2 flex-1 rounded-full ${i < at ? "bg-wp-blue" : i === at ? "bg-wp-sun" : "bg-wp-ink/10"}`} />)}
      </div>

      <p className="mt-6 text-center text-sm font-bold text-slate-500">Question {at + 1} of {questions.length}</p>
      <div className="mt-2 flex items-center justify-center gap-3">
        <h2 data-testid="maths-question" className="text-center font-learn text-3xl font-extrabold leading-snug text-wp-ink sm:text-4xl">{question.text}</h2>
        <button type="button" onClick={() => narrate({ text: question.say, lang: "en-GB" })} aria-label="Read the question aloud" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-wp-blue/10 text-wp-blue hover:bg-wp-blue hover:text-white">
          <WpVolumeUp aria-hidden="true" />
        </button>
      </div>
      {question.shape && <Shape name={question.shape} />}
      {question.pictures && <Pictures groups={question.pictures} sign={question.sign} />}

      {question.choices ? (
        <div className="mx-auto mt-7 grid max-w-lg grid-cols-2 gap-3">
          {question.choices.map((choice) => {
            const isAnswer = answered && choice === question.answer;
            const isMiss = !isAnswer && given === choice;
            return (
              <button key={choice} type="button" disabled={answered} onClick={() => { setGiven(choice); check(choice); }}
                className={`min-h-[64px] rounded-2xl border-2 px-3 py-3 font-learn text-2xl font-extrabold capitalize transition ${isAnswer ? "border-wp-green bg-wp-green/10 text-wp-green" : isMiss ? "border-wp-red bg-wp-red/10 text-wp-red" : "border-wp-ink/15 bg-white text-wp-ink hover:border-wp-blue"}`}>
                {minus(choice)}
              </button>
            );
          })}
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); check(given); }} className="mx-auto mt-7 max-w-xs">
          {/* inputMode "none": the pad below is the keyboard on a phone. */}
          <input ref={input} value={minus(given)} inputMode="none" autoComplete="off" aria-label="Your answer" readOnly={answered}
            onChange={(e) => { setGiven(e.target.value.replace(/−/g, "-").replace(/[^0-9.-]/g, "").slice(0, 9)); setState((s) => (s === "wrong" ? "asking" : s)); }}
            className="w-full rounded-2xl border-2 border-wp-ink/15 bg-white px-4 py-3 text-center font-learn text-4xl font-extrabold text-wp-ink focus:border-wp-blue focus:outline-none" placeholder="?" />
          <div className="mt-4 grid grid-cols-3 gap-2">
            {["1", "2", "3", "4", "5", "6", "7", "8", "9", "−", "0", "."].map((key) => (
              <button key={key} type="button" disabled={answered} onClick={() => press(key)} aria-label={key === "−" ? "Minus sign" : key === "." ? "Decimal point" : key}
                className="min-h-[52px] rounded-2xl border-2 border-wp-ink/10 bg-white text-2xl font-extrabold text-wp-ink shadow-[0_3px_0_rgba(16,48,112,0.12)] active:translate-y-0.5 disabled:opacity-40">
                {key}
              </button>
            ))}
            <button type="button" disabled={answered} onClick={() => press("back")} aria-label="Delete" className="flex min-h-[52px] items-center justify-center rounded-2xl border-2 border-wp-ink/10 bg-wp-ink/5 text-xl text-wp-ink disabled:opacity-40"><WpBackspace aria-hidden="true" /></button>
            <button type="submit" disabled={answered || given === ""} className={`${BUTTONS.primary} col-span-2 disabled:opacity-40`}>Check</button>
          </div>
        </form>
      )}

      <div role="status" className="mt-6 text-center">
        {state === "right" && <p className="font-learn text-2xl font-extrabold text-wp-green">Well done! That&apos;s right.</p>}
        {state === "wrong" && <p className="rounded-2xl bg-wp-sun/20 p-4 font-bold text-wp-ink">Not quite. Try once more. <span className="block font-semibold">Hint: {question.hint}</span></p>}
        {state === "shown" && <p className="rounded-2xl bg-wp-ink/5 p-4 font-bold text-wp-ink">The answer is <span className="font-extrabold">{minus(question.answer)}</span>. <span className="block font-semibold">{question.hint}</span></p>}
      </div>
      {answered && (
        <div className="mt-4 text-center">
          <button ref={next} type="button" onClick={move} className={BUTTONS.primary}>{at + 1 < questions.length ? "Next question" : "See my score"}</button>
        </div>
      )}
    </div>
  );
}

export default function MathsPractice() {
  const [levelId, setLevelId] = useState("preschool");
  const [topic, setTopic] = useState(null);
  const box = useRef(null);
  const level = LEVELS.find((l) => l.id === levelId);

  const start = (chosen) => {
    setTopic(chosen);
    requestAnimationFrame(() => box.current?.scrollIntoView({ block: "start" }));
  };

  return (
    <PageShell
      current="/maths-practice"
      label="Free maths practice"
      icon={CalculatorIcon}
      title={<>Practise maths, <Highlight>free</Highlight></>}
      intro="Addition, subtraction, multiplication and division for pre-school to Grade 10. No account, no payment: pick a level and start."
    >
      <Section narrow>
        <div ref={box} className="scroll-mt-28">
          {topic ? (
            <Round key={`${level.id}-${topic.id}`} level={level} topic={topic} onLeave={() => setTopic(null)} />
          ) : (
            <>
              <h2 className="font-learn text-2xl font-extrabold text-wp-ink">1. Pick a level</h2>
              <div role="group" aria-label="Level" className="mt-4 flex flex-wrap gap-2">
                {LEVELS.map((l) => (
                  <button key={l.id} type="button" aria-pressed={l.id === levelId} onClick={() => setLevelId(l.id)}
                    className={`min-h-[48px] rounded-2xl border-2 px-4 font-extrabold ${l.id === levelId ? "border-wp-blue bg-wp-blue text-white" : "border-wp-ink/15 bg-white text-wp-ink hover:border-wp-blue"}`}>
                    {l.name}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-sm font-bold text-slate-500">Ages {level.ages}</p>

              <h2 className="mt-8 font-learn text-2xl font-extrabold text-wp-ink">2. Pick what to practise</h2>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {OPERATIONS.map((op, i) => (
                  <button key={op.id} type="button" onClick={() => start(level.topics.find((t) => t.id === op.id))} className={`${CARD} flex flex-col items-center gap-3 p-5 hover:-translate-y-0.5 hover:border-wp-blue`}>
                    <span aria-hidden="true" className={`flex h-16 w-16 items-center justify-center rounded-full font-learn text-4xl font-extrabold text-white ${TONES[toneAt(i)].solid}`}>{op.sign}</span>
                    <span className="font-extrabold text-wp-ink">{op.name}</span>
                  </button>
                ))}
              </div>

              <h3 className="mt-8 font-extrabold text-wp-ink">More for {level.name}</h3>
              <div className="mt-3 flex flex-wrap gap-3">
                {[...level.topics.filter((t) => !t.operation), MIXED].map((t) => (
                  <button key={t.id} type="button" onClick={() => start(t)} className={BUTTONS.secondary}>{t.name}</button>
                ))}
              </div>
              <p className="mt-8 text-sm font-bold text-slate-500">Each round has {ROUND} new questions. You get two tries and a hint.</p>
            </>
          )}
        </div>
      </Section>
      <ClosingPanel title="Want to keep your progress?" text="With an account your child gets lessons in every subject, saved progress, badges and exams.">
        <Link href="/register" className={BUTTONS.sun}>Sign up free</Link>
        <Link href="/learning" className={BUTTONS.ghost}>See what we teach</Link>
      </ClosingPanel>
    </PageShell>
  );
}
