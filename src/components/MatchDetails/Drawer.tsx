import { Box, Drawer, IconButton, Stack, Typography } from '@mui/material';
import type { MatchDetails } from '../../types/FootyScore';
import JsonView from '@uiw/react-json-view';
import Details from './Details';
import CloseIcon from '@mui/icons-material/Close';

type Props = {
  open: boolean;
  onClose: () => void;
  selectedMatch: MatchDetails | null;
};

const MatchDetailsDrawer = ({ onClose, open, selectedMatch }: Props) => {
  if (!selectedMatch) return null;

  return (
    <Drawer open={open} onClose={onClose}>
      <IconButton
        onClick={onClose}
        sx={{
          position: 'absolute',
          top: 12,
          right: 12,
          zIndex: 1,
        }}
      >
        <CloseIcon />
      </IconButton>
      <Stack
        direction='row'
        spacing={4}
        sx={{
          padding: 4,
        }}
      >
        <Details match={selectedMatch} />
        <Box>
          <Typography
            variant='h5'
            sx={{
              marginBottom: 2,
            }}
          >
            Expected API response
          </Typography>
          {
            <JsonView
              value={selectedMatch}
              style={{
                padding: '4px',
                minWidth: 500,
              }}
            />
          }
        </Box>
      </Stack>
    </Drawer>
  );
};

export default MatchDetailsDrawer;
