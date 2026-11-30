import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { SportsProvider } from './context/SportsContext';
import { useSports } from './context/useSports';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import LiveTicker from './components/reactbits/LiveTicker';
import { ScoutModal } from './components/common/ScoutModal';
import { SearchModal } from './components/common/SearchModal';
import { ApiKeyModal } from './components/common/ApiKeyModal';
import { PlayerModal } from './components/sport/PlayerModal';
import { MatchDetailModal } from './components/sport/MatchDetailModal';
import { NewsModal } from './components/sport/NewsModal';
import { HomePage } from './pages/HomePage';
import { SportDetailPage } from './pages/SportDetailPage';
import { SportType } from './types/sports';

const AppContent: React.FC = () => {
  const location = useLocation();
  const { slate } = useSports();

  const isSportWorkspace = location.pathname.startsWith('/sport/');
  const rawSlug = isSportWorkspace ? location.pathname.split('/')[2] : undefined;
  const activeSportSlug: SportType | undefined =
    rawSlug === 'formula1' ? 'racing' : (rawSlug as SportType | undefined);

  const hasLive = slate.live.length > 0;
  const baseTicker = hasLive ? slate.live : slate.all.slice(0, 12);
  // Prioritize matches of the active sport at the front of the internal ticker
  const tickerFixtures = activeSportSlug
    ? [
        ...baseTicker.filter((f) => f.sport === activeSportSlug),
        ...baseTicker.filter((f) => f.sport !== activeSportSlug),
      ]
    : baseTicker;

  return (
    <div className="min-h-screen bg-arena-950 text-zinc-100 flex flex-col selection:bg-white selection:text-zinc-950">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-3.5 py-2 bg-white text-zinc-950 rounded-lg font-semibold text-xs"
      >
        Skip to main content
      </a>

      {/* Minimal Entry Screen on '/' vs Full Internal Sport Workspace on '/sport/*' */}
      {isSportWorkspace ? (
        <>
          <Navbar />
          <LiveTicker fixtures={tickerFixtures} isLiveSet={hasLive} speed={44} />

          <main
            id="main-content"
            className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 focus:outline-none"
          >
            <Routes>
              <Route path="/sport/:sportId" element={<SportDetailPage />} />
            </Routes>
          </main>

          <Footer />
        </>
      ) : (
        <main id="main-content" className="flex-1 flex flex-col focus:outline-none">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
      )}

      {/* Global Modals */}
      <ScoutModal />
      <SearchModal />
      <ApiKeyModal />
      <PlayerModal />
      <MatchDetailModal />
      <NewsModal />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <SportsProvider>
      <Router>
        <AppContent />
      </Router>
    </SportsProvider>
  );
};

export default App;
