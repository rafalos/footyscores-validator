import { COMPETITION_NAME } from '../constants';
import type { MatchMetadata } from '../types/FootyScore';
import type { Schedule } from '../types/schedule';
import { generateUrl } from '../utils/generateUrl';

export const schedulesToMatchMetadata = (
  schedules: Schedule[],
): MatchMetadata[] => {
  return schedules.filter(isMatch).map((schedule) => {
    const { code, startDate, status, start, location } = schedule;

    const [name, city] = location.description.split(', ');

    const [home, away] = start;

    const endpointURL = generateUrl(startDate, COMPETITION_NAME, home.participant.name, away.participant.name)

    return {
      code,
      endpointURL,
      data: {
        kickoff: startDate,
        status: parseStatus(status.code),
        teams: {
          home: home.participant.name,
          away: away.participant.name,
        },

        venue: {
          city,
          name,
        },
      },
    };
  });
};

const isMatch = (schedule: Schedule) => schedule.start?.length === 2;

const parseStatus = (statusCode: string) =>
  statusCode === 'FINISHED' ? 'FT' : 'unknown';
