import { Toolbar } from '@mui/x-data-grid';
import { Button } from '@mui/material';

type Props = {
  onExportJson: () => void;
};

const CustomToolbar = ({ onExportJson }: Props) => {
  return (
    <Toolbar>
      <Button onClick={onExportJson} variant='outlined'>
        Export JSON report
      </Button>
    </Toolbar>
  );
};

export default CustomToolbar;
