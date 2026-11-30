import { IFixture } from '../types/sports';

export const getCompactScoreLabel = (fixture: IFixture): string => {
  if (fixture.status === 'UPCOMING') {
    if (fixture.sport === 'racing') {
      return fixture.liveStatusText || 'Scheduled';
    }
    return 'VS';
  }

  if (fixture.score.home !== undefined && fixture.score.away !== undefined) {
    return `${fixture.score.home} - ${fixture.score.away}`;
  }

  if (fixture.sport === 'cricket' && fixture.score.cricketDetails) {
    const h = fixture.score.cricketDetails.homeScore;
    const a = fixture.score.cricketDetails.awayScore;
    if (h && a && a !== 'Yet to bat') return `${h} | ${a}`;
    if (h && h !== 'Yet to bat') return h;
    if (a && a !== 'Yet to bat') return a;
    return fixture.liveStatusText || 'LIVE';
  }

  if (fixture.sport === 'racing' && fixture.score.f1Details) {
    if (fixture.score.f1Details.lap) {
      return `L${fixture.score.f1Details.lap}/${fixture.score.f1Details.totalLaps || '?'}`;
    }
    if (fixture.score.f1Details.leader) {
      return `P1: ${fixture.score.f1Details.leader.split(' ').pop()}`;
    }
  }

  if (fixture.sport === 'combat' && fixture.score.combatDetails) {
    if (fixture.status === 'LIVE' && fixture.score.combatDetails.round) {
      return `R${fixture.score.combatDetails.round}`;
    }
    if (fixture.status === 'FINISHED' && fixture.score.combatDetails.winner) {
      return 'FINAL';
    }
  }

  return 'VS';
};
