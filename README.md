# BhashaBridge

BhashaBridge is a situation-first language companion for people travelling, studying, working, or living in India. It helps learners communicate in local languages through practical conversations for everyday situations such as transport, markets, hospitals, and emergencies.

The app presents native-script phrases, transliterations, translations in the learner's selected language, browser-based audio playback, and short practice activities.

## Features

- Select a native language for phrase translations.
- Browse Indian states, union territories, and cities.
- Learn through destination-specific survival modules and conversations.
- Read phrases in local script, transliteration, English, and the selected native language.
- Play normal-speed or slow audio with the browser Web Speech API.
- Practise with multiple activity types, including listening and typing.
- Open an always-available emergency phrase screen with large tap-to-speak controls.
- Track XP, levels, streaks, accuracy, completed conversations, bookmarks, visited destinations, and saved packs.
- Toggle light and dark themes.

## Tech stack

- React 18
- TypeScript
- Vite 5
- React Router
- Tailwind CSS
- Web Speech API for text-to-speech
- `localStorage` for on-device progress persistence

## Getting started

### Prerequisites

- Node.js 18 or newer
- npm

### Install and run

```bash
npm install
npm run dev
```

Vite will print the local development URL, typically `http://localhost:5173`.

### Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Type-check the project and create a production build. |
| `npm run preview` | Serve the generated production build locally. |

## App routes

| Route | Purpose |
| --- | --- |
| `/` | Landing page and native-language selection. |
| `/explore` | Search and filter destinations. |
| `/search` | Search indexed learning content. |
| `/emergency` | Tap-to-speak emergency phrases by destination/language. |
| `/dashboard` | View locally stored progress and saved content. |
| `/d/:destId` | Destination details and available languages/modules. |
| `/d/:destId/:langCode/:moduleId` | Module conversation list. |
| `/d/:destId/:langCode/:moduleId/:convId` | Conversation lesson and practice. |

## Project structure

```text
src/
├── assets/             Background images used by the home and emergency pages
├── component/          Reusable UI components (navigation, audio controls, practice)
├── data/               Destination catalogue, language list, search index, and types
│   └── content/        Destination-specific lesson and emergency-phrase content
├── lib/                Browser integrations, including text-to-speech
├── pages/              Route-level page components
├── store/              Theme and learning-progress React context providers
├── App.tsx             Application routes and shared layout
├── index.css           Global styles and font/script classes
└── main.tsx            React application entry point
```

## Content model

Learning data is defined in TypeScript under `src/data/`. A destination may provide one or more target languages, each containing:

- situation modules;
- guided conversations;
- phrase lines with native script, transliteration, English, and optional native-language translations;
- word glossaries and cultural notes;
- practice questions; and
- emergency phrases.

Destinations without full modules are still displayed as coming soon, and may expose emergency content when available.

## Audio and local data

Audio uses the browser's built-in Web Speech API; no external API key or audio service is required. Voice availability and quality depend on the operating system and browser voices installed by the user. The interface remains usable when speech synthesis is unavailable.

Progress is stored only in the browser under the `bhashabridge.progress.v1` local-storage key. The current “download pack” control records a pack as saved in local progress; it does not create a separate downloadable file or cache content for offline use.

## Customising content

To add or update learning material:

1. Add or edit a destination content file in `src/data/content/`.
2. Register its data in `src/data/destinations.ts`.
3. Use the types in `src/data/types.ts` to keep conversations, modules, practice questions, and emergency phrases consistent.
4. Update `src/data/searchIndex.ts` if the new content should be included in search.

## License

No license file is currently included in this repository. Add one before distributing or accepting external contributions.
