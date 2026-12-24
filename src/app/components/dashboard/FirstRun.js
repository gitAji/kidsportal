// What a parent sees before adding a child: what to do, what the child gets,
// and what will appear here afterwards.
import React from 'react';
import Image from 'next/image';
import { FaPlus } from 'react-icons/fa';
import LearnerCard, { SHELL } from './LearnerCard';
import DashboardHero from './DashboardHero';

const STEPS = [
  { title: 'Add your child', text: 'Their name, age and grade, plus a username and password you choose.', tone: 'bg-wp-blue' },
  { title: 'They start learning', text: 'Press Start Learning here, or they sign in on the Student Login page.', tone: 'bg-wp-green' },
  { title: 'You follow along', text: 'See what they finished, send a message and set screen-time limits.', tone: 'bg-wp-red' },
];

const SUBJECTS = [
  ['English', 'books'], ['Maths', 'straight-ruler'], ['Tamil', null], ['Science', 'microscope'],
  ['Computer Science', 'laptop'], ['Coding', 'robot'], ['Life Skills', 'seedling'],
];

const sampleChild = () => {
  const today = new Date().toISOString();
  return {
    id: 'example', name: 'Your child', grade: 'Grade 1', avatar: 'rocket', username: 'their-username',
    assignedTasks: [{ taskId: 'example', taskName: 'Counting to 20', status: 'completed', completedAt: today }],
  };
};

const FirstRun = ({ greeting, onAdd }) => (
  <div className="space-y-8">
    <DashboardHero
      eyebrow={greeting}
      title="Let's set up your first learner"
      text="Add your child and they get their own sign-in, their own learning path and a friendly professor to guide them."
    >
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="button" onClick={onAdd} className="flex min-h-[52px] items-center gap-2 rounded-2xl bg-wp-sun px-7 text-base font-extrabold text-wp-ink shadow-[0_5px_0_rgba(0,0,0,0.3)] transition hover:-translate-y-0.5 active:translate-y-0.5">
          <FaPlus aria-hidden /> Add your child
        </button>
        <p className="text-sm font-bold text-white/75">Preschool to Grade 10 · No ads</p>
      </div>
    </DashboardHero>

    <section aria-labelledby="how-it-works">
      <h2 id="how-it-works" className="mb-4 font-learn text-2xl font-extrabold text-wp-ink">How it works</h2>
      <ol className="grid gap-4 md:grid-cols-3">
        {STEPS.map((step, i) => (
          <li key={step.title} className={`${SHELL} p-6`}>
            <span aria-hidden className={`mb-4 flex h-10 w-10 items-center justify-center rounded-full font-learn text-lg font-extrabold text-white ${step.tone}`}>{i + 1}</span>
            <h3 className="font-learn text-lg font-extrabold text-wp-ink">{step.title}</h3>
            <p className="mt-1 text-sm font-semibold leading-relaxed text-slate-600">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>

    <div className="grid gap-8 lg:grid-cols-2">
      <section aria-labelledby="subjects">
        <h2 id="subjects" className="mb-4 font-learn text-2xl font-extrabold text-wp-ink">What they can learn</h2>
        <div className={`${SHELL} p-5 sm:p-6`}>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {SUBJECTS.map(([name, picture]) => (
              <li key={name} className="flex flex-col items-center gap-2 rounded-2xl bg-slate-50 p-3 text-center">
                {picture
                  ? <Image src={`/images/lesson/${picture}.svg`} alt="" width={40} height={40} unoptimized />
                  : <span aria-hidden lang="ta" className="flex h-10 items-center font-learn text-3xl font-extrabold text-wp-red">அ</span>}
                <span className="text-sm font-extrabold leading-tight text-wp-ink">{name}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm font-semibold text-slate-600">Short lessons, quizzes and exams.</p>
        </div>
      </section>

      <section aria-labelledby="preview">
        <h2 id="preview" className="mb-4 flex items-center gap-3 font-learn text-2xl font-extrabold text-wp-ink">
          What you&apos;ll see here
          <span className="rounded-full bg-wp-sun/25 px-3 py-0.5 font-sans text-xs font-extrabold uppercase tracking-wider text-wp-amber">Example</span>
        </h2>
        {/* A picture of the card: nothing in it can be pressed. */}
        <div inert className="pointer-events-none select-none">
          <LearnerCard child={sampleChild()} />
        </div>
      </section>
    </div>
  </div>
);

export default FirstRun;
