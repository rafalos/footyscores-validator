export const generateUrl = (
  date: string,
  competition: string,
  homeTeam: string,
  awayTeam: string,
) => {
  const parsedCompetition = normalizeString(competition)
  const parsedDate = date.slice(0, 16).replace('T', '-').replace(':', '');
  const home = normalizeString(homeTeam)
  const away = normalizeString(awayTeam)

  return `/api/matches/${parsedCompetition}/${parsedDate}/${home}-vs-${away}`;
};


const normalizeString = (value: string) => value.split(' ').join('-').toLowerCase()
