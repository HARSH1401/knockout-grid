import React, { useEffect } from 'react';
import { useSports } from '../../context/SportsContext';
import { X, Award, Activity, ShieldCheck, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';

export const PlayerModal: React.FC = () => {
  const { selectedPlayer, setSelectedPlayer } = useSports();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPlayer(null);
    };
    if (selectedPlayer) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPlayer, setSelectedPlayer]);

  useEffect(() => {
    if (selectedPlayer && selectedPlayer.careerHighlights && selectedPlayer.careerHighlights.length > 0) {
      confetti({
        particleCount: 25,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#F43F5E', '#F59E0B', '#10B981', '#3B82F6']
      });
    }
  }, [selectedPlayer]);

  if (!selectedPlayer) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-arena-950/85 backdrop-blur-md animate-fadeIn"
      onClick={() => setSelectedPlayer(null)}
    >
      <div 
        className="relative w-full max-w-2xl bg-arena-900 border border-white/15 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Hero Banner */}
        <div className="relative h-48 sm:h-56 bg-arena-950 overflow-hidden flex-shrink-0">
          <img
            src={selectedPlayer.photo}
            alt={selectedPlayer.name}
            className="w-full h-full object-cover opacity-40 filter saturate-150"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-arena-900 via-arena-900/60 to-transparent" />

          {/* Close Button */}
          <button
            onClick={() => setSelectedPlayer(null)}
            className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-arena-950/80 hover:bg-white text-slate-300 hover:text-arena-950 border border-white/10 transition-all shadow-lg active:scale-95"
            aria-label="Close athlete profile"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Profile Badge & Info */}
          <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
            <div className="flex items-end gap-4">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-arena-950 border-2 border-white/20 shadow-2xl flex-shrink-0 ring-1 ring-white/10">
                <img
                  src={selectedPlayer.photo}
                  alt={selectedPlayer.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-rose-500 text-white shadow-md">
                    {selectedPlayer.nickname || 'PRO ATHLETE'}
                  </span>
                  {selectedPlayer.number && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-white/10 text-white tabular-nums">
                      #{selectedPlayer.number}
                    </span>
                  )}
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white font-display tracking-tight flex items-center gap-2">
                  <span>{selectedPlayer.name}</span>
                  <span className="text-base">{selectedPlayer.flag}</span>
                </h2>
                <p className="text-xs text-slate-300 font-semibold">
                  {selectedPlayer.position} {selectedPlayer.teamName ? `• ${selectedPlayer.teamName}` : ''}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Physical Vitals Grid */}
          <div className="grid grid-cols-4 gap-2 bg-arena-950/80 p-3.5 rounded-2xl border border-white/[0.08] text-center shadow-inner">
            <div>
              <span className="text-[10px] text-slate-500 font-bold uppercase block">Nationality</span>
              <span className="text-xs font-bold text-white mt-0.5 block">{selectedPlayer.nationality}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 font-bold uppercase block">Age</span>
              <span className="text-xs font-bold text-white mt-0.5 block tabular-nums">{selectedPlayer.age} yrs</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 font-bold uppercase block">Height</span>
              <span className="text-xs font-bold text-white mt-0.5 block tabular-nums">{selectedPlayer.height}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 font-bold uppercase block">Weight</span>
              <span className="text-xs font-bold text-white mt-0.5 block tabular-nums">{selectedPlayer.weight}</span>
            </div>
          </div>

          {/* Key Stats Matrix */}
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
              <Activity className="w-4 h-4 text-emerald-400" />
              <span>Performance Telemetry &amp; Metrics</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {Object.entries(selectedPlayer.stats).map(([statName, statValue]) => (
                <div
                  key={statName}
                  className="p-3.5 rounded-xl bg-arena-850 border border-white/[0.08] hover:border-white/20 transition-colors shadow-sm"
                >
                  <span className="text-[11px] text-slate-400 block truncate">{statName}</span>
                  <span className="text-base font-black font-mono text-white mt-1 block tabular-nums">
                    {statValue}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Biography */}
          {selectedPlayer.bio && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                Athlete Profile
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed bg-arena-950/50 p-4 rounded-xl border border-white/[0.08]">
                {selectedPlayer.bio}
              </p>
            </div>
          )}

          {/* Career Highlights */}
          {selectedPlayer.careerHighlights && selectedPlayer.careerHighlights.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                <Award className="w-4 h-4" />
                <span>Career Honors &amp; Championships</span>
              </div>
              <ul className="space-y-2">
                {selectedPlayer.careerHighlights.map((hl, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2.5 text-xs text-slate-200 bg-arena-850/70 px-3.5 py-2.5 rounded-xl border border-white/[0.08]"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
