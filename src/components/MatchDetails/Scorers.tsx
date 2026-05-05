import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import type { Scorer } from '../../types/FootyScore';

type Props = {
  scorers: Scorer[];
};

const Scorers = ({ scorers }: Props) => {
  const sortedScorers = [...scorers].sort((a, b) => a.minute - b.minute);

  return (
    <Box>
      <Typography>Scorers: </Typography>
      <Table size='small'>
        <TableHead>
          <TableRow>
            <TableCell>Player</TableCell>
            <TableCell>Team</TableCell>
            <TableCell>Minute</TableCell>
            <TableCell>Assist</TableCell>
            <TableCell>Type</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {sortedScorers.map(({ minute, player, team, type, assist }) => (
            <TableRow key={`${player}_${team}_${minute}`}>
              <TableCell>{player}</TableCell>
              <TableCell>{team}</TableCell>
              <TableCell>{minute}</TableCell>
              <TableCell>{assist}</TableCell>
              <TableCell>{type}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
};

export default Scorers;
