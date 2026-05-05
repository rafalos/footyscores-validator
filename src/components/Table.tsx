import { DataGrid } from '@mui/x-data-grid';
import type { MatchDetails, MatchResponse } from '../types/FootyScore';
import type { GridColDef } from '@mui/x-data-grid';
import CustomNoRowsOverlay from './CustomNoRowsOverlay';
import CustomToolbar from './CustomToolbar';
import { Box, IconButton, Stack } from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import type { Pipeline, PipelineStatus } from '../types/pipeline';
import SyncIcon from '@mui/icons-material/Sync';
import { rotation } from '../utils/styles';

type Props = {
  onExportJson: () => void;
  onLoadSchedule: () => void;
  matchData: MatchResponse[];
  onMatchSelect: (match: MatchDetails) => void;
  loading: boolean;
  pipelineItems: Pipeline;
  onRunComparison: (code: string) => void;
};

const getStatusColor = (status: PipelineStatus) => {
  switch (status) {
    case 'success':
      return 'success.main';
    case 'pending':
      return 'orange';
    case 'failed':
      return 'error.main';
    default:
      return 'grey.400';
  }
};

const Table = ({
  matchData,
  onMatchSelect,
  loading,
  onLoadSchedule,
  onExportJson,
  pipelineItems,
  onRunComparison,
}: Props) => {
  const handleRunCompare = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    code: string,
  ) => {
    event.stopPropagation();
    onRunComparison(code);
  };

  const columns: GridColDef<MatchResponse>[] = [
    {
      field: 'status',
      headerName: 'Status',
      renderCell: (params) => (
        <Stack
          sx={{
            justifyContent: 'center',
            alignItems: 'center',
            height: '100%',
          }}
        >
          <Box
            title={pipelineItems[params.row.code]?.status}
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              bgcolor: getStatusColor(pipelineItems[params.row.code]?.status),
            }}
          />
        </Stack>
      ),
      width: 70,
    },
    {
      field: 'kickoff',
      headerName: 'Kickoff time',
      valueGetter: (_, row) => new Date(row.data.kickoff).toLocaleString(),
      width: 180,
    },
    {
      field: 'competition',
      headerName: 'Competition',
      valueGetter: (_, row) => row.data.competition.round,
      width: 250,
    },
    {
      field: 'teams',
      headerName: 'Teams',
      valueGetter: (_, row) =>
        `${row.data.teams.home} vs ${row.data.teams.away}`,
      width: 300,
    },
    {
      field: 'url',
      headerName: 'Api URL',
      valueGetter: (_, row) => row.endpointURL,
      flex: 1,
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 100,
      renderCell: (params) => {
        const pipelineStatus = pipelineItems[params.row.code]?.status;

        return (
          <IconButton
            disabled={pipelineStatus === 'pending'}
            title='Run json comparison'
            onClick={(event) => handleRunCompare(event, params.row.code)}
          >
            {pipelineStatus === 'pending' ? (
              <SyncIcon sx={rotation} />
            ) : (
              <PlayArrowIcon />
            )}
          </IconButton>
        );
      },
    },
  ];

  return (
    <div style={{ height: '80vh', width: '100%' }}>
      <DataGrid
        sx={{
          '& .MuiDataGrid-row': {
            cursor: 'pointer',
          },
        }}
        showToolbar={matchData.length > 0}
        disableRowSelectionOnClick
        rows={matchData}
        getRowId={(row) => row.code}
        columns={columns}
        loading={loading}
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: 25,
              page: 0,
            },
          },
        }}
        onRowClick={(params) => {
          onMatchSelect(params.row.data);
        }}
        slots={{
          noRowsOverlay: CustomNoRowsOverlay,
          toolbar: CustomToolbar,
        }}
        slotProps={{
          noRowsOverlay: {
            onLoadSchedule,
          },
          toolbar: {
            onExportJson,
          },
        }}
      />
    </div>
  );
};

export default Table;
