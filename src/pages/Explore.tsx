import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { DESTINATIONS } from '../data/destinations';
import { NATIVE_LANGUAGES } from '../data/languages';
import { useStore } from '../store/progress';

type Filter = 'All' | 'State' | 'Union Territory' | 'City';

export function Explore() {
  const { state } = useStore();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('All');
  const nativeName = NATIVE_LANGUAGES.find((l) => l.code === state.nativeLang)?.name;

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DESTINATIONS.filter((d) => {
      if (filter !== 'All' && d.kind !== filter) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.region.toLowerCase().includes(q) ||
        d.primaryLanguages.join(' ').toLowerCase().includes(q)
      );
    });
  }, [query, filter]);

  const ready = list.filter((d) => d.content.length > 0);
  const soon = list.filter((d) => d.content.length === 0);

  return (
    <div className="animate-fade-in">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Where are you headed?</h1>
          <p className="mt-1 text-slate-500">
            {nativeName ? (
              <>Native language: <span className="font-semibold text-brand-500">{nativeName}</span>. </>
            ) : (
              <>Pick a destination — <Link to="/" className="text-brand-500 underline">set your native language</Link> for translations. </>
            )}
            Choose a state, union territory or city.
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search destinations or languages…"
          className="flex-1 rounded-xl border-2 border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-400 dark:border-slate-700 dark:bg-slate-900"
        />
        <div className="flex gap-1 rounded-xl border-2 border-slate-200 p-1 dark:border-slate-700">
          {(['All', 'State', 'Union Territory', 'City'] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                filter === f ? 'bg-brand-500 text-white' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {f === 'Union Territory' ? 'UT' : f}
            </button>
          ))}
        </div>
      </div>

      {ready.length > 0 && (
        <>
          <h2 className="mt-8 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-slate-400">
            ✅ Ready to learn
          </h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ready.map((d) => (
              <DestCard key={d.id} d={d} ready />
            ))}
          </div>
        </>
      )}

      <h2 className="mt-8 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-slate-400">
        🌍 All destinations
      </h2>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {soon.map((d) => (
          <DestCard key={d.id} d={d} />
        ))}
      </div>
      {list.length === 0 && <p className="mt-6 text-slate-400">No destinations match "{query}".</p>}
    </div>
  );
}

function DestCard({ d, ready }: { d: (typeof DESTINATIONS)[number]; ready?: boolean }) {
  return (
    <Link
      to={`/d/${d.id}`}
      className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex items-start justify-between">
        <span className="text-3xl">{d.emoji}</span>
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-500 dark:bg-slate-800">
          {d.kind}
        </span>
      </div>
      <h3 className="mt-3 font-bold">{d.name}</h3>
      {d.kind === 'City' && <p className="text-xs text-slate-400">{d.region}</p>}
      <p className="mt-1 text-sm text-slate-500">{d.primaryLanguages.join(', ')}</p>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-slate-400">English: {d.englishLevel}</span>
        {ready ? (
          <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-bold text-green-700 dark:bg-green-500/15 dark:text-green-300">
            {d.content.reduce((n, c) => n + c.modules.length, 0)} modules
          </span>
        ) : (
          <span className="text-[10px] font-semibold text-slate-400">soon →</span>
        )}
      </div>
    </Link>
  );
}
