import { useState } from 'react';
import { DESTINATIONS } from '../data/destinations';
import { speak, isSpeechSupported } from '../lib/speech';
import type { DestinationLanguage } from '../data/types';
import emergencyBg from '../assets/emergency-bg.webp';

interface Row {
  destName: string;
  langCode: string;
  scriptClass: string;
  speechLang: string;
  phrases: DestinationLanguage['emergency'];
}

const ROWS: Row[] = DESTINATIONS.flatMap((d) =>
  d.content.map((c) => ({
    destName: d.name,
    langCode: c.code,
    scriptClass: c.scriptClass,
    speechLang: c.speechLang,
    phrases: c.emergency,
  })),
);

export function Emergency() {
  const [active, setActive] = useState(0);
  const row = ROWS[active];

  return (
    <div className="animate-fade-in">
      <div
        className="relative overflow-hidden rounded-3xl bg-cover bg-center p-6 text-white sm:p-8"
        style={{ backgroundImage: `url(${emergencyBg})` }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10">
          <h1 className="text-3xl font-extrabold">🆘 Emergency phrases</h1>
          <p className="mt-1 text-white/90">Big buttons, instant audio. Tap any phrase to hear it out loud.</p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {ROWS.map((r, i) => (
          <button
            key={r.destName + r.langCode}
            onClick={() => setActive(i)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${
              i === active ? 'bg-red-600 text-white' : 'border border-slate-300 dark:border-slate-700'
            }`}
          >
            {r.destName} · {r.langCode.toUpperCase()}
          </button>
        ))}
      </div>

      {!isSpeechSupported() && (
        <p className="mt-4 text-sm text-amber-600">Your browser doesn't support speech playback, but you can still read the phrases.</p>
      )}

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {row.phrases.map((p) => (
          <button
            key={p.english}
            onClick={() => speak(p.native, row.speechLang)}
            className="flex items-center gap-4 rounded-2xl border-2 border-red-200 bg-white p-5 text-left transition hover:border-red-500 hover:shadow-md active:scale-[0.99] dark:border-red-500/30 dark:bg-slate-900"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-red-100 text-2xl dark:bg-red-500/15">🔊</span>
            <span>
              <span className="block font-bold text-red-700 dark:text-red-300">{p.english}</span>
              <span className={`${row.scriptClass} block text-lg font-semibold`}>{p.native}</span>
              <span className="block text-sm italic text-slate-500">{p.roman}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
