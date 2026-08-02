import { Link } from 'react-router-dom';
import { useStore, levelFromXp } from '../store/progress';
import { NATIVE_LANGUAGES } from '../data/languages';
import { findDestination } from '../data/destinations';

export function Dashboard() {
  const { state } = useStore();
  const { level, into, span } = levelFromXp(state.xp);
  const accuracy = state.answered ? Math.round((state.correct / state.answered) * 100) : 0;
  const nativeName = NATIVE_LANGUAGES.find((l) => l.code === state.nativeLang)?.name ?? 'not set';
  const recent = state.recentDestinations.map(findDestination).filter(Boolean).slice(0, 4);

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl font-bold">📊 Your dashboard</h1>
      <p className="mt-1 text-slate-500">Native language: <span className="font-semibold text-brand-500">{nativeName}</span></p>

      {/* Stat tiles */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat icon="⭐" label="XP" value={state.xp} />
        <Stat icon="🏅" label="Level" value={level} />
        <Stat icon="🔥" label="Day streak" value={state.streak} />
        <Stat icon="🎯" label="Accuracy" value={`${accuracy}%`} />
      </div>

      {/* Level progress */}
      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold">Level {level}</span>
          <span className="text-slate-400">{into} / {span} XP to level {level + 1}</span>
        </div>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-600 transition-all" style={{ width: `${Math.min(100, (into / span) * 100)}%` }} />
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Continue / recent */}
        <section>
          <h2 className="mb-3 font-bold">🧭 Continue learning</h2>
          {recent.length === 0 ? (
            <EmptyCard>
              You haven't visited a destination yet.{' '}
              <Link to="/explore" className="text-brand-500 underline">Explore now →</Link>
            </EmptyCard>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {recent.map((d) => d && (
                <Link key={d.id} to={`/d/${d.id}`} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 hover:border-brand-400 dark:border-slate-800 dark:bg-slate-900">
                  <span className="text-2xl">{d.emoji}</span>
                  <div>
                    <div className="font-semibold">{d.name}</div>
                    <div className="text-xs text-slate-500">{d.primaryLanguages.join(', ')}</div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <h2 className="mb-3 mt-6 font-bold">⭐ Bookmarks</h2>
          {state.bookmarks.length === 0 ? (
            <EmptyCard>No saved conversations yet — tap ☆ Save on any conversation.</EmptyCard>
          ) : (
            <EmptyCard>You have {state.bookmarks.length} saved conversation{state.bookmarks.length === 1 ? '' : 's'}.</EmptyCard>
          )}

          <h2 className="mb-3 mt-6 font-bold">⬇️ Offline packs</h2>
          {state.downloads.length === 0 ? (
            <EmptyCard>No packs downloaded. Open a destination and download its Survival Pack.</EmptyCard>
          ) : (
            <div className="flex flex-wrap gap-2">
              {state.downloads.map((id) => {
                const d = findDestination(id);
                return d ? (
                  <Link key={id} to={`/d/${id}`} className="rounded-full bg-green-100 px-3 py-1.5 text-sm font-semibold text-green-700 dark:bg-green-500/15 dark:text-green-300">
                    {d.emoji} {d.name} Pack
                  </Link>
                ) : null;
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function Stat({ icon, label, value }: { icon: string; label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="text-2xl">{icon}</div>
      <div className="mt-1 text-2xl font-extrabold">{value}</div>
      <div className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</div>
    </div>
  );
}

function EmptyCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-slate-200 p-4 text-sm text-slate-500 dark:border-slate-700">
      {children}
    </div>
  );
}
