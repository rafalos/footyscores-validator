import { getMatchDetails } from '../api/match';
import { fetchSchedule } from '../api/schedule';
import { matchToFootyScoreResponse } from '../mappers/match.mapper';
import { schedulesToMatchMetadata } from '../mappers/schedule.mapper';

export const generateData = async () => {
  const matchSchedules = await fetchSchedule();

  const parsedMatchesMetadata = schedulesToMatchMetadata(matchSchedules);

  const promises = parsedMatchesMetadata.map(async (metadata) => {
    const matchDetails = await getMatchDetails(metadata.code);

    const result = matchToFootyScoreResponse(metadata, matchDetails.results);

    return result;
  });

  const results = await Promise.all(promises);

  return results.sort((a, b) => new Date(a.data.kickoff).getTime() - new Date(b.data.kickoff).getTime());
};
