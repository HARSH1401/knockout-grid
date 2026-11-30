import React, { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  SportType,
  SportInfo,
  ITournament,
  IFixture,
  IStanding,
  ITeam,
  IPlayer,
  INewsArticle,
} from '../types/sports';
import { sportsService } from '../services/sportsService';
import { useSports } from '../context/useSports';
import { SportHero } from '../components/sport/SportHero';
import { TournamentsView } from '../components/sport/TournamentsView';
import { ScheduleView } from '../components/sport/ScheduleView';
import { StandingsView } from '../components/sport/StandingsView';
import { TeamsPlayersView } from '../components/sport/TeamsPlayersView';
import { NewsView } from '../components/sport/NewsView';
import { RACING_STANDINGS_SERIES } from '../services/apiConfig';
import { Loader2, AlertCircle } from 'lucide-react';

const VALID_SPORTS: SportType[] = ['football', 'basketball', 'racing', 'cricket', 'combat'];

const SportDetailContent: React.FC<{ sport: SportType }> = ({ sport }) => {
  const { refreshVersion, markArenaVisited } = useSports();

  useEffect(() => {
    markArenaVisited(sport);
  }, [sport, markArenaVisited]);

  const [activeTab, setActiveTab] = useState<'tournaments' | 'schedule' | 'standings' | 'teams' | 'news'>('schedule');
  const [selectedLeague, setSelectedLeague] = useState<string>(
    sport === 'football' || sport === 'racing' ? 'all' : 'default'
  );
  const [standingsLeague, setStandingsLeague] = useState<string>(
    sport === 'football'
      ? 'eng.1'
      : sport === 'racing'
      ? 'f1'
      : sport === 'cricket'
      ? '19430'
      : 'default'
  );
  const [tournamentFilter, setTournamentFilter] = useState<{ id: string; name: string } | null>(null);

  const [sportInfo] = useState<SportInfo>(() => sportsService.getSportInfo(sport));
  const [tournaments, setTournaments] = useState<ITournament[]>([]);
  const [fixtures, setFixtures] = useState<IFixture[]>([]);
  const [standings, setStandings] = useState<IStanding[]>([]);
  const [teams, setTeams] = useState<ITeam[]>([]);
  const [players, setPlayers] = useState<IPlayer[]>([]);
  const [news, setNews] = useState<INewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const effectiveLeague =
      sport === 'football'
        ? selectedLeague === 'all'
          ? 'eng.1'
          : selectedLeague
        : sport === 'racing'
        ? selectedLeague
        : undefined;

    const effectiveStandingsLeague =
      sport === 'football' || sport === 'cricket' || sport === 'racing' ? standingsLeague : undefined;

    Promise.all([
      sportsService.getTournaments(sport),
      sportsService.getFixtures(
        sport,
        'all',
        sport === 'football' || sport === 'racing' ? selectedLeague : undefined
      ),
      sportsService.getStandings(sport, effectiveStandingsLeague),
      sportsService.getTeams(sport, effectiveLeague),
      sportsService.getPlayers(sport, effectiveLeague),
      sportsService.getNews(sport, effectiveLeague),
    ]).then(([tList, fList, sList, tmList, pList, nList]) => {
      if (cancelled) return;
      setTournaments(tList);
      setFixtures(fList);
      setStandings(sList);
      setTeams(tmList);
      setPlayers(pList);
      setNews(nList);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [sport, selectedLeague, standingsLeague, refreshVersion]);

  const liveMatches = fixtures.filter((f) => f.status === 'LIVE').length;

  const handleSelectTournament = (t: ITournament) => {
    if (sport === 'football' && t.leagueSlug) {
      setSelectedLeague(t.leagueSlug);
      setStandingsLeague(t.leagueSlug);
      setTournamentFilter(null);
    } else if (sport === 'racing' && t.leagueSlug) {
      setSelectedLeague(t.leagueSlug);
      const mappedStandings = t.leagueSlug === 'nascar' ? 'nascar-premier' : t.leagueSlug;
      if (RACING_STANDINGS_SERIES.some((r) => r.slug === mappedStandings)) {
        setStandingsLeague(mappedStandings);
      }
      setTournamentFilter(null);
    } else {
      setTournamentFilter({ id: t.id, name: t.name });
    }
    setActiveTab('schedule');
  };

  const handleLeagueChange = (slug: string) => {
    setLoading(true);
    setTournamentFilter(null);
    setSelectedLeague(slug);
  };

  const handleStandingsLeagueChange = (slug: string) => {
    setLoading(true);
    setStandingsLeague(slug);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <SportHero
        sportInfo={sportInfo}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        liveMatchCount={liveMatches}
        totalFixturesCount={fixtures.length}
      />

      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center space-y-3 bg-arena-900 rounded-xl border border-white/[0.08]">
          <Loader2 className="w-6 h-6 text-white animate-spin" />
          <p className="text-xs font-mono text-arena-400">
            Loading {sportInfo.name} feeds...
          </p>
        </div>
      ) : (
        <div>
          {activeTab === 'tournaments' && (
            <TournamentsView
              tournaments={tournaments}
              sport={sport}
              accentColor={sportInfo.accentColor}
              onSelectTournament={handleSelectTournament}
            />
          )}

          {activeTab === 'schedule' && (
            <ScheduleView
              fixtures={fixtures}
              sport={sport}
              accentColor={sportInfo.accentColor}
              selectedLeague={selectedLeague}
              onLeagueChange={handleLeagueChange}
              tournamentFilter={tournamentFilter}
              onClearTournamentFilter={() => setTournamentFilter(null)}
            />
          )}

          {activeTab === 'standings' && (
            <StandingsView
              standings={standings}
              sport={sport}
              accentColor={sportInfo.accentColor}
              selectedLeague={standingsLeague}
              onLeagueChange={handleStandingsLeagueChange}
            />
          )}

          {activeTab === 'teams' && (
            <TeamsPlayersView
              teams={teams}
              players={players}
              sport={sport}
              accentColor={sportInfo.accentColor}
              selectedLeague={selectedLeague}
              onLeagueChange={handleLeagueChange}
            />
          )}

          {activeTab === 'news' && (
            <NewsView
              news={news}
              sport={sport}
              accentColor={sportInfo.accentColor}
              selectedLeague={selectedLeague}
              onLeagueChange={handleLeagueChange}
            />
          )}
        </div>
      )}
    </div>
  );
};

export const SportDetailPage: React.FC = () => {
  const { sportId } = useParams<{ sportId: string }>();

  if (sportId === 'formula1') {
    return <Navigate to="/sport/racing" replace />;
  }

  const isValidSport = !!sportId && VALID_SPORTS.includes(sportId as SportType);

  if (!isValidSport) {
    return (
      <div className="py-16 text-center bg-arena-900 rounded-xl border border-white/[0.08] p-8 space-y-4">
        <AlertCircle className="w-7 h-7 text-rose-400 mx-auto" />
        <h1 className="text-xl font-bold text-white font-display">
          Arena Not Found
        </h1>
        <p className="text-xs text-arena-400 max-w-md mx-auto">
          The sport channel &ldquo;{sportId}&rdquo; does not exist. Select one of the available arenas below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {VALID_SPORTS.map((s) => (
            <Link
              key={s}
              to={`/sport/${s}`}
              className="px-4 py-2 rounded-lg bg-arena-950 hover:bg-white/[0.05] border border-white/[0.08] text-xs font-medium text-white capitalize"
            >
              {s === 'racing' ? 'Racing' : s}
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return <SportDetailContent key={sportId} sport={sportId as SportType} />;
};
