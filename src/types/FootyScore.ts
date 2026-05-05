export interface MatchMetadata {
  code: string;
  endpointURL: string;
  data: MatchData;
}

export interface MatchData {
  venue: Venue;
  kickoff: string;
  status: string;
  teams: Teams;
}

export interface MatchDetails extends MatchData {
  competition: Competition;
  score: Score;
  scorers: Array<Scorer>;
  lineups: {
    home: Lineup;
    away: Lineup;
  };
}

export interface MatchResponse {
  code: string;
  endpointURL: string;
  data: MatchDetails;
}

interface Competition {
  name: string;
  season: string;
  round: string;
}

interface Venue {
  name: string;
  city: string;
}

export interface Teams {
  home: string;
  away: string;
}

interface Score {
  home: number;
  away: number;
  halftime: {
    home: number;
    away: number;
  };
}

export interface Scorer {
  team: string;
  player: string;
  minute: number;
  assist?: string;
  type: 'open_play' | 'header' | 'penalty';
}

export interface Lineup {
  team: string;
  formation: string;
  coach: string;
  startingXI: Array<Player>;
  bench: Array<Player>;
}

interface Player {
  name: string;
  number: number;
  position: Position;
}

export type Position =
  | 'GK'
  | 'RB'
  | 'CB'
  | 'LB'
  | 'CM'
  | 'LW'
  | 'ST'
  | 'RW'
  | 'DM'
  | 'AM';
