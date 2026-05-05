import { Box, Divider, Stack, Typography } from '@mui/material';
import type { MatchDetails } from '../../types/FootyScore';
import Lineup from './Lineup';
import Scorers from './Scorers';

type Props = {
  match: MatchDetails;
};

const Details = ({ match }: Props) => {
  return (
    <Box>
      <Typography
        variant='h5'
        sx={{
          marginBottom: 2,
        }}
      >
        Match details
      </Typography>
      <Typography>Competition: {match.competition.name}</Typography>
      <Typography>
        Competitors: {match.teams.home}, {match.teams.away}
      </Typography>
      <Typography>Round: {match.competition.round}</Typography>
      <Typography>Kickoff: {match.kickoff}</Typography>
      <Typography>
        Location: {match.venue.name}, {match.venue.city}
      </Typography>
      <Typography>
        Score: {match.score.home} : {match.score.away} (
        {match.score.halftime.home} : {match.score.halftime.away} HT)
      </Typography>
      <Divider
        sx={{
          marginY: 2,
        }}
      />
      <Stack direction='column'>
        <Lineup lineup={match.lineups.home} />
        <Lineup lineup={match.lineups.away} />
        {match.scorers.length > 0 && <Scorers scorers={match.scorers} />}
      </Stack>
    </Box>
  );
};

export default Details;
