'use client';

import { useState, type FormEvent } from 'react';

type Result = {
  overview: string;
  questions: { question: string; priority: number; evidence: string }[];
  repeats: { topic: string; papers: string; reason: string }[];
  revision: { topic: string; minutes: number; marks: number; action: string }[];
};

const sampleSyllabus = `Data Structures: stacks and queues; binary search trees and traversal; sorting with insertion and merge sort; graph traversal (BFS and DFS).`;
const samplePapers = `2024\n1. Trace the stack for A+B*C converted to postfix. (6 marks)\n2. Insert 30, 10, 50, 20 into a BST and write its inorder traversal. (8 marks)\n3. Trace BFS from A on a graph with edges A-B, A-C, B-D. (6 marks)\n\n2025\n1. Convert (A+B)*C to postfix using a stack. (6 marks)\n2. Build a BST from 50, 20, 70, 10, 30 and list inorder and preorder. (8 marks)\n3. Trace merge sort on [4, 1, 7, 2]. (6 marks)`;
const sampleResult: Result = {
  overview: 'Both papers test tree traversal and stack-based expression conversion. BFS and merge sort appear once each. Keep the rest of the syllabus on your checklist.',
  questions: [
    { question: 'Build a BST from 40, 20, 60, 10 and 30. Write its inorder and preorder traversals.', priority: 94, evidence: '2024 Q2 and 2025 Q2 both ask for building a BST and tracing it.' },
    { question: 'Convert A*(B+C)-D to postfix. Show the operator stack at each step.', priority: 90, evidence: '2024 Q1 and 2025 Q1 both ask for a postfix trace.' },
    { question: 'Trace BFS from A on edges A-B, A-C, B-D and C-E. Show the queue.', priority: 55, evidence: '2024 Q3 tests a BFS trace; no graph question appears in the supplied 2025 paper.' },
  ],
  repeats: [
    { topic: 'Binary search trees', papers: '2024 Q2, 2025 Q2', reason: 'Build a tree and trace its traversals.' },
    { topic: 'Stack-based postfix conversion', papers: '2024 Q1, 2025 Q1', reason: 'Show stack operations and operator precedence.' },
  ],
  revision: [
    { topic: 'Postfix conversion', minutes: 20, marks: 6, action: 'Trace two expressions with brackets and mixed precedence.' },
    { topic: 'Binary search trees', minutes: 35, marks: 8, action: 'Draw two BSTs and check inorder and preorder by hand.' },
    { topic: 'BFS', minutes: 35, marks: 3, action: 'Trace one graph and write the queue after each step.' },
  ],
};

const card = 'rounded-2xl border border-[#d6dfd4] bg-white p-5';
const label = 'text-xs font-bold tracking-[0.18em] uppercase text-[#315b46]';

export default function Home() {
  const [syllabus, setSyllabus] = useState('');
  const [papers, setPapers] = useState('');
  const [result, setResult] = useState<Result | null>(null);
  const [example, setExample] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function predict(e: FormEvent) {
    e.preventDefault();
    if (loading) return;
    setLoading(true); setError(''); setResult(null); setExample(false);
    try {
      const response = await fetch('/api/predict', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ syllabus, papers }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not generate predictions. Please try again.');
      setResult(data);
    } catch (err) {
      setError(err instanceof Error && err.name !== 'SyntaxError' ? err.message : 'Could not generate predictions. Please try again.');
    } finally { setLoading(false); }
  }

  return (
    <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-16">
      <header className="mb-8 sm:mb-12">
        <p className={`${label} mb-4`}>01 / Exam prep lab</p>
        <h1 className="text-5xl leading-none font-black tracking-tight sm:text-7xl">Paper Predictor<span className="text-[#438269]">.</span></h1>
        <p className="mt-4 max-w-xl text-lg text-[#405449]">See what keeps coming up, practise likely question types, and decide what to revise first.</p>
      </header>
      <form onSubmit={predict} className="rounded-3xl bg-[#173e30] p-5 text-white sm:p-7">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="grid gap-2 font-semibold">Syllabus
            <textarea className="min-h-44 w-full rounded-xl bg-[#f9fbf7] p-3 text-sm font-normal text-[#172b22] outline-offset-4" rows={6} value={syllabus} onChange={(e) => setSyllabus(e.target.value)} maxLength={12000} placeholder="Paste your course units or topic list…" required />
          </label>
          <label className="grid gap-2 font-semibold">Past papers
            <textarea className="min-h-44 w-full rounded-xl bg-[#f9fbf7] p-3 text-sm font-normal text-[#172b22] outline-offset-4" rows={6} value={papers} onChange={(e) => setPapers(e.target.value)} maxLength={30000} placeholder="Paste 2–3 public past papers. Label each with its year, and include marks if you have them." required />
          </label>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button className="rounded-full bg-[#e3fa8a] px-6 py-3 font-bold text-[#172b22] disabled:opacity-50" disabled={loading || !syllabus.trim() || !papers.trim()}>{loading ? 'Reading past papers…' : 'Predict'}</button>
          <button type="button" disabled={loading} className="rounded-full border border-[#a8c6b5] px-5 py-3 font-semibold disabled:opacity-50" onClick={() => { setSyllabus(sampleSyllabus); setPapers(samplePapers); setResult(sampleResult); setExample(true); setError(''); }}>See worked example</button>
        </div>
        <p className="mt-3 text-xs text-[#ddeddf]">For study practice only. Predict sends your text to Google Gemini; remove names and private details.</p>
      </form>
      <div aria-live="polite" aria-busy={loading}>
        {error && <p role="alert" className="mt-5 rounded-xl bg-[#f9e4d5] p-4 text-[#592d17]">{error}</p>}
        {result && <section className="mt-9 grid gap-7">
          <div className="rounded-2xl bg-[#e5ebde] p-5"><p className={label}>{example ? 'Worked example / not a live result' : 'Prediction / study guidance only'}</p><p className="mt-2">{result.overview}</p></div>
          <div><h2 className="mb-3 text-2xl font-bold">Practice questions</h2><p className="mb-4 text-sm text-[#405449]">Priority scores are based on the supplied evidence. They are not probabilities.</p>
            <div className="grid gap-3 sm:grid-cols-2">{result.questions.map((q, i) => <article className={card} key={i}><p className={label}>Priority {q.priority}/100</p><h3 className="mt-2 font-bold">{q.question}</h3><p className="mt-2 text-sm text-[#405449]">{q.evidence}</p></article>)}</div>
          </div>
          <div><h2 className="mb-3 text-2xl font-bold">Topics that repeat</h2>
            {!result.repeats.length && <p>No repeat was found in the supplied papers.</p>}
            <div className="grid gap-3 sm:grid-cols-2">{result.repeats.map((r, i) => <article className={card} key={i}><h3 className="font-bold">{r.topic}</h3><p className="mt-1 text-sm font-semibold text-[#315b46]">{r.papers}</p><p className="mt-2 text-sm text-[#405449]">{r.reason}</p></article>)}</div>
          </div>
          <div><h2 className="mb-3 text-2xl font-bold">Revision order</h2><p className="mb-4 text-sm text-[#405449]">Sorted by estimated marks covered per hour, not a guarantee of marks earned.</p>
            <ol className="grid gap-3">{result.revision.map((r, i) => <li className={card} key={i}><p className={label}>#{i + 1} · {r.minutes} min · est. {r.marks} marks</p><h3 className="mt-1 font-bold">{r.topic}</h3><p className="mt-1 text-sm text-[#405449]">{r.action}</p></li>)}</ol>
          </div>
        </section>}
      </div>
    </main>
  );
}
