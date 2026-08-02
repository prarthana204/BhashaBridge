import { Routes, Route, Navigate } from 'react-router-dom';
import { NavBar } from './component/NavBar';
import { Home } from './pages/Home';
import { Explore } from './pages/Explore';
import { DestinationPage } from './pages/DestinationPage';
import { ModulePage } from './pages/ModulePage';
import { ConversationPage } from './pages/ConversationPage';
import { Emergency } from './pages/Emergency';
import { Dashboard } from './pages/Dashboard';
import { SearchPage } from './pages/SearchPage';

export default function App() {
  return (
    <div className="min-h-full">
      <NavBar />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/d/:destId" element={<DestinationPage />} />
          <Route path="/d/:destId/:langCode/:moduleId" element={<ModulePage />} />
          <Route path="/d/:destId/:langCode/:moduleId/:convId" element={<ConversationPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="mx-auto max-w-6xl px-4 py-8 text-center text-xs text-slate-400">
        BhashaBridge — survive & communicate confidently anywhere in India.
      </footer>
    </div>
  );
}
