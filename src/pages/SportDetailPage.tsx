import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SportType, SportInfo, ITournament, IFixture, IStanding, ITeam, IPlayer, INewsArticle } from '../types/sports';
import { sportsService } from '../services/sportsService';
import { SportHero } from '../components/sport/SportHero';
import { TournamentsView } from '../components/sport/TournamentsView';
import { ScheduleView } from '../components/sport/ScheduleView';
import { StandingsView } from '../components/sport/StandingsView';
import { TeamsPlayersView } from '../components/sport/TeamsPlayersView';
import { NewsView } from '../components/sport/NewsView';
import { Activity } from 'lucide-react';

export const SportDetailPage: React.FC = () => {
  const { sportId } = useParams<{ sportId: string }>();
  const navigate = useNavigate();

  const validSports: SportType[] = ['football', 'basketball', 'formula1', 'cricket', 'combat'];
  const sport = validSports.includes(sportId as SportType) ? (sportId as SportType) : 'football';

  const [activeTab, setActiveTab] = useState<'tournaments' | 'schedule' | 'standings' | 'teams' | 'news'>('schedule');
  const [sportInfo, setSportInfo] = useState<SportInfo>(sportsService.getSportInfo(sport));
  const [tournaments, setTournaments] = useState<ITournament[]>([]);
  const [fixtures, setFixtures] = useState<IFixture[]>([]);
  const [standings, setStandings] = useState<IStanding[]>([]);
  const [teams, setTeams] = useState<ITeam[]>([]);
  const [players, setPlayers] = useState<IPlayer[]>([]);
  const [news, setNews] = useState<INewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const info = sportsService.getSportInfo(sport);
      setSportInfo(info);

      const [tList, fList, sList, tmList, pList, nList] = await Promise.all([
        sportsService.getTournaments(sport),
        sportsService.getFixtures(sport),
        sportsService.getStandings(sport),
        sportsService.getTeams(sport),
        sportsService.getPlayers(sport),
        sportsService.getNews(sport)
      ]);

      setTournaments(tList);
      setFixtures(fList);
      setStandings(sList);
      setTeams(tmList);
      setPlayers(pList);
      setNews(nList);
      setLoading(false);
    };

    fetchData();
  }, [sport]);

  const liveMatches = fixtures.filter((f) => f.status === 'LIVE').length;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Sport Banner & Metric Hero */}
      <SportHero
        sportInfo={sportInfo}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        liveMatchCount={liveMatches}
      />

      {/* Dynamic Tab View */}
      {loading ? (
        <div className="py-24 flex flex-col items-center justify-center space-y-4 bg-arena-900/40 rounded-3xl border border-white/[0.05]">
          <div className="relative flex items-center justify-center">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center animate-pulse">
              <Activity className="w-6 h-6 text-rose-500 animate-spin" />
            </div>
          </div>
          <div className="text-center space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-white font-mono">
              Synchronizing Live Telemetry
            </p>
            <p className="text-[11px] text-slate-500">
              Connecting to high-frequency sport satellites &amp; official feeds...
            </p>
          </div>
        </div>
      ) : (
        <div>
          {activeTab === 'tournaments' && (
            <TournamentsView
              tournaments={tournaments}
              sport={sport}
              accentColor={sportInfo.accentColor}
            />
          )}

          {activeTab === 'schedule' && (
            <ScheduleView
              fixtures={fixtures}
              sport={sport}
              accentColor={sportInfo.accentColor}
            />
          )}

          {activeTab === 'standings' && (
            <StandingsView
              standings={standings}
              sport={sport}
              accentColor={sportInfo.accentColor}
            />
          )}

          {activeTab === 'teams' && (
            <TeamsPlayersView
              teams={teams}
              players={players}
              sport={sport}
              accentColor={sportInfo.accentColor}
            />
          )}

          {activeTab === 'news' && (
            <NewsView
              news={news}
              sport={sport}
              accentColor={sportInfo.accentColor}
            />
          )}
        </div>
      )}
    </div>
  );
};
