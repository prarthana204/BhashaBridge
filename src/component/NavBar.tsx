import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../store/theme';
import { useStore, levelFromXp } from '../store/progress';

export function NavBar() {
  const { theme, toggle } = useTheme();
  const { state } = useStore();
  const { level } = levelFromXp(state.xp);
  const loc = useLocation();

  const link = (to: string, label: string, icon: string) => {
    const active = loc.pathname === to || (to !== '/' && loc.pathname.startsWith(to));
    return (
      <Link
        to={to}
        className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition ${
          active
            ? 'bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-300'
            : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
        }`}
      >
        <span aria-hidden>{icon}</span>
        <span className="hidden sm:inline">{label}</span>
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3">
        <Link to="/" className="mr-2 flex items-center gap-2 font-extrabold text-lg">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-500 text-white">भ</span>
          <span className="hidden sm:inline">Bhasha<span className="text-brand-500">Bridge</span></span>
        </Link>

        <nav className="flex items-center gap-1">
          {link('/explore', 'Explore', '🗺️')}
          {link('/search', 'Search', '🔎')}
          {link('/emergency', 'Emergency', '🆘')}
          {link('/dashboard', 'Dashboard', '📊')}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold dark:bg-slate-800 sm:flex">
            <span className="text-brand-500">Lv {level}</span>
            <span className="text-slate-400">•</span>
            <span>{state.xp} XP</span>
            <span className="text-slate-400">•</span>
            <span title="Daily streak">🔥 {state.streak}</span>
          </div>
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-lg hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </header>
  );
}
