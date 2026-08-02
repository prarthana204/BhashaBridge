import { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { resolve } from '../data/resolve';
import { NATIVE_LANGUAGES } from '../data/languages';
import { useStore } from '../store/progress';
import { AudioButtons } from '../component/AudioButtons';
import { Practice } from '../component/Practice';
import { speak } from '../lib/speech';
import type { LanguageCode } from '../data/types';

export function ConversationPage() {
  const { destId, langCode, moduleId, convId } = useParams();
  const r = resolve(destId, langCode, moduleId, convId);
  const { state, toggleBookmark, completeConversation } = useStore();
  const [showPractice, setShowPractice] = useState(false);

  if (!r || !r.module || !r.conversation) return <Navigate to="/explore" replace />;
  const { dest, lang, module, conversation } = r;

  const native = state.nativeLang ?? 'en';
  const nativeName = NATIVE_LANGUAGES.find((l) => l.code === native)?.name ?? 'English';
  const bookmarked = state.bookmarks.includes(conversation.id);

  const translationFor = (line: (typeof conversation.lines)[number]): string =>
    line.translations[native as LanguageCode] ?? line.english;

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between">
        <Link to={`/d/${dest.id}/${lang.code}/${module.id}`} className="text-sm text-brand-500">← {module.name}</Link>
        <button
          onClick={() => toggleBookmark(conversation.id)}
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm dark:border-slate-700"
        >
          {bookmarked ? '⭐ Saved' : '☆ Save'}
        </button>
      </div>

      <h1 className="mt-3 text-2xl font-bold">{conversation.title}</h1>
      <p className="text-slate-500">{conversation.scenario}</p>

      {/* Conversation lines */}
      <div className="mt-6 space-y-4">
        {conversation.lines.map((line, i) => {
          const you = line.speaker.toLowerCase() === 'you';
          return (
            <div key={i} className={`flex ${you ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xl rounded-2xl border p-4 ${
                you
                  ? 'border-brand-200 bg-brand-50 dark:border-brand-500/30 dark:bg-brand-500/10'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
              }`}>
                <div className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-400">{line.speaker}</div>
                <p className={`${lang.scriptClass} text-xl font-semibold leading-relaxed`}>{line.native}</p>
                <p className="mt-1 text-sm italic text-brand-600 dark:text-brand-300">{line.roman}</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">🇬🇧 {line.english}</p>
                {native !== 'en' && (
                  <p className="text-sm text-slate-600 dark:text-slate-300">🔁 {nativeName}: {translationFor(line)}</p>
                )}
                <div className="mt-2">
                  <AudioButtons text={line.native} lang={lang.speechLang} compact />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Word-by-word */}
      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-bold">🔤 Word by word</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {conversation.words.map((w) => (
            <div key={w.word} className="flex items-center gap-3 rounded-xl bg-slate-50 p-2.5 dark:bg-slate-800/60">
              <button
                onClick={() => speak(w.word, lang.speechLang)}
                className={`${lang.scriptClass} rounded-lg bg-white px-2 py-1 text-lg font-semibold dark:bg-slate-900`}
                aria-label={`Play ${w.roman}`}
              >
                {w.word}
              </button>
              <div className="min-w-0">
                <div className="text-sm font-medium italic text-brand-600 dark:text-brand-300">{w.roman}</div>
                <div className="truncate text-xs text-slate-500">{w.meaning}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Explanation + culture */}
      <section className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-bold">📘 Explanation</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{conversation.explanation}</p>
        </div>
        {conversation.culturalNote && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-500/30 dark:bg-amber-500/10">
            <h2 className="font-bold">🪔 Cultural note</h2>
            <p className="mt-2 text-sm text-amber-800 dark:text-amber-200">{conversation.culturalNote}</p>
          </div>
        )}
      </section>

      {/* Practice */}
      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">🎮 Practice</h2>
          {!showPractice && (
            <button
              onClick={() => setShowPractice(true)}
              className="rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"
            >
              Start practice ({conversation.practice.length})
            </button>
          )}
        </div>
        {showPractice && (
          <div className="mt-4">
            <Practice
              questions={conversation.practice}
              speechLang={lang.speechLang}
              onComplete={() => completeConversation(conversation.id)}
            />
          </div>
        )}
      </section>
    </div>
  );
}
