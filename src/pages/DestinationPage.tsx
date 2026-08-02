import { useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { findDestination } from '../data/destinations';
import { NATIVE_LANGUAGES } from '../data/languages';
import { useStore } from '../store/progress';

export function DestinationPage() {
  const { destId } = useParams();
  const dest = destId ? findDestination(destId) : undefined;
  const { state, visitDestination, toggleDownload } = useStore();

  useEffect(() => {
    if (dest) visitDestination(dest.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dest?.id]);

  if (!dest) return <Navigate to="/explore" replace />;

  const downloaded = state.downloads.includes(dest.id);
  const langName = (code: string) => NATIVE_LANGUAGES.find((l) => l.code === code)?.name ?? code;
  const hasModules = dest.content.some((c) => c.modules.length > 0);

  return (
    <div className="animate-fade-in">
      <Link to="/explore" className="text-sm text-brand-500">← All destinations</Link>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-4 rounded-3xl bg-gradient-to-br from-brand-500 to-rose-500 p-6 text-white sm:p-8">
        <div>
          <div className="text-5xl">{dest.emoji}</div>
          <h1 className="mt-2 text-3xl font-extrabold">{dest.name}</h1>
          <p className="text-white/80">
            {dest.kind}{dest.kind === 'City' ? ` · ${dest.region}` : ''}
          </p>
        </div>
        {hasModules && (
          <button
            onClick={() => toggleDownload(dest.id)}
            className="rounded-xl bg-white/20 px-4 py-2 text-sm font-semibold backdrop-blur hover:bg-white/30"
          >
            {downloaded ? '✅ Pack downloaded' : `⬇️ Download ${dest.name} Survival Pack`}
          </button>
        )}
      </div>

      {/* Auto-detected language profile */}
      <section className="mt-6 grid gap-4 md:grid-cols-3">
        <InfoCard title="Primary language(s)" icon="🗣️">
          {dest.primaryLanguages.join(', ')}
        </InfoCard>
        <InfoCard title="Widely spoken" icon="👥">
          {dest.widelySpoken.join(', ')}
        </InfoCard>
        <InfoCard title="English usage" icon="🔤">
          {dest.englishLevel}
        </InfoCard>
      </section>

      <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-bold">💡 Local communication tips</h2>
        <ul className="mt-2 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
          {dest.tips.map((t, i) => (
            <li key={i} className="flex gap-2"><span className="text-brand-500">•</span>{t}</li>
          ))}
        </ul>
      </section>

      {/* Which language to learn */}
      <section className="mt-8">
        <h2 className="text-xl font-bold">Which language do you want to learn here?</h2>
        {!hasModules ? (
          <div className="mt-3 rounded-2xl border-2 border-dashed border-slate-300 p-8 text-center text-slate-500 dark:border-slate-700">
            <div className="text-4xl">🚧</div>
            <p className="mt-2 font-semibold">Full survival modules for {dest.name} are coming soon.</p>
            {dest.content.length > 0 ? (
              <p className="text-sm">
                Emergency phrases in {dest.primaryLanguages.join(', ')} are ready now —{' '}
                <Link to="/emergency" className="text-brand-500 underline">open Emergency phrases</Link>.
              </p>
            ) : (
              <p className="text-sm">
                Try <Link to="/d/delhi" className="text-brand-500 underline">Delhi (Hindi)</Link> or{' '}
                <Link to="/d/kolkata" className="text-brand-500 underline">Kolkata (Bengali)</Link> — fully built out.
              </p>
            )}
          </div>
        ) : (
          <div className="mt-3 space-y-8">
            {dest.content.filter((c) => c.modules.length > 0).map((c) => (
              <div key={c.code}>
                <h3 className="mb-3 flex items-center gap-2 font-bold">
                  <span className={`${c.scriptClass} text-lg`}>
                    {langName(c.code)}
                  </span>
                  <span className="rounded-full bg-brand-100 px-2 py-0.5 text-[10px] font-bold text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                    {c.modules.length} situations
                  </span>
                </h3>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {c.modules.map((m) => (
                    <Link
                      key={m.id}
                      to={`/d/${dest.id}/${c.code}/${m.id}`}
                      className="group rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div className="text-2xl">{m.icon}</div>
                      <h4 className="mt-1.5 font-semibold">{m.name}</h4>
                      <p className="mt-0.5 text-xs text-slate-500">{m.blurb}</p>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function InfoCard({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">{icon} {title}</div>
      <div className="mt-1 font-semibold">{children}</div>
    </div>
  );
}
