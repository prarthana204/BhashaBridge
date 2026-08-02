// Core domain types for BhashaBridge

export type LanguageCode =
  | 'en' | 'hi' | 'bn' | 'ta' | 'te' | 'ml' | 'mr' | 'or'
  | 'as' | 'kn' | 'pa' | 'gu' | 'ur';

export interface NativeLanguage {
  code: LanguageCode;
  name: string;        // English name
  nativeName: string;  // endonym
  flag: string;        // emoji stand-in
}

export type PracticeType =
  | 'mcq' | 'fill-blank' | 'arrange' | 'listening' | 'typing';

export interface WordGloss {
  word: string;          // native script token
  roman: string;         // transliteration
  meaning: string;       // english meaning
}

export interface Line {
  speaker: string;                       // e.g. "You", "Auto Driver"
  native: string;                        // target-language native script
  roman: string;                         // transliteration
  english: string;                       // english translation
  translations: Partial<Record<LanguageCode, string>>; // native-language translations
}

export interface Conversation {
  id: string;
  title: string;
  scenario: string;                      // short setup
  lines: Line[];
  words: WordGloss[];
  explanation: string;
  culturalNote?: string;
  practice: PracticeQuestion[];
}

export interface PracticeQuestion {
  id: string;
  type: PracticeType;
  prompt: string;
  options?: string[];
  answer: string;                        // canonical correct answer
  audioText?: string;                    // native text to speak (listening/typing)
}

export interface Module {
  id: string;
  name: string;
  icon: string;                          // emoji
  blurb: string;
  conversations: Conversation[];
}

export interface EmergencyPhrase {
  english: string;
  native: string;
  roman: string;
}

export interface DestinationLanguage {
  code: LanguageCode;             // the language taught here
  scriptClass: string;            // CSS class selecting the right Noto font
  speechLang: string;             // BCP-47 tag for SpeechSynthesis
  modules: Module[];
  emergency: EmergencyPhrase[];
}

export interface Destination {
  id: string;
  name: string;
  kind: 'State' | 'Union Territory' | 'City';
  region: string;                 // parent state for cities
  emoji: string;
  primaryLanguages: string[];     // human-readable
  widelySpoken: string[];
  englishLevel: 'Low' | 'Moderate' | 'High' | 'Very High';
  tips: string[];
  // languages with real content; others are "coming soon"
  content: DestinationLanguage[];
}
