import React from 'react';
import { Box, Skeleton, Stack, Grid, Paper } from '@mui/material';

export default function AdminLoading() {
  return (
    <Box sx={{ maxWidth: '1152px', mx: 'auto' }}>
      {/* Header Skeleton */}
      <Box sx={{ mb: 4 }}>
        <Skeleton variant="text" width={150} height={20} sx={{ mb: 1 }} />
        <Skeleton variant="rectangular" width={300} height={40} sx={{ borderRadius: 2 }} />
      </Box>

      <Grid container spacing={4}>
        {/* Main Content Skeletons */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Stack spacing={4}>
            <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid #e2e8f0' }}>
              <Skeleton variant="text" width="40%" height={30} sx={{ mb: 2 }} />
              <Skeleton variant="rectangular" width="100%" height={200} sx={{ borderRadius: 2 }} />
            </Paper>
            <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid #e2e8f0' }}>
              <Skeleton variant="text" width="30%" height={30} sx={{ mb: 2 }} />
              <Skeleton variant="rectangular" width="100%" height={300} sx={{ borderRadius: 2 }} />
            </Paper>
          </Stack>
        </Grid>

        {/* Sidebar Skeletons */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid #e2e8f0' }}>
            <Skeleton variant="text" width="60%" height={30} sx={{ mb: 2 }} />
            <Stack spacing={2}>
              {[1, 2, 3, 4, 5].map((i) => (
                <Stack key={i} direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                  <Skeleton variant="circular" width={40} height={40} />
                  <Box sx={{ flexGrow: 1 }}>
                    <Skeleton variant="text" width="80%" />
                    <Skeleton variant="text" width="40%" />
                  </Box>
                </Stack>
              ))}
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
