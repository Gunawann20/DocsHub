'use client';

import React from 'react';
import { Box, Typography, Paper, Stack } from '@mui/material';
import { LineChart } from '@mui/x-charts/LineChart';

export default function ProjectPerformance({ sx }: { sx?: any }) {
  const pData = [2400, 1398, 9800, 3908, 4800, 3800, 4300];
  const xLabels = [
    'Mon',
    'Tue',
    'Wed',
    'Thu',
    'Fri',
    'Sat',
    'Sun',
  ];

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        borderRadius: 3,
        border: '1px solid #e2e8f0',
        bgcolor: 'white',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        ...sx,
      }}
    >
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
        <Box>
          <Typography variant="h6" sx={{ fontSize: '14px', fontWeight: 700, color: '#1e293b' }}>
            Documentation Performance
          </Typography>
          <Typography sx={{ fontSize: '11px', color: '#64748b' }}>
            Weekly traffic and page views
          </Typography>
        </Box>
        <Box sx={{ px: 1, py: 0.2, bgcolor: '#f0fdf4', borderRadius: 1.5, border: '1px solid #dcfce7' }}>
          <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#166534' }}>
            +14.2%
          </Typography>
        </Box>
      </Stack>

      <Box sx={{ width: '100%', height: 220 }}>
        <LineChart
          xAxis={[{ 
            data: xLabels, 
            scaleType: 'band',
          }]}
          series={[
            {
              data: pData,
              area: true,
              color: '#004ac6',
            },
          ]}
          height={220}
          margin={{ left: 35, right: 10, top: 10, bottom: 25 }}
        />
      </Box>
    </Paper>
  );
}
