import React, { useEffect } from 'react';
import { useSports } from '../../context/useSports';
import { SafeImage } from '../common/SafeImage';
import { X, Award, Activity, ShieldCheck } from 'lucide-react';

export const PlayerModal: React.FC = () => {
  const { selectedPlayer, setSelectedPlayer } = useSports();

  useEffect(() => {
    if (!selectedPlayer) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPlayer(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPlayer, setSelectedPlayer]);

  if (!selectedPlayer) return null;

  const vitals = [
    selectedPlayer.nationality && { label: 'Origin', value: selectedPlayer.nationality },
    selectedPlayer.age ? { label: 'Age', value: `${selectedPlayer.age} yrs` } : null,
    selectedPlayer.height ? { label: 'Height', value: selectedPlayer.height } : null,
    selectedPlayer.weight ? { label: 'Weight', value: selectedPlayer.weight } : null,
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
      onClick={() => setSelectedPlayer(null)}
      role="dialog"
      aria-modal="true"
      aria-label={selectedPlayer.name}
    >
      <div
        className="relative w-full max-w-2xl bg-arena-900 border border-white/[0.12] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative px-5 py-4 bg-arena-950 border-b border-white/[0.08] flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <SafeImage
              src={selectedPlayer.photo}
              alt={selectedPlayer.name}
              className="w-16 h-16 sm:w-18 sm:h-18 rounded-xl object-cover bg-arena-900 border border-white/[0.1] flex-shrink-0"
            />
            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                {selectedPlayer.nickname && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-white text-zinc-950">
                    {selectedPlayer.nickname}
                  </span>
                )}
                {selectedPlayer.number !== undefined && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.05] text-arena-200 border border-white/[0.08] tabular-nums">
                    #{selectedPlayer.number}
                  </span>
                )}
              </div>
              <h2 className="text-xl font-bold text-white font-display tracking-tight truncate">
                {selectedPlayer.name} {selectedPlayer.flag}
              </h2>
              <p className="text-xs text-arena-400 truncate">
                {selectedPlayer.position}
                {selectedPlayer.teamName ? ` · ${selectedPlayer.teamName}` : ''}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSelectedPlayer(null)}
            className="p-2 rounded-lg text-arena-400 hover:text-white hover:bg-white/[0.06] transition-colors flex-shrink-0"
            aria-label="Close athlete profile"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {vitals.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-arena-950 p-3.5 rounded-xl border border-white/[0.07] text-center">
              {vitals.map((v) => (
                <div key={v.label}>
                  <span className="text-[10px] text-arena-500 font-mono uppercase block">
                    {v.label}
                  </span>
                  <span className="text-xs font-semibold text-white mt-0.5 block tabular-nums truncate">
                    {v.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-arena-300 mb-3">
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              <span>Season Stats &amp; Profile</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {Object.entries(selectedPlayer.stats).map(([statName, statValue]) => (
                <div
                  key={statName}
                  className="p-3 rounded-lg bg-arena-950 border border-white/[0.07]"
                >
                  <span className="text-[11px] text-arena-400 block truncate">{statName}</span>
                  <span className="text-base font-bold font-mono text-white mt-1 block tabular-nums">
                    {statValue}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {selectedPlayer.bio && (
            <div>
              <h4 className="text-xs font-semibold text-arena-300 mb-2">Overview</h4>
              <p className="text-xs text-arena-300 leading-relaxed bg-arena-950 p-4 rounded-xl border border-white/[0.07]">
                {selectedPlayer.bio}
              </p>
            </div>
          )}

          {selectedPlayer.careerHighlights && selectedPlayer.careerHighlights.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-400 mb-2">
                <Award className="w-3.5 h-3.5" />
                <span>Highlights</span>
              </div>
              <ul className="space-y-2">
                {selectedPlayer.careerHighlights.map((hl, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2.5 text-xs text-arena-200 bg-arena-950 px-3.5 py-2.5 rounded-lg border border-white/[0.07]"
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
