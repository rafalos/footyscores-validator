import type { Root } from "../types/match";

const getUrl = (matchCode: string) =>
  `https://stacy.olympics.com/OG2024/data/RES_ByRSC_H2H~comp=OG2024~disc=FBL~rscResult=${matchCode}~lang=ENG.json`;

export const getMatchDetails = async (matchCode: string): Promise<Root> => {
  const response = await fetch(getUrl(matchCode));

  const data = await response.json();

  return data
};
