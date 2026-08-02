import { useState } from 'react';
import { Link } from 'react-router-dom';
import { search, type SearchItem } from '../data/searchIndex';

const ICON: Record<SearchItem['kind'], string> = {
  destination: '📍',
  module: '📂',
  conversation: '💬',
  phrase: '🆘',
};

const QUICK = ['hospital', 'police', 'taxi', 'food', 'emergency', 'greetings', 'directions', 'shopping'];

export function SearchPage() {
  const [q, setQ] = useState('');
  const results = search(q);

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl font-bold">🔎 Search</h1>
      <p className="mt-1 text-slate-500">Find a destination, situation, conversation or emergency phrase.</p>

      <input
        autoFocus
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Try 'hospital', 'taxi', 'Kolkata'…"
        className="mt-4 w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 outline-none focus:border-brand-400 dark:border-slate-700 dark:bg-slate-900"
      />

      <div className="mt-3 flex flex-wrap gap-2">
        {QUICK.map((k) => (
          <button
            key={k}
            onClick={() => setQ(k)}
            className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-500 hover:border-brand-400 dark:border-slate-700"
          >
            {k}
          </button>
        ))}
      </div>

      {q && (
        <p className="mt-5 text-sm text-slate-400">{results.length} result{results.length === 1 ? '' : 's'}</p>
      )}
      <div className="mt-2 space-y-2">
        {results.map((it, i) => (
          <Link
            key={i}
            to={it.to}
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 hover:border-brand-400 dark:border-slate-800 dark:bg-slate-900"
          >
            <span className="text-xl">{ICON[it.kind]}</span>
            <div className="min-w-0">
              <div className="truncate font-semibold">{it.label}</div>
              <div className="truncate text-xs text-slate-500">{it.sub}</div>
            </div>
            <span className="ml-auto text-[10px] font-bold uppercase text-slate-400">{it.kind}</span>
          </Link>
        ))}
        {q && results.length === 0 && <p className="text-slate-400">No matches. Try a simpler word.</p>}
      </div>
    </div>
  );
}
