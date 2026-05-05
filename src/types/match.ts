export interface Root {
  results: Results;
}
export interface Results {
  date: string;
  clock: Clock;
  eventUnitCode: string;
  eventUnit: EventUnit;
  extendedInfos: ExtendedInfo[];
  officials: OfficialEntry[];
  periods: Period[];
  schedule: Schedule;
  playByPlay: PlayByPlay[];
  items: Item[];
}

export interface Clock {
  period: string;
  time: string;
  running: boolean;
}

export interface EventUnit {
  description: string;
  shortDescription: string;
  longDescription: string;
  phase: {
    order: string;
  };
}

export interface ExtendedInfo {
  extended_info_code: string;
  ei_code: string;
  ei_type: string;
  ei_value: string;
}

export interface OfficialEntry {
  order: number;
  function: {
    functionCode: string;
    description: string;
  };
  official: Person;
}

export interface Person {
  code: string;
  name: string;
  TVName?: string;
  shortTVName?: string;
  givenName?: string;
  familyName?: string;
}

export interface Period {
  p_code: string;
  home: Score;
  away: Score;
}

export interface Score {
  score: string;
  periodScore?: string;
}

export interface Schedule {
  startDate: string;
  endDate: string;
  status: Status;
  venue: {
    description: string;
    longDescription: string;
  };
  location: {
    description: string;
    longDescription: string;
    shortDescription: string;
  };
}

type Status = {
  code: string;
  description: string;
};

export interface PlayByPlay {
  subcode: string;
  actions: Action[];
}

export interface Action {
  pbpa_period: string;
  pbpa_Action: string;
  pbpa_When: string;
  pbpa_Result?: string;
  competitors?: Competitor[];
}

export interface Competitor {
  pbpc_code: string;
  pbpc_order: number;
  pbpc_type: string;
  athletes?: AthleteRef[];
}

export interface AthleteRef {
  pbpat_code: string;
  pbpat_order: string;
  pbpat_bib: string;
  pbpat_role?: string;
}

export interface Item {
  sortOrder: number;
  startSortOrder: number;
  startOrder: string;
  itemType: string;
  resultWLT: string;
  resultType: string;
  resultData: string;
  resultDataText: string;
  teamCode: string;
  teamCoaches: CoachEntry[];
  eventUnitEntries: EventUnitEntry[];
  participant: Participant;
  teamAthletes: TeamAthlete[];
}

export interface CoachEntry {
  order: number;
  function: {
    functionCode: string;
    description: string;
  };
  coach: Person;
}

export interface EventUnitEntry {
  eue_code: string;
  eue_type: string;
  eue_value: string;
  eue_pos?: string;
}

export interface Participant {
  code: string;
  name: string;
  __typename: string;
  shortName: string;
  teamType: string;
  organisation: {
    type: string;
    code: string;
    description: string;
    longDescription: string;
  };
}

export interface TeamAthlete {
  order: number;
  startSortOrder: number;
  bib: string;
  participantCode: string;
  athlete: Athlete;
  eventUnitEntries: EventUnitEntry[];
}

export interface Athlete extends Person {
  registeredEvents?: {
    code: string;
    eventEntries: {
      ee_value: string;
      ee_code: string;
    }[];
  }[];
  status?: {
    code: string;
    description: string;
  };
}
