import { Link, useNavigate } from 'react-router-dom';
import { NATIVE_LANGUAGES } from '../data/languages';
import { useStore } from '../store/progress';
import heroBg from '../assets/hero-bg.webp';

export function Home() {
  const { state, setNativeLang } = useStore();
  const navigate = useNavigate();

  const choose = (code: (typeof NATIVE_LANGUAGES)[number]['code']) => {
    setNativeLang(code);
    navigate('/explore');
  };

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section
        className="relative overflow-hidden rounded-3xl bg-cover bg-center px-6 py-14 text-white sm:px-12"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 max-w-2xl">
          <p className="mb-3 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">
            🇮🇳 For tourists, students, professionals & families
          </p>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
            Survive & communicate confidently anywhere in India.
          </h1>
          <p className="mt-4 text-lg text-white/90">
            Not another grammar course. Learn the exact phrases you need for taxis, markets,
            hospitals and daily life — through real situations, with audio.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#pick" className="rounded-xl bg-white px-5 py-3 font-semibold text-brand-600 hover:bg-white/90">
              Get started
            </a>
            <Link to="/emergency" className="rounded-xl bg-black/20 px-5 py-3 font-semibold backdrop-blur hover:bg-black/30">
              🆘 Emergency phrases
            </Link>
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { icon: '🎯', t: 'Situation-first', d: 'Learn by scenario — greetings, transport, hospital — never grammar drills.' },
          { icon: '🔊', t: 'Hear every phrase', d: 'Native script, transliteration and audio (normal + slow) for each line.' },
          { icon: '🆘', t: 'Emergency ready', d: 'One-tap access to the phrases that matter when it counts.' },
        ].map((c) => (
          <div key={c.t} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-2xl">{c.icon}</div>
            <h3 className="mt-2 font-bold">{c.t}</h3>
            <p className="mt-1 text-sm text-slate-500">{c.d}</p>
          </div>
        ))}
      </section>

      {/* Language picker */}
      <section id="pick" className="mt-10">
        <h2 className="text-2xl font-bold">Choose your native language</h2>
        <p className="mt-1 text-slate-500">We'll translate every phrase into a language you already know.</p>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {NATIVE_LANGUAGES.map((l) => (
            <button
              key={l.code}
              onClick={() => choose(l.code)}
              className={`group flex items-center gap-3 rounded-2xl border-2 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-md dark:bg-slate-900 ${
                state.nativeLang === l.code ? 'border-brand-500' : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <span className="text-2xl">{l.flag}</span>
              <span>
                <span className="block font-semibold">{l.name}</span>
                <span className="block text-sm text-slate-400">{l.nativeName}</span>
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
