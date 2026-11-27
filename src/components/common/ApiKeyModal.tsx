import React, { useState, useEffect } from 'react';
import { useSports } from '../../context/SportsContext';
import { sportsService } from '../../services/sportsService';
import { Key, ShieldCheck, X, ExternalLink, Activity, Check, AlertCircle, RefreshCw } from 'lucide-react';
import { ApiCredentials } from '../../types/api';

export const ApiKeyModal: React.FC = () => {
  const { isSettingsOpen, setIsSettingsOpen, credentials, updateCredentials, apiStatus } = useSports();
  const [form, setForm] = useState<ApiCredentials>(credentials);
  const [testingSport, setTestingSport] = useState<string | null>(null);
  const [testResult, setTestResult] = useState<{ sport: string; success: boolean; message: string } | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSettingsOpen(false);
    };
    if (isSettingsOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSettingsOpen, setIsSettingsOpen]);

  if (!isSettingsOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCredentials(form);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const handleTestConnection = async (sport: 'football' | 'basketball' | 'formula1') => {
    setTestingSport(sport);
    setTestResult(null);
    const res = await sportsService.testApiConnection(sport);
    setTestResult({ sport, success: res.success, message: res.message });
    setTestingSport(null);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-arena-950/85 backdrop-blur-md animate-fadeIn"
      onClick={() => setIsSettingsOpen(false)}
    >
      <div 
        className="relative w-full max-w-xl bg-arena-900 border border-white/15 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-arena-950/70">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-rose-500/15 text-rose-400 flex items-center justify-center border border-rose-500/30">
              <Key className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-display">
                API-Football &amp; API-Sports Telemetry Keys
              </h3>
              <p className="text-[11px] text-slate-400">
                Connect live API keys or switch to high-fidelity demo feeds
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsSettingsOpen(false)}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-white/10 transition-all active:scale-95"
            aria-label="Close API settings"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Form */}
        <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-5">
          {/* Live vs Demo Mode Toggle */}
          <div className="p-4 rounded-2xl bg-arena-850 border border-white/5 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-white block">
                  Live Telemetry Satellite Feeds
                </span>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  100% Free &amp; Active
                </span>
              </div>
              <span className="text-[11px] text-slate-400 mt-0.5 block">
                KnockoutGrid streams real-time ongoing tournament data across all 5 sports via zero-auth open APIs (ESPN, OpenF1, TheSportsDB) with zero paywall.
              </span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer ml-3 flex-shrink-0">
              <input
                type="checkbox"
                checked={form.useLiveApi}
                onChange={(e) => setForm({ ...form, useLiveApi: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500 shadow-inner"></div>
            </label>
          </div>

          {/* Test Connections */}
          <div className="pt-1">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2.5">
              Live Satellite Feed Diagnostics (All 5 Sports)
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {(['football', 'basketball', 'formula1', 'cricket', 'combat'] as const).map((sport) => (
                <button
                  key={sport}
                  type="button"
                  onClick={() => handleTestConnection(sport as any)}
                  disabled={testingSport === sport}
                  className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-arena-850 hover:bg-arena-800 border border-white/10 text-xs font-semibold text-slate-200 disabled:opacity-50 transition-all active:scale-95"
                >
                  {testingSport === sport ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-rose-400" />
                  ) : (
                    <Activity className="w-3.5 h-3.5 text-emerald-400" />
                  )}
                  <span className="capitalize text-[11px] truncate">Test {sport}</span>
                </button>
              ))}
            </div>

            {testResult && (
              <div className={`mt-3 p-3 rounded-xl border text-xs flex items-start gap-2 ${
                testResult.success 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
              }`}>
                {testResult.success ? (
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                )}
                <span>{testResult.message}</span>
              </div>
            )}
          </div>

          {/* Optional Private API-Sports Unified Key */}
          <div className="space-y-1.5 pt-2 border-t border-white/[0.08]">
            <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
              <span>Optional: Custom API-Sports Key</span>
              <a
                href="https://www.api-football.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-rose-400 hover:underline flex items-center gap-1"
              >
                api-football.com
                <ExternalLink className="w-3 h-3" />
              </a>
            </label>
            <input
              type="password"
              value={form.apiSportsKey}
              onChange={(e) => setForm({ ...form, apiSportsKey: e.target.value })}
              placeholder="Optional: Overwrite with private API-Sports key..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-arena-950/80 border border-white/10 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-rose-500 transition-colors font-mono shadow-inner"
            />
            <p className="text-[10px] text-slate-500">
              Only required if you wish to route specifically through a paid API-Football private plan.
            </p>
          </div>

          {/* Footer Buttons */}
          <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
            <span className="text-[11px] text-slate-400">
              Keys are securely stored in browser localStorage.
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setForm({
                    apiSportsKey: '',
                    rapidApiKey: '',
                    useLiveApi: false
                  });
                }}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
              >
                Reset
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-500 hover:bg-rose-600 text-white shadow-lg shadow-rose-500/20 transition-all active:scale-95 flex items-center gap-1.5"
              >
                {saveSuccess ? <Check className="w-3.5 h-3.5" /> : null}
                <span>{saveSuccess ? 'Saved!' : 'Save Credentials'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
