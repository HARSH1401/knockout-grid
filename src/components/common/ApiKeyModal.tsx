import React, { useState, useEffect } from 'react';
import { useSports } from '../../context/useSports';
import { sportsService } from '../../services/sportsService';
import { SportType } from '../../types/sports';
import { SlidersHorizontal, X, ExternalLink, Activity, Check, AlertCircle, RefreshCw } from 'lucide-react';
import { ApiCredentials } from '../../types/api';

const SPORTS_LIST: SportType[] = ['football', 'basketball', 'racing', 'cricket', 'combat'];

const ApiKeyModalContent: React.FC = () => {
  const { setIsSettingsOpen, credentials, updateCredentials, apiStatus, refreshNow } = useSports();
  const [form, setForm] = useState<ApiCredentials>(credentials);
  const [testingSport, setTestingSport] = useState<SportType | null>(null);
  const [testResult, setTestResult] = useState<{ sport: SportType; success: boolean; message: string } | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSettingsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsSettingsOpen]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCredentials(form);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 1800);
  };

  const handleTestConnection = async (sport: SportType) => {
    setTestingSport(sport);
    setTestResult(null);
    const res = await sportsService.testApiConnection(sport);
    setTestResult({ sport, success: res.success, message: res.message });
    setTestingSport(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
      onClick={() => setIsSettingsOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Data feed settings"
    >
      <div
        className="relative w-full max-w-xl bg-arena-900 border border-white/[0.12] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08] bg-arena-950">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/[0.05] text-white flex items-center justify-center border border-white/[0.08]">
              <SlidersHorizontal className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">Live Data &amp; Feed Controls</h3>
              <p className="text-[11px] text-arena-400 font-mono">
                Source: {apiStatus.dataSource}
                {apiStatus.lastSyncedAt ? ` · Synced ${apiStatus.lastSyncedAt}` : ''}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsSettingsOpen(false)}
            className="p-2 text-arena-400 hover:text-white rounded-lg hover:bg-white/[0.06] transition-colors"
            aria-label="Close feed settings"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-5 overflow-y-auto space-y-5">
          <div className="p-4 rounded-xl bg-arena-950 border border-white/[0.07] flex items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-white">Live Public Sports Feeds</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                  Zero-Auth
                </span>
              </div>
              <p className="text-[11px] text-arena-400 mt-1">
                Streams live scores, standings, rankings, and news directly from ESPN &amp; OpenF1. Turn off to inspect offline demo fixtures.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
              <input
                type="checkbox"
                checked={form.useLiveApi}
                onChange={(e) => setForm({ ...form, useLiveApi: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-arena-800 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500 border border-white/[0.1]" />
            </label>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h4 className="text-xs font-semibold text-arena-300">Endpoint Diagnostics</h4>
              <button
                type="button"
                onClick={() => refreshNow()}
                className="text-[11px] font-mono text-white hover:underline flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Clear Cache &amp; Sync</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {SPORTS_LIST.map((sport) => (
                <button
                  key={sport}
                  type="button"
                  onClick={() => handleTestConnection(sport)}
                  disabled={testingSport === sport}
                  className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-arena-950 hover:bg-white/[0.04] border border-white/[0.07] text-xs font-medium text-arena-200 disabled:opacity-50 transition-colors"
                >
                  {testingSport === sport ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-white" />
                  ) : (
                    <Activity className="w-3.5 h-3.5 text-emerald-400" />
                  )}
                  <span className="capitalize text-[11px]">Test {sport}</span>
                </button>
              ))}
            </div>

            {testResult && (
              <div
                className={`mt-3 p-3 rounded-lg border text-xs flex items-start gap-2 ${
                  testResult.success
                    ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
                    : 'bg-amber-500/10 border-amber-500/25 text-amber-300'
                }`}
              >
                {testResult.success ? (
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                )}
                <span>{testResult.message}</span>
              </div>
            )}
          </div>

          <div className="space-y-3 pt-3 border-t border-white/[0.07]">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-arena-300 flex items-center justify-between">
                <span>Optional: OpenF1 Bearer Token (Live Broadcast S1/S2/S3 &amp; GPS)</span>
                <a
                  href="https://openf1.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-arena-400 hover:text-white flex items-center gap-1"
                >
                  openf1.org
                  <ExternalLink className="w-3 h-3" />
                </a>
              </label>
              <input
                type="password"
                value={form.openf1Token || ''}
                onChange={(e) => setForm({ ...form, openf1Token: e.target.value })}
                placeholder="Required only during active F1 race broadcasts; free once session ends"
                className="w-full px-3.5 py-2 rounded-lg bg-arena-950 border border-white/[0.08] text-xs text-white placeholder-arena-500 focus:outline-none focus:border-white/25 font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-arena-300 flex items-center justify-between">
                <span>Optional: Custom API-Sports Key</span>
                <a
                  href="https://www.api-football.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-arena-400 hover:text-white flex items-center gap-1"
                >
                  api-football.com
                  <ExternalLink className="w-3 h-3" />
                </a>
              </label>
              <input
                type="password"
                value={form.apiSportsKey}
                onChange={(e) => setForm({ ...form, apiSportsKey: e.target.value })}
                placeholder="Stored locally in browser (not required for public feeds)"
                className="w-full px-3.5 py-2 rounded-lg bg-arena-950 border border-white/[0.08] text-xs text-white placeholder-arena-500 focus:outline-none focus:border-white/25 font-mono"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between">
            <span className="text-[11px] text-arena-500">Saved locally in browser storage.</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setForm({
                    apiSportsKey: '',
                    rapidApiKey: '',
                    openf1Token: '',
                    useLiveApi: true,
                  })
                }
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-arena-400 hover:text-white transition-colors"
              >
                Reset
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-white hover:bg-zinc-200 text-zinc-950 transition-colors flex items-center gap-1.5"
              >
                {saveSuccess && <Check className="w-3.5 h-3.5" />}
                <span>{saveSuccess ? 'Saved' : 'Save Settings'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export const ApiKeyModal: React.FC = () => {
  const { isSettingsOpen, credentials } = useSports();
  if (!isSettingsOpen) return null;
  return <ApiKeyModalContent key={`${credentials.useLiveApi}-${credentials.apiSportsKey}`} />;
};
