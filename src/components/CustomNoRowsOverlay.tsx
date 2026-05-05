import { Stack, Typography, Button } from '@mui/material';

type Props = {
  onLoadSchedule: () => void;
};

const CustomNoRowsOverlay = ({ onLoadSchedule }: Props) => {
  return (
    <Stack
      sx={{
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
      }}
    >
      <Typography variant='body1'>No matches loaded yet</Typography>
      <Button variant='contained' onClick={onLoadSchedule}>
        Fetch match data
      </Button>
    </Stack>
  );
};

export default CustomNoRowsOverlay;
