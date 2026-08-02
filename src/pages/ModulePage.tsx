import { Link, useParams, Navigate } from 'react-router-dom';
import { resolve } from '../data/resolve';
import { useStore } from '../store/progress';

export function ModulePage() {
  const { destId, langCode, moduleId } = useParams();
  const r = resolve(destId, langCode, moduleId);
  const { state } = useStore();

  if (!r || !r.module) return <Navigate to="/explore" replace />;
  const { dest, lang, module } = r;

  return (
    <div className="animate-fade-in">
      <Link to={`/d/${dest.id}`} className="text-sm text-brand-500">← {dest.name}</Link>
      <div className="mt-3 flex items-center gap-3">
        <span className="text-4xl">{module.icon}</span>
        <div>
          <h1 className="text-2xl font-bold">{module.name}</h1>
          <p className="text-slate-500">{module.blurb}</p>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {module.conversations.map((c, i) => {
          const done = state.completedConversations.includes(c.id);
          return (
            <Link
              key={c.id}
              to={`/d/${dest.id}/${lang.code}/${module.id}/${c.id}`}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-brand-400 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold ${
                done ? 'bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-300' : 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300'
              }`}>
                {done ? '✓' : i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold">{c.title}</h3>
                <p className="truncate text-sm text-slate-500">{c.scenario}</p>
              </div>
              <span className="text-xs text-slate-400">{c.lines.length} lines · {c.practice.length} Q</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
