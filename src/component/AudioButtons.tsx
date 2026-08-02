import { speak, speakSlow, isSpeechSupported } from '../lib/speech';

export function AudioButtons({ text, lang, compact }: { text: string; lang: string; compact?: boolean }) {
  if (!isSpeechSupported()) {
    return <span className="text-xs text-slate-400">🔇 audio n/a</span>;
  }
  const size = compact ? 'h-7 w-7 text-xs' : 'h-9 px-3 text-sm gap-1';
  return (
    <div className="flex items-center gap-1.5">
      <button
        onClick={() => speak(text, lang)}
        aria-label="Play audio"
        className={`inline-flex items-center justify-center rounded-lg bg-brand-500 font-medium text-white hover:bg-brand-600 ${size}`}
      >
        🔊{!compact && <span>Play</span>}
      </button>
      <button
        onClick={() => speakSlow(text, lang)}
        aria-label="Play slow audio"
        className={`inline-flex items-center justify-center rounded-lg border border-slate-300 font-medium hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800 ${size}`}
      >
        🐢{!compact && <span>Slow</span>}
      </button>
    </div>
  );
}
