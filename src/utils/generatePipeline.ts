import type { MatchResponse } from '../types/FootyScore';
import type { Pipeline } from '../types/pipeline';

export const generatePipeline = (matches: MatchResponse[]): Pipeline =>
  Object.fromEntries(
    matches.map((match) => [
      match.code,
      {
        status: 'idle',
        endpointURL: match.endpointURL,
      },
    ]),
  );
