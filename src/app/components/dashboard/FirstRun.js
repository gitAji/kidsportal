// What a parent sees before adding a child: what to do, what the child gets,
// and what will appear here afterwards.
import React from 'react';
import Image from 'next/image';
import { FaPlus } from 'react-icons/fa';
import LearnerCard, { SHELL } from './LearnerCard';
import DashboardHero from './DashboardHero';

const STEPS = [
  { title: 'Add your child', text: 'Their name, age and grade, plus a username and password you choose.' },
  { title: 'They start learning', text: 'Press Start Learning here, or they sign in on the Student Login page.' },
  { title: 'You follow along', text: 'See what they finished, send a message and set screen-time limits.' },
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
  <div className="space-y-6">
    <DashboardHero
      eyebrow={greeting}
      title="Let's set up your first learner"
      text="Add your child and they get their own sign-in, their own learning path and a friendly professor to guide them."
    >
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="button" onClick={onAdd} className="flex min-h-12 items-center gap-2 rounded-lg bg-wp-blue px-5 text-sm font-bold text-white transition-colors hover:bg-wp-ink">
          <FaPlus aria-hidden /> Add your child
        </button>
        <p className="text-sm text-slate-500">Preschool to Grade 10 · No ads</p>
      </div>
    </DashboardHero>

    <section aria-labelledby="how-it-works">
      <h2 id="how-it-works" className="mb-3 text-lg font-bold text-slate-900">How it works</h2>
      <ol className="grid gap-4 md:grid-cols-3">
        {STEPS.map((step, i) => (
          <li key={step.title} className={`${SHELL} p-5`}>
            <span aria-hidden className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-wp-blue/10 text-sm font-bold text-wp-blue">{i + 1}</span>
            <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>

    <div className="grid gap-6 lg:grid-cols-2">
      <section aria-labelledby="subjects">
        <h2 id="subjects" className="mb-3 text-lg font-bold text-slate-900">What they can learn</h2>
        <div className={`${SHELL} p-5 sm:p-6`}>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {SUBJECTS.map(([name, picture]) => (
              <li key={name} className="flex flex-col items-center gap-2 rounded-xl border border-slate-100 p-3 text-center">
                {picture
                  ? <Image src={`/images/lesson/${picture}.svg`} alt="" width={40} height={40} unoptimized />
                  : <span aria-hidden lang="ta" className="flex h-10 items-center font-learn text-3xl font-extrabold text-wp-red">அ</span>}
                <span className="text-sm font-semibold leading-tight text-slate-700">{name}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-slate-500">Short lessons, quizzes and exams.</p>
        </div>
      </section>

      <section aria-labelledby="preview">
        <h2 id="preview" className="mb-3 flex items-center gap-3 text-lg font-bold text-slate-900">
          What you&apos;ll see here
          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-500">Example</span>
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
