export interface Schedule {
  code: string;
  order: number;
  nocs: Array<string>;
  startDate: string;
  endDate: string;
  start: [ScheduleStarter, ScheduleStarter];
  venue: {
    description: string;
    longDescription: string;
  };
  location: {
    locationOrder: number;
    description: string;
    longDescription: string;
    shortDescription: string;
  };
  periods: ScheduleStarterPeriod[];
  status: Status;
}

export interface Status {
  code: string;
  description: string;
}

interface ScheduleStarter {
  sortOrder: number;
  startOrder: number;
  teamCode: string;
  participant: {
    code: string;
    name: string;
    shortName: string;
  };
}

interface ScheduleStarterPeriod {
  p_code: 'H1' | 'H2' | 'TOT';
  home: {
    score: string;
  };
  away: {
    score: string;
  };
}

export interface ScheduleApiResponse {
  schedules: Schedule[];
}
