"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { allQuestions, questionsBySubject, subjects } from "../data/school";
import { readStoredValue, STORAGE_KEYS, writeStoredValue } from "../lib/storage";

const cardClass = "rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgba(20,40,30,0.04)]";
const fieldClass = "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100";

function Eyebrow({ children }) {
  return <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-800">{children}</p>;
}

function PageIntro({ eyebrow, title, description, children }) {
  return (
    <section className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">{title}</h1>
        {description && <p className="mt-3 leading-7 text-slate-600">{description}</p>}
      </div>
      {children}
    </section>
  );
}

function SubjectCard({ subject }) {
  const tone = subject.color === "blue" ? "bg-blue-50 text-blue-800" : "bg-emerald-50 text-emerald-800";
  return (
    <article className={`${cardClass} flex h-full flex-col`}>
      <div className="mb-6 flex items-start justify-between">
        <span className={`grid h-12 w-12 place-items-center rounded-2xl text-sm font-black ${tone}`}>{subject.icon}</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{subject.category}</span>
      </div>
      <h2 className="text-xl font-extrabold text-slate-900">{subject.name}</h2>
      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{subject.description}</p>
      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs font-semibold text-slate-500">{subject.topics.length} learning topics</span>
        <Link href={`/subjects/${subject.id}`} className="text-sm font-bold text-emerald-800 hover:text-emerald-600">Explore subject <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}

function ProgressBar({ value, label }) {
  const safeValue = Math.max(0, Math.min(100, value));
  return (
    <div>
      <div className="mb-2 flex justify-between text-xs font-semibold text-slate-600">
        <span>{label}</span><span>{safeValue}%</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-label={label} aria-valuenow={safeValue} aria-valuemin="0" aria-valuemax="100">
        <div className="h-full rounded-full bg-emerald-600 transition-all" style={{ width: `${safeValue}%` }} />
      </div>
    </div>
  );
}

function QuestionCard({ question, index, selected, onSelect, submitted, subjectName }) {
  return (
    <fieldset className={`${cardClass} min-w-0`} disabled={submitted}>
      <legend className="sr-only">Question {index + 1}</legend>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Question {String(index + 1).padStart(2, "0")}</span>
        <div className="flex items-center gap-2">
          {subjectName && <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">{subjectName}</span>}
          <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800">{question.difficulty}</span>
        </div>
      </div>
      <p className="mb-5 text-base font-bold leading-7 text-slate-900">{question.question}</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {question.options.map((option, optionIndex) => {
          const isCorrect = submitted && optionIndex === question.answer;
          const isWrongSelection = submitted && selected === optionIndex && optionIndex !== question.answer;
          const isSelected = selected === optionIndex;
          return (
            <label key={`${question.id}-${optionIndex}`} className={`flex min-w-0 cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm leading-5 transition ${isCorrect ? "border-emerald-500 bg-emerald-50 text-emerald-900" : isWrongSelection ? "border-rose-400 bg-rose-50 text-rose-900" : isSelected ? "border-emerald-500 bg-emerald-50/60" : "border-slate-200 hover:border-emerald-300 hover:bg-slate-50"} ${submitted ? "cursor-default" : ""}`}>
              <input
                type="radio"
                name={question.id}
                value={optionIndex}
                checked={isSelected}
                onChange={() => onSelect(question.id, optionIndex)}
                className="mt-0.5 accent-emerald-700"
              />
              <span className="break-words">{option}</span>
              {isCorrect && <span className="ml-auto shrink-0 font-bold">Correct</span>}
              {isWrongSelection && <span className="ml-auto shrink-0 font-bold">Try again</span>}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function HomePage() {
  return (
    <main className="mx-auto max-w-7xl px-5 pb-10 pt-8 sm:px-8 sm:pt-12">
      <section className="relative overflow-hidden rounded-[2rem] bg-[#173b2c] px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border-[50px] border-white/5" aria-hidden="true" />
        <div className="relative max-w-2xl">
          <p className="mb-5 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-emerald-100">Your next chapter starts here</p>
          <h1 className="text-4xl font-black leading-[1.08] tracking-tight sm:text-6xl">Learn with focus.<br /><span className="text-emerald-300">Revise with purpose.</span></h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-emerald-50/80 sm:text-lg">One calm place to explore your subjects, practise exam questions and see how far you have come.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/subjects" className="rounded-full bg-[#d8f09e] px-6 py-3.5 text-center text-sm font-extrabold text-[#173b2c] transition hover:bg-white">Explore subjects <span aria-hidden="true">→</span></Link>
            <Link href="/quiz" className="rounded-full border border-white/30 px-6 py-3.5 text-center text-sm font-bold text-white transition hover:bg-white/10">Try a quick quiz</Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-emerald-100/80">
            <span>✓ Practice at your pace</span><span>✓ Instant feedback</span><span>✓ Progress saved on this device</span>
          </div>
        </div>
      </section>
      <section className="py-14 sm:py-16">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div><Eyebrow>Start learning</Eyebrow><h2 className="text-2xl font-black tracking-tight sm:text-3xl">Pick up where curiosity leads</h2></div>
          <Link href="/subjects" className="hidden text-sm font-bold text-emerald-800 hover:text-emerald-600 sm:block">All subjects →</Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2">{subjects.map((subject) => <SubjectCard key={subject.id} subject={subject} />)}</div>
      </section>
      <section className="grid gap-4 sm:grid-cols-3">
        {[
          ["01", "Learn the ideas", "Clear topic guides give you a starting point for every subject."],
          ["02", "Practise for exams", "Search examination-style questions and get comfortable with the format."],
          ["03", "See your progress", "Take a quiz, get marked instantly and keep a record of your results."],
        ].map(([number, title, description]) => (
          <article key={number} className="rounded-2xl border border-slate-200 bg-white p-5">
            <span className="text-xs font-black tracking-widest text-emerald-700">{number}</span>
            <h3 className="mt-4 font-extrabold">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}

export function SubjectsPage() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = subjects.filter((subject) =>
    `${subject.name} ${subject.description} ${subject.topics.map((topic) => topic.title).join(" ")}`.toLowerCase().includes(normalizedQuery),
  );
  return (
    <main className="mx-auto max-w-7xl px-5 pt-12 sm:px-8">
      <PageIntro eyebrow="Learning library" title="Explore your subjects" description="Choose a subject to open its learning materials and explore the key topics.">
        <div className="w-full sm:w-72"><label htmlFor="subject-search" className="sr-only">Search subjects or topics</label><input id="subject-search" className={fieldClass} placeholder="Search subjects or topics..." value={query} onChange={(event) => setQuery(event.target.value)} /></div>
      </PageIntro>
      {filtered.length ? <div className="grid gap-5 md:grid-cols-2">{filtered.map((subject) => <SubjectCard key={subject.id} subject={subject} />)}</div> : <p className={`${cardClass} text-center text-slate-600`}>No subjects or topics match “{query}”. Try another search.</p>}
    </main>
  );
}

export function SubjectDetail({ subjectId }) {
  const subject = subjects.find((item) => item.id === subjectId);
  if (!subject) {
    return <main className="mx-auto max-w-4xl px-5 py-16 sm:px-8"><div className={cardClass}><h1 className="text-2xl font-black">Subject not found</h1><p className="mt-2 text-slate-600">This subject is not available in the learning library.</p><Link className="mt-5 inline-block font-bold text-emerald-800" href="/subjects">Back to subjects →</Link></div></main>;
  }
  return (
    <main className="mx-auto max-w-5xl px-5 pt-12 sm:px-8">
      <Link href="/subjects" className="mb-7 inline-flex text-sm font-bold text-slate-500 hover:text-emerald-800">← All subjects</Link>
      <div className="mb-8 rounded-3xl bg-[#173b2c] p-7 text-white sm:p-10">
        <Eyebrow>{subject.category}</Eyebrow>
        <h1 className="text-4xl font-black tracking-tight">{subject.name}</h1>
        <p className="mt-4 max-w-2xl leading-7 text-emerald-50/80">{subject.description}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={`/practice?subject=${subject.id}`} className="rounded-full bg-[#d8f09e] px-5 py-3 text-sm font-extrabold text-[#173b2c]">Practise questions</Link>
          <Link href={`/quiz?subject=${subject.id}`} className="rounded-full border border-white/30 px-5 py-3 text-sm font-bold text-white">Take a quiz</Link>
        </div>
      </div>
      <PageIntro eyebrow="Study guide" title="Topics to explore" description="Start with the lesson that feels most useful. Come back any time to revise." />
      <div className="space-y-4">
        {subject.topics.map((topic, index) => (
          <article key={topic.title} className={`${cardClass} flex flex-col gap-4 sm:flex-row sm:items-start`}>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-50 text-sm font-black text-emerald-800">{String(index + 1).padStart(2, "0")}</span>
            <div className="flex-1">
              <h2 className="text-lg font-extrabold">{topic.title}</h2><p className="mt-1 text-sm leading-6 text-slate-600">{topic.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">{topic.lessons.map((lesson) => <li key={lesson} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">{lesson}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

export function PracticePage({ initialSubject = "" }) {
  const [query, setQuery] = useState("");
  const [subjectFilter, setSubjectFilter] = useState(initialSubject || "all");
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [notice, setNotice] = useState("");
  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return allQuestions.filter((question) => {
      const matchesText = `${question.question} ${question.options.join(" ")} ${question.topic} ${question.subjectName}`.toLowerCase().includes(normalizedQuery);
      const matchesSubject = subjectFilter === "all" || question.subjectId === subjectFilter;
      const matchesDifficulty = difficultyFilter === "all" || question.difficulty === difficultyFilter;
      return matchesText && matchesSubject && matchesDifficulty;
    });
  }, [query, subjectFilter, difficultyFilter]);
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState({});
  function checkAnswer(question) {
    setChecked((previous) => ({ ...previous, [question.id]: true }));
    setNotice("");
  }
  return (
    <main className="mx-auto max-w-5xl px-5 pt-12 sm:px-8">
      <PageIntro eyebrow="Exam practice" title="A little practice goes a long way" description="Find a question by topic, subject or keyword. Choose an answer to check it straight away." />
      <div className={`${cardClass} mb-6 grid gap-3 md:grid-cols-[1fr_190px_170px]`}>
        <div><label htmlFor="practice-search" className="mb-2 block text-xs font-bold text-slate-600">Search questions</label><input id="practice-search" className={fieldClass} placeholder="Try fractions, plants, energy..." value={query} onChange={(event) => setQuery(event.target.value)} /></div>
        <div><label htmlFor="practice-subject" className="mb-2 block text-xs font-bold text-slate-600">Subject</label><select id="practice-subject" className={fieldClass} value={subjectFilter} onChange={(event) => setSubjectFilter(event.target.value)}><option value="all">All subjects</option>{subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}</select></div>
        <div><label htmlFor="practice-difficulty" className="mb-2 block text-xs font-bold text-slate-600">Difficulty</label><select id="practice-difficulty" className={fieldClass} value={difficultyFilter} onChange={(event) => setDifficultyFilter(event.target.value)}><option value="all">All levels</option><option>Easy</option><option>Medium</option><option>Hard</option></select></div>
      </div>
      <p role="status" aria-live="polite" className="mb-4 text-sm font-semibold text-slate-500">{filtered.length} {filtered.length === 1 ? "question" : "questions"} found</p>
      {notice && <p role="status" className="mb-4 rounded-xl bg-rose-50 p-4 text-sm font-semibold text-rose-800">{notice}</p>}
      <div className="space-y-4">
        {filtered.map((question, index) => (
          <div key={question.id}>
            <QuestionCard question={question} index={index} selected={answers[question.id]} onSelect={(id, value) => setAnswers((previous) => ({ ...previous, [id]: value }))} submitted={Boolean(checked[question.id])} subjectName={question.subjectName} />
            <div className="mt-2 flex justify-end">
              {!checked[question.id] ? <button type="button" disabled={answers[question.id] === undefined} onClick={() => checkAnswer(question)} className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-40">Check answer</button> : <p role="status" className={`px-2 py-2 text-sm font-bold ${answers[question.id] === question.answer ? "text-emerald-800" : "text-rose-700"}`}>{answers[question.id] === question.answer ? "That’s right. Nice work!" : `Not quite. The correct answer is ${question.options[question.answer]}.`}</p>}
            </div>
          </div>
        ))}
        {!filtered.length && <div className={`${cardClass} text-center`}><h2 className="font-bold">No questions found</h2><p className="mt-1 text-sm text-slate-600">Try a different search or change the filters.</p></div>}
      </div>
    </main>
  );
}

export function QuizPage({ initialSubject = "" }) {
  const [subjectId, setSubjectId] = useState(
    questionsBySubject[initialSubject] ? initialSubject : "",
  );
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [storageError, setStorageError] = useState("");
  const questions = questionsBySubject[subjectId] || [];

  function submitQuiz(event) {
    event.preventDefault();
    const correct = questions.reduce((total, question) => total + (answers[question.id] === question.answer ? 1 : 0), 0);
    const percentage = Math.round((correct / questions.length) * 100);
    const completedAt = new Date().toISOString();
    const quizResult = {
      id: `${subjectId}-${completedAt}`,
      subjectId,
      subjectName: subjects.find((subject) => subject.id === subjectId).name,
      score: correct,
      total: questions.length,
      percentage,
      completedAt,
    };
    try {
      const currentUser = readStoredValue(STORAGE_KEYS.currentUser, null);
      const results = readStoredValue(STORAGE_KEYS.results, []);
      writeStoredValue(STORAGE_KEYS.results, [...results, { ...quizResult, email: currentUser?.email || null }]);
      setResult(quizResult);
      setStorageError("");
    } catch (error) {
      setStorageError(`Your score is ${correct}/${questions.length} (${percentage}%), but this browser could not save your progress. ${error.message}`);
      setResult(quizResult);
    }
  }

  function startOver() {
    setAnswers({});
    setResult(null);
  }

  return (
    <main className="mx-auto max-w-5xl px-5 pt-12 sm:px-8">
      <PageIntro eyebrow="Quick quiz" title="Put your knowledge to the test" description="Choose a subject, answer ten questions and get your score with the answer key." />
      <div className={`${cardClass} mb-6`}>
        <label htmlFor="quiz-subject" className="mb-2 block text-sm font-bold">Choose a subject</label>
        <select id="quiz-subject" className={`${fieldClass} max-w-lg`} value={subjectId} onChange={(event) => { setSubjectId(event.target.value); setAnswers({}); setResult(null); }}>
          <option value="">Select a subject to begin</option>
          {subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}
        </select>
      </div>
      {storageError && <p role="alert" className="mb-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">{storageError}</p>}
      {result ? (
        <section className="space-y-5">
          <div role="status" aria-live="polite" className="rounded-3xl bg-[#173b2c] p-7 text-white sm:p-9">
            <Eyebrow>Quiz complete</Eyebrow>
            <h2 className="text-3xl font-black">{result.percentage}% <span className="text-lg font-semibold text-emerald-100">· {result.score} out of {result.total} correct</span></h2>
            <p className="mt-2 text-emerald-50/80">{result.percentage >= 80 ? "Excellent work. Keep building on that understanding." : result.percentage >= 50 ? "Good effort. Review the answers below and have another go." : "Every attempt is progress. Take a look at the answer key and try again."}</p>
            <button type="button" onClick={startOver} className="mt-5 rounded-full bg-[#d8f09e] px-5 py-3 text-sm font-extrabold text-[#173b2c]">Try again</button>
          </div>
          {questions.map((question, index) => <QuestionCard key={question.id} question={question} index={index} selected={answers[question.id]} onSelect={() => {}} submitted subjectName={null} />)}
        </section>
      ) : subjectId ? (
        <form onSubmit={submitQuiz} className="space-y-4">
          <p role="status" aria-live="polite" className="text-sm font-semibold text-slate-500">{Object.keys(answers).length} of {questions.length} answered · your progress is saved when you submit</p>
          {questions.map((question, index) => <QuestionCard key={question.id} question={question} index={index} selected={answers[question.id]} onSelect={(id, value) => setAnswers((previous) => ({ ...previous, [id]: value }))} submitted={false} />)}
          <button type="submit" className="w-full rounded-full bg-emerald-800 px-6 py-4 text-sm font-extrabold text-white transition hover:bg-emerald-700">Submit quiz and see my score</button>
        </form>
      ) : <div className={`${cardClass} text-center text-slate-600`}>Select one of the subjects above to start a quiz.</div>}
    </main>
  );
}

export function DashboardPage() {
  const [user, setUser] = useState(null);
  const [results, setResults] = useState([]);
  const [storageError, setStorageError] = useState("");
  useEffect(() => {
    let active = true;
    try {
      const savedUser = readStoredValue(STORAGE_KEYS.currentUser, null);
      const savedResults = readStoredValue(STORAGE_KEYS.results, []);
      queueMicrotask(() => {
        if (active) {
          setUser(savedUser);
          setResults(savedResults);
        }
      });
    } catch (error) {
      queueMicrotask(() => {
        if (active) setStorageError(`Saved progress could not be read from this browser. ${error.message}`);
      });
    }
    return () => {
      active = false;
    };
  }, []);
  const userResults = results.filter((result) => !user?.email || result.email === user.email);
  const average = userResults.length ? Math.round(userResults.reduce((total, result) => total + result.percentage, 0) / userResults.length) : 0;
  const completedSubjects = new Set(userResults.map((result) => result.subjectId));
  function logOut() {
    try {
      window.localStorage.removeItem(STORAGE_KEYS.currentUser);
      setUser(null);
    } catch (error) {
      setStorageError(`Could not log out from this browser. ${error.message}`);
    }
  }
  return (
    <main className="mx-auto max-w-7xl px-5 pt-12 sm:px-8">
      <PageIntro eyebrow="Your learning space" title={user ? `Welcome back, ${user.name.split(" ")[0]}` : "Your progress, all in one place"} description={user ? "Every quiz you complete helps you see what is clicking and what to revisit." : "Create an account or log in to keep your learning history linked to you."}>
        {user ? <button type="button" onClick={logOut} className="rounded-full border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-white">Log out</button> : <Link href="/login" className="rounded-full bg-slate-900 px-5 py-3 text-center text-sm font-bold text-white hover:bg-emerald-800">Log in</Link>}
      </PageIntro>
      {storageError && <p role="alert" className="mb-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">{storageError}</p>}
      {!user && <div className="mb-7 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm leading-6 text-emerald-950">Quiz results saved on this device are shown here. <Link href="/register" className="font-extrabold underline underline-offset-2">Create a free learner account</Link> to connect future results to your profile.</div>}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ["Quizzes completed", String(userResults.length).padStart(2, "0"), "Your attempts so far"],
          ["Average score", `${average}%`, userResults.length ? "Across completed quizzes" : "Take a quiz to get started"],
          ["Subjects explored", `${completedSubjects.size} / ${subjects.length}`, "Subjects with quiz results"],
        ].map(([label, value, note]) => <article key={label} className={cardClass}><p className="text-sm font-semibold text-slate-500">{label}</p><p className="mt-3 text-4xl font-black tracking-tight">{value}</p><p className="mt-2 text-xs text-slate-500">{note}</p></article>)}
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <section className={cardClass}>
          <div className="mb-6 flex items-center justify-between"><div><Eyebrow>Keep going</Eyebrow><h2 className="text-xl font-black">Subject progress</h2></div><Link href="/subjects" className="text-sm font-bold text-emerald-800">Explore →</Link></div>
          <div className="space-y-6">{subjects.map((subject) => {
            const subjectResults = userResults.filter((result) => result.subjectId === subject.id);
            const progress = subjectResults.length ? Math.max(...subjectResults.map((result) => result.percentage)) : 0;
            return <ProgressBar key={subject.id} value={progress} label={subject.name} />;
          })}</div>
        </section>
        <section className={cardClass}>
          <div className="mb-6 flex items-center justify-between"><div><Eyebrow>Recent activity</Eyebrow><h2 className="text-xl font-black">Quiz history</h2></div><Link href="/quiz" className="text-sm font-bold text-emerald-800">Take a quiz →</Link></div>
          {userResults.length ? <div className="divide-y divide-slate-100">{[...userResults].reverse().map((result) => <article key={result.id} className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0"><div><h3 className="font-bold">{result.subjectName}</h3><p className="mt-1 text-xs text-slate-500">{new Date(result.completedAt).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })} · {result.score}/{result.total} correct</p></div><span className={`rounded-full px-3 py-1.5 text-sm font-extrabold ${result.percentage >= 70 ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-800"}`}>{result.percentage}%</span></article>)}</div> : <div className="rounded-2xl bg-slate-50 p-6 text-center"><p className="font-bold text-slate-800">Your first result is waiting</p><p className="mt-1 text-sm text-slate-600">Complete a quiz and your score will appear here.</p><Link href="/quiz" className="mt-4 inline-block text-sm font-extrabold text-emerald-800">Start a quiz →</Link></div>}
        </section>
      </div>
    </main>
  );
}

function AccountForm({ mode }) {
  const isRegister = mode === "register";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  function submit(event) {
    event.preventDefault();
    setMessage("");
    setError("");
    const cleanEmail = email.trim().toLowerCase();
    if (isRegister && name.trim().length < 2) {
      setError("Enter your name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("Enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Your password must be at least 6 characters.");
      return;
    }
    try {
      const users = readStoredValue(STORAGE_KEYS.users, []);
      if (isRegister) {
        if (users.some((userItem) => userItem.email === cleanEmail)) {
          setError("An account with that email already exists. Try logging in.");
          return;
        }
        const newUser = { name: name.trim(), email: cleanEmail, password };
        writeStoredValue(STORAGE_KEYS.users, [...users, newUser]);
        writeStoredValue(STORAGE_KEYS.currentUser, { name: newUser.name, email: newUser.email });
        setMessage("Your account is ready. You are now logged in.");
      } else {
        const matchedUser = users.find((userItem) => userItem.email === cleanEmail && userItem.password === password);
        if (!matchedUser) {
          setError("We could not find an account with those details. Check them or register first.");
          return;
        }
        writeStoredValue(STORAGE_KEYS.currentUser, { name: matchedUser.name, email: matchedUser.email });
        setMessage(`Welcome back, ${matchedUser.name.split(" ")[0]}!`);
      }
    } catch (storageException) {
      setError(`Your browser could not save this account. ${storageException.message}`);
    }
  }
  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <div className="grid overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_12px_40px_rgba(20,40,30,0.06)] md:grid-cols-[0.9fr_1.1fr]">
        <aside className="bg-[#173b2c] p-8 text-white sm:p-10">
          <Eyebrow>{isRegister ? "A fresh start" : "Welcome back"}</Eyebrow>
          <h1 className="text-3xl font-black leading-tight">{isRegister ? "Make this your space to grow." : "Pick up right where you left off."}</h1>
          <p className="mt-4 leading-7 text-emerald-50/80">{isRegister ? "Your quiz scores and learning progress stay saved on this device, ready for your next study session." : "Log in to find your quiz history and keep your learning journey moving."}</p>
          <div className="mt-8 space-y-3 text-sm text-emerald-50/90"><p>✓ Explore focused topic guides</p><p>✓ Practise with instant feedback</p><p>✓ Keep track of every quiz</p></div>
        </aside>
        <section className="p-7 sm:p-10">
          <h2 className="text-2xl font-black">{isRegister ? "Create your account" : "Log in to Smart School"}</h2>
          <p className="mt-2 text-sm text-slate-600">{isRegister ? "It only takes a moment to get started." : "Your progress is stored in this browser."}</p>
          <form onSubmit={submit} className="mt-7 space-y-4">
            {isRegister && <div><label htmlFor="name" className="mb-2 block text-sm font-bold">Your name</label><input id="name" autoComplete="name" minLength={2} required className={fieldClass} value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Alex learner" /></div>}
            <div><label htmlFor="email" className="mb-2 block text-sm font-bold">Email address</label><input id="email" type="email" autoComplete="email" required className={fieldClass} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" /></div>
            <div><label htmlFor="password" className="mb-2 block text-sm font-bold">Password</label><input id="password" type="password" autoComplete={isRegister ? "new-password" : "current-password"} minLength={6} required className={fieldClass} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 6 characters" /></div>
            {error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-800">{error}</p>}
            {message && <div role="status" className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-950"><p className="font-semibold">{message}</p><Link href="/dashboard" className="mt-2 inline-block font-extrabold underline underline-offset-2">Go to your dashboard →</Link></div>}
            <button type="submit" className="w-full rounded-full bg-emerald-800 px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-emerald-700">{isRegister ? "Create account" : "Log in"}</button>
          </form>
          <p className="mt-6 text-sm text-slate-600">{isRegister ? "Already have an account?" : "New to Smart School?"} <Link href={isRegister ? "/login" : "/register"} className="font-extrabold text-emerald-800 hover:underline">{isRegister ? "Log in" : "Create an account"}</Link></p>
          <p className="mt-5 border-t border-slate-100 pt-4 text-xs leading-5 text-slate-500">Demo account data is stored in your browser for this learning project. Use a sample password and do not enter a password you use elsewhere.</p>
        </section>
      </div>
    </main>
  );
}

export function LoginPage() {
  return <AccountForm mode="login" />;
}

export function RegisterPage() {
  return <AccountForm mode="register" />;
}
