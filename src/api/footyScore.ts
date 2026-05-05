import type { MatchData } from '../types/FootyScore';

type BrokenMatchData = MatchData & {
  broken?: string;
};

export const fakeApiResponse = async (
  payload: MatchData,
): Promise<BrokenMatchData> => {
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const shouldFail = Math.random() < 0.2;
  const result: BrokenMatchData = structuredClone(payload);

  if (shouldFail) {
    result.broken = 'TRUE';
  }

  return result;
};
