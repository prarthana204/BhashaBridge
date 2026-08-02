import { useState } from 'react';
import type { PracticeQuestion } from '../data/types';
import { useStore } from '../store/progress';
import { speak } from '../lib/speech';

function normalize(s: string): string {
  return s.trim().toLowerCase().replace(/[.,!?]/g, '').replace(/\s+/g, ' ');
}

export function Practice({
  questions,
  speechLang,
  onComplete,
}: {
  questions: PracticeQuestion[];
  speechLang: string;
  onComplete: () => void;
}) {
  const { recordAnswer } = useStore();
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [typed, setTyped] = useState('');
  const [arranged, setArranged] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[idx];
  const isCorrect = (): boolean => {
    if (q.type === 'mcq') return selected === q.answer;
    if (q.type === 'arrange') return normalize(arranged.join(' ')) === normalize(q.answer);
    return normalize(typed) === normalize(q.answer);
  };

  const check = () => {
    if (checked) return;
    const ok = isCorrect();
    setChecked(true);
    recordAnswer(ok);
    if (ok) setCorrectCount((c) => c + 1);
  };

  const next = () => {
    if (idx + 1 >= questions.length) {
      setDone(true);
      onComplete();
      return;
    }
    setIdx((i) => i + 1);
    setSelected(null);
    setTyped('');
    setArranged([]);
    setChecked(false);
  };

  if (done) {
    const pct = Math.round((correctCount / questions.length) * 100);
    return (
      <div className="animate-pop rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
        <div className="text-5xl">{pct >= 80 ? '🎉' : pct >= 50 ? '👍' : '💪'}</div>
        <h3 className="mt-3 text-xl font-bold">Practice complete!</h3>
        <p className="mt-1 text-slate-500">
          You got {correctCount} / {questions.length} correct ({pct}%)
        </p>
        <p className="mt-2 text-sm font-semibold text-brand-500">+{correctCount * 10} XP earned</p>
      </div>
    );
  }

  const chip = (label: string, onClick: () => void, key: string) => (
    <button
      key={key}
      onClick={onClick}
      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium hover:border-brand-400 dark:border-slate-600 dark:bg-slate-800"
    >
      {label}
    </button>
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex items-center justify-between">
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:bg-slate-800">
          {q.type.replace('-', ' ')}
        </span>
        <span className="text-xs text-slate-400">
          {idx + 1} / {questions.length}
        </span>
      </div>

      <p className="text-lg font-semibold">{q.prompt}</p>

      {(q.type === 'listening') && (
        <button
          onClick={() => q.audioText && speak(q.audioText, speechLang)}
          className="mt-3 inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600"
        >
          🔊 Play again
        </button>
      )}

      {/* MCQ */}
      {q.type === 'mcq' && q.options && (
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {q.options.map((opt) => {
            const state = !checked
              ? selected === opt
                ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10'
                : 'border-slate-200 dark:border-slate-700'
              : opt === q.answer
                ? 'border-green-500 bg-green-50 dark:bg-green-500/10'
                : selected === opt
                  ? 'border-red-400 bg-red-50 dark:bg-red-500/10'
                  : 'border-slate-200 opacity-60 dark:border-slate-700';
            return (
              <button
                key={opt}
                disabled={checked}
                onClick={() => setSelected(opt)}
                className={`rounded-xl border-2 px-4 py-3 text-left text-sm font-medium transition ${state}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      )}

      {/* Arrange */}
      {q.type === 'arrange' && q.options && (
        <div className="mt-4">
          <div className="min-h-[3rem] rounded-xl border-2 border-dashed border-slate-300 p-2 dark:border-slate-700">
            <div className="flex flex-wrap gap-2">
              {arranged.map((w, i) =>
                chip(w, () => !checked && setArranged((a) => a.filter((_, j) => j !== i)), 'a' + i),
              )}
              {arranged.length === 0 && <span className="p-1 text-sm text-slate-400">Tap words below…</span>}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {q.options
              .filter((o) => !arranged.includes(o) || arranged.filter((a) => a === o).length < q.options!.filter((x) => x === o).length)
              .map((w, i) => chip(w, () => !checked && setArranged((a) => [...a, w]), 'o' + i))}
          </div>
        </div>
      )}

      {/* Fill / typing / listening */}
      {(q.type === 'fill-blank' || q.type === 'typing' || q.type === 'listening') && (
        <input
          value={typed}
          disabled={checked}
          onChange={(e) => setTyped(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && check()}
          placeholder="Type your answer…"
          className="mt-4 w-full rounded-xl border-2 border-slate-200 bg-transparent px-4 py-3 text-sm outline-none focus:border-brand-400 dark:border-slate-700"
        />
      )}

      {checked && (
        <div
          className={`mt-4 rounded-xl px-4 py-3 text-sm font-medium ${
            isCorrect()
              ? 'bg-green-100 text-green-800 dark:bg-green-500/15 dark:text-green-300'
              : 'bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-300'
          }`}
        >
          {isCorrect() ? '✅ Correct!' : `❌ Not quite — answer: ${q.answer}`}
        </div>
      )}

      <div className="mt-5 flex justify-end gap-2">
        {!checked ? (
          <button
            onClick={check}
            className="rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-40"
            disabled={q.type === 'mcq' ? !selected : q.type === 'arrange' ? arranged.length === 0 : !typed}
          >
            Check
          </button>
        ) : (
          <button
            onClick={next}
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
          >
            {idx + 1 >= questions.length ? 'Finish' : 'Next'}
          </button>
        )}
      </div>
    </div>
  );
}
