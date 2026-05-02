'use client';

import React from 'react';
import { Grid, Stack } from '@mui/material';
import DashboardStats from '@/components/admin/DashboardStats';
import ProjectPerformance from '@/components/admin/ProjectPerformance';
import ActiveProjects from '@/components/admin/ActiveProjects';
import RecentActivity from '@/components/admin/RecentActivity';

export default function AdminDashboard() {
  return (
    <Grid container spacing={2.5} sx={{ alignItems: 'stretch' }}>
      {/* Top Stats (Full Width) */}
      <Grid size={{ xs: 12 }}>
        <DashboardStats />
      </Grid>

      {/* Left Column (Main Charts & Tables) */}
      <Grid size={{ xs: 12, lg: 8 }}>
        <Stack spacing={2.5} sx={{ height: '100%' }}>
          <ProjectPerformance />
          <ActiveProjects sx={{ flexGrow: 1 }} />
        </Stack>
      </Grid>

      {/* Right Column (Updates & Activity) */}
      <Grid size={{ xs: 12, lg: 4 }} sx={{ display: 'flex' }}>
        <RecentActivity sx={{ height: '100%', width: '100%' }} />
      </Grid>
    </Grid>
  );
}
