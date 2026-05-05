import type { Lineup as LineupType } from '../../types/FootyScore';
import {
  Typography,
  Box,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from '@mui/material';

type Props = {
  lineup: LineupType;
};

const Lineup = ({ lineup }: Props) => {
  const startingXI = lineup.startingXI.sort((a, b) => a.number - b.number);
  const bench = lineup.bench.sort((a, b) => a.number - b.number);

  return (
    <Box>
      <Typography
        sx={{
          fontWeight: 'bold',
        }}
      >
        {lineup.team}
      </Typography>
      <Typography>Coach: {lineup.coach}</Typography>
      <Typography>Formation: {lineup.formation}</Typography>
      <Table size='small'>
        <TableHead>
          <TableRow>
            <TableCell>Number</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Position</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {startingXI.map((player) => (
            <TableRow key={`xi-${player.number}`}>
              <TableCell>{player.number}</TableCell>
              <TableCell>{player.name}</TableCell>
              <TableCell>{player.position}</TableCell>
            </TableRow>
          ))}

          <TableRow
            sx={{
              background: 'lightgrey',
            }}
          >
            <TableCell colSpan={3}>
              <Typography>Bench</Typography>
            </TableCell>
          </TableRow>
          {bench.map((player) => (
            <TableRow key={`bench-${player.number}`}>
              <TableCell>{player.number}</TableCell>
              <TableCell>{player.name}</TableCell>
              <TableCell>{player.position}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
};

export default Lineup;
