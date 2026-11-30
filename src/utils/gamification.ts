import { IFixture, SportType } from '../types/sports';

export interface ScoutTier {
  level: number;
  title: string;
  minXp: number;
  nextXp: number | null;
}

export interface ScoutProfile {
  xp: number;
  tier: ScoutTier;
  progressPct: number;
  xpToNext: number;
  arenasVisited: SportType[];
  picksCount: number;
  resolvedPicks: number;
  correctPicks: number;
  accuracyPct: number | null;
  pinsCount: number;
}

export const ALL_ARENAS: SportType[] = ['football', 'racing', 'basketball', 'cricket', 'combat'];

export const SCOUT_TIERS: ScoutTier[] = [
  { level: 1, title: 'Rookie', minXp: 0, nextXp: 60 },
  { level: 2, title: 'Spotter', minXp: 60, nextXp: 140 },
  { level: 3, title: 'Tactician', minXp: 140, nextXp: 250 },
  { level: 4, title: 'Strategist', minXp: 250, nextXp: 400 },
  { level: 5, title: 'Director', minXp: 400, nextXp: null },
];

export const evaluatePickOutcome = (
  fixture: IFixture,
  pick?: 'home' | 'away'
): 'won' | 'lost' | 'pending' | null => {
  if (!pick) return null;
  if (fixture.status !== 'FINISHED') return 'pending';
  const homeWon = Boolean(fixture.homeTeam.winner);
  const awayWon = Boolean(fixture.awayTeam.winner);
  if (!homeWon && !awayWon) return 'pending';
  if ((pick === 'home' && homeWon) || (pick === 'away' && awayWon)) return 'won';
  return 'lost';
};

export const computeScoutProfile = (
  visitedArenas: SportType[],
  favorites: string[],
  picks: Record<string, 'home' | 'away'>,
  allFixtures: IFixture[]
): ScoutProfile => {
  const uniqueArenas = ALL_ARENAS.filter((a) => visitedArenas.includes(a));
  const pickIds = Object.keys(picks);

  let resolvedPicks = 0;
  let correctPicks = 0;

  for (const id of pickIds) {
    const match = allFixtures.find((f) => f.id === id);
    if (!match) continue;
    const outcome = evaluatePickOutcome(match, picks[id]);
    if (outcome === 'won') {
      resolvedPicks += 1;
      correctPicks += 1;
    } else if (outcome === 'lost') {
      resolvedPicks += 1;
    }
  }

  const xp =
    uniqueArenas.length * 25 +
    favorites.length * 10 +
    pickIds.length * 15 +
    correctPicks * 35;

  let tier = SCOUT_TIERS[0];
  for (const candidate of SCOUT_TIERS) {
    if (xp >= candidate.minXp) tier = candidate;
  }

  const progressPct =
    tier.nextXp === null
      ? 100
      : Math.min(100, Math.round(((xp - tier.minXp) / (tier.nextXp - tier.minXp)) * 100));

  const xpToNext = tier.nextXp === null ? 0 : Math.max(0, tier.nextXp - xp);

  return {
    xp,
    tier,
    progressPct,
    xpToNext,
    arenasVisited: uniqueArenas,
    picksCount: pickIds.length,
    resolvedPicks,
    correctPicks,
    accuracyPct: resolvedPicks > 0 ? Math.round((correctPicks / resolvedPicks) * 100) : null,
    pinsCount: favorites.length,
  };
};
