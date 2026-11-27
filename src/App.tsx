import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SportsProvider } from './context/SportsContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import LiveTicker from './components/reactbits/LiveTicker';
import Squares from './components/reactbits/Squares';
import { SearchModal } from './components/common/SearchModal';
import { ApiKeyModal } from './components/common/ApiKeyModal';
import { PlayerModal } from './components/sport/PlayerModal';
import { MatchDetailModal } from './components/sport/MatchDetailModal';
import { HomePage } from './pages/HomePage';
import { SportDetailPage } from './pages/SportDetailPage';
import { sportsService } from './services/sportsService';
import { IFixture } from './types/sports';

const AppContent: React.FC = () => {
  const [liveFixtures, setLiveFixtures] = useState<IFixture[]>([]);

  useEffect(() => {
    const fetchLive = async () => {
      const list = await sportsService.getAllLiveFixtures();
      setLiveFixtures(list);
    };
    fetchLive();
  }, []);

  return (
    <div className="relative min-h-screen bg-arena-950 text-slate-100 flex flex-col selection:bg-rose-500 selection:text-white">
      {/* Skip to Content for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-rose-600 text-white rounded-xl shadow-2xl font-bold text-xs border border-rose-400 focus:outline-none"
      >
        Skip to main content
      </a>

      {/* Atmospheric Ambient Lighting Gradients */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[720px] h-[380px] bg-gradient-to-b from-rose-500/10 via-amber-500/5 to-transparent blur-3xl opacity-60 pointer-events-none rounded-full" />
        <div className="absolute top-1/3 -right-40 w-[420px] h-[420px] bg-blue-500/5 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute bottom-20 -left-40 w-[420px] h-[420px] bg-emerald-500/5 blur-3xl rounded-full pointer-events-none" />
      </div>

      {/* Ambient Interactive Cyber Stadium Grid Canvas */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-30">
        <Squares
          direction="diagonal"
          speed={0.3}
          squareSize={56}
          borderColor="rgba(255, 255, 255, 0.03)"
          hoverFillColor="rgba(225, 29, 72, 0.06)"
        />
      </div>

      {/* Main App Layout */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <LiveTicker fixtures={liveFixtures} speed={40} />

        <main id="main-content" className="flex-1 max-w-[1760px] 2xl:max-w-[1920px] w-full mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 pt-6 focus:outline-none">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/sport/:sportId" element={<SportDetailPage />} />
          </Routes>
        </main>

        <Footer />
      </div>

      {/* Global Interactive Modals */}
      <SearchModal />
      <ApiKeyModal />
      <PlayerModal />
      <MatchDetailModal />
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
