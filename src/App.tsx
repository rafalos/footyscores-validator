import { useState } from 'react';

import { Box, Divider, Typography } from '@mui/material';
import Table from './components/Table';
import { type MatchDetails, type MatchResponse } from './types/FootyScore';
import MatchDetailsDrawer from './components/MatchDetails/Drawer';
import { generateData } from './services/data.service';
import { getTimestamp } from './utils/getTimestamp';
import { downloadJson } from './utils/downloadJson';
import type { Pipeline, PipelineStatus } from './types/pipeline';
import { generatePipeline } from './utils/generatePipeline';
import { compareJson } from './utils/compareJson';
import { fakeApiResponse } from './api/footyScore';
import type { Notification } from './types/misc';
import NotificationBox from './components/NotificationBox';

function App() {
  const [matchData, setMatchData] = useState<MatchResponse[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState<MatchDetails | null>(null);
  const [pipelineItems, setPipelineItems] = useState<Pipeline>({});
  const [notification, setNotification] = useState<Notification | null>(null);

  const updatePipelineStatus = (code: string, status: PipelineStatus) => {
    setPipelineItems((prev) => ({
      ...prev,
      [code]: {
        ...prev[code],
        status,
      },
    }));
  };

  const handleLoadSchedule = async () => {
    setIsLoading(true);
    try {
      const data = await generateData();
      const pipeline = generatePipeline(data);
      setMatchData(data);
      setPipelineItems(pipeline);
    } catch (error) {
      setNotification({
        message:
          error instanceof Error
            ? error.message
            : 'Something went wrong during fetching match data',
        severity: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRunComparison = async (code: string) => {
    try {
      updatePipelineStatus(code, 'pending');

      const actualData = matchData.find((match) => match.code === code);

      if (!actualData) {
        setNotification({
          message: 'Match data not found',
          severity: 'error',
        });

        updatePipelineStatus(code, 'failed');
        return;
      }

      const actualJSON = actualData.data;
      const expectedJSON = await fakeApiResponse(actualJSON);

      const result = await compareJson(actualJSON, expectedJSON);

      updatePipelineStatus(code, result ? 'success' : 'failed');

      setNotification({
        message: `Comparison ${result ? 'succeeded' : 'failed'} for ${actualData.data.teams.home} vs ${actualData.data.teams.away}`,
        severity: result ? 'success' : 'error',
      });
    } catch (error) {
      setNotification({
        message:
          error instanceof Error
            ? error.message
            : 'Something went wrong during JSON comparison',
        severity: 'error',
      });
      updatePipelineStatus(code, 'failed');
    }
  };

  const handleExportJson = () => {
    if (matchData.length === 0) return;

    const timestamp = getTimestamp();

    downloadJson(matchData, timestamp);

    setNotification({
      message: 'JSON report exported successfully',
      severity: 'success',
    });
  };

  const handleMatchSelect = (match: MatchDetails) => {
    setSelectedMatch(match);
  };

  const handleDrawerClose = () => {
    setSelectedMatch(null);
  };

  const handleSnackbarClose = () => {
    setNotification(null);
  };

  return (
    <Box
      sx={{
        maxWidth: 1440,
        mx: 'auto',
      }}
    >
      <Box
        sx={{
          marginBottom: '1rem',
        }}
      >
        <Typography>FootyScores API validator (Paris 2024)</Typography>
      </Box>
      <Divider />
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <Table
          onLoadSchedule={handleLoadSchedule}
          onExportJson={handleExportJson}
          onRunComparison={handleRunComparison}
          matchData={matchData}
          onMatchSelect={handleMatchSelect}
          loading={isLoading}
          pipelineItems={pipelineItems}
        />
        <MatchDetailsDrawer
          onClose={handleDrawerClose}
          open={!!selectedMatch}
          selectedMatch={selectedMatch}
        />
      </Box>
      <NotificationBox
        notification={notification}
        onClose={handleSnackbarClose}
      />
    </Box>
  );
}

export default App;
