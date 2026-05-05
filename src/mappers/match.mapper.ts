import { COMPETITION_NAME } from '../constants';
import type {
  Lineup,
  MatchMetadata,
  MatchResponse,
  Position,
  Scorer,
} from '../types/FootyScore';
import type {
  Action,
  Item,
  PlayByPlay,
  Results,
  TeamAthlete,
} from '../types/match';

export const matchToFootyScoreResponse = (
  matchMetadata: MatchMetadata,
  matchResults: Results,
): MatchResponse => {
  const { items, periods, eventUnit, playByPlay } = matchResults;

  const { description } = eventUnit;

  const halfTimePeriod = periods.find((period) => period.p_code === 'H1');
  const fullTimePeriod = periods.find((period) => period.p_code === 'TOT');

  const scorers = parseScorers(playByPlay, items);

  const lineups = parseLineups(matchMetadata.data.teams.home, items);

  const matchResponse: MatchResponse = {
    ...matchMetadata,
    data: {
      ...matchMetadata.data,
      competition: {
        name: COMPETITION_NAME,
        round: description,
        season: '2024',
      },
      score: {
        home: Number(fullTimePeriod?.home?.score ?? '0'),
        away: Number(fullTimePeriod?.away?.score ?? '0'),
        halftime: {
          away: Number(halfTimePeriod?.away?.score ?? '0'),
          home: Number(halfTimePeriod?.home?.score ?? '0'),
        },
      },
      lineups,
      scorers,
    },
  };

  return matchResponse;
};

const parseScorers = (matchSummary: PlayByPlay[], items: Item[]): Scorer[] => {
  const playersMap = createPlayersMap(items);

  const goals = matchSummary
    .flatMap((period) => period.actions)
    .filter((action) => action?.pbpa_Result === 'GOAL');

  return goals.map((goal) => {
    const athletes = goal.competitors?.[0]?.athletes || [];

    const scorer = athletes.find((athlete) => athlete.pbpat_role === 'SCR');

    const assist = athletes.find((athlete) => athlete.pbpat_role === 'ASSIST');

    return {
      team: getTeamName(goal, items),
      player: scorer?.pbpat_code
        ? (playersMap[scorer?.pbpat_code] ?? 'Unknown')
        : 'Unknown',
      minute: goal.pbpa_period === 'PSO' ? 120 : parseMinute(goal.pbpa_When),
      assist: assist ? playersMap[assist.pbpat_code] : undefined,
      type: 'open_play',
    };
  });
};

const parseMinute = (minute: string): number => {
  const matches = minute.match(/\d+/g);

  if (!matches) return 0;

  return matches.reduce((sum, value) => sum + Number(value), 0);
};

const createPlayersMap = (items: Item[]) => {
  return Object.fromEntries(
    items.flatMap((team) =>
      team.teamAthletes.map((player) => [
        player.athlete.code,
        player.athlete.TVName || player.athlete.name,
      ]),
    ),
  );
};

const parseLineups = (
  homeTeam: string,
  items: Item[],
): {
  home: Lineup;
  away: Lineup;
} => {
  const [home, away] =
    homeTeam === items[0].participant.name
      ? [items[0], items[1]]
      : [items[1], items[0]];

  return {
    home: parseTeamData(home),
    away: parseTeamData(away),
  };
};

const parseTeamData = (item: Item): Lineup => {
  const teamName = item.participant.name;

  const headCoach = item.teamCoaches.find(
    (coach) => coach.function.functionCode === 'COACH',
  );
  const formation =
    item.eventUnitEntries.find((entry) => entry.eue_code === 'FORMATION')
      ?.eue_value ?? 'Unknown';

  const coachName = `${headCoach?.coach.givenName} ${headCoach?.coach.familyName}`;

  const startingXI = item.teamAthletes.filter(isStartingXI).map(parsePlayer);
  const bench = item.teamAthletes
    .filter((player) => !isStartingXI(player))
    .map(parsePlayer);

  return {
    bench,
    startingXI,
    team: teamName,
    coach: coachName,
    formation,
  };
};

const parsePlayer = (player: TeamAthlete) => {
  return {
    name: `${player.athlete.givenName ?? ''} ${player.athlete.familyName}`,
    number: +player.bib,
    position: parsePosition(player),
  };
};

const getTeamName = (goal: Action, items: Item[]) => {
  const competitorCode = goal.competitors?.[0]?.pbpc_code;

  const team = items.find((item) =>
    competitorCode?.includes(item.participant.code),
  );

  return team?.participant.name ?? 'Unknown';
};

const isStartingXI = (player: TeamAthlete) =>
  player.eventUnitEntries?.some(
    (entry) => entry.eue_code === 'STARTER' && entry.eue_value === 'Y',
  );

const parsePosition = (player: TeamAthlete): Position => {
  const pos = player.eventUnitEntries?.find(
    (entry) => entry.eue_code === 'POSITION',
  )?.eue_value ?? 'Unknown';

  const positionsMap: Record<string, Position> = {
    GK: 'GK',
    DF: 'CB',
    MF: 'CM',
    FW: 'ST',
    D01: 'RB',
    D02: 'CB',
    D03: 'CB',
    D04: 'LB',
  };

  return positionsMap[pos] ?? (pos as Position);
};
