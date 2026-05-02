'use client';

import React from 'react';
import { Box, Grid, Typography, Stack } from '@mui/material';

interface StatItemProps {
  label: string;
  value: string;
  trend: string;
  trendType: 'up' | 'down';
  icon: string;
  iconBg: string;
  iconColor: string;
}

function StatCard({ label, value, trend, trendType, icon, iconBg, iconColor }: StatItemProps) {
  return (
    <Box
      sx={{
        bgcolor: 'white',
        border: '1px solid #c3c6d7',
        p: 2,
        borderRadius: 2,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
        <Box
          sx={{
            bgcolor: iconBg,
            p: 0.8,
            borderRadius: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Box
            component="span"
            className="material-symbols-outlined"
            sx={{ color: iconColor, fontSize: 18 }}
          >
            {icon}
          </Box>
        </Box>
        <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
          <Box
            component="span"
            className="material-symbols-outlined"
            sx={{ fontSize: 12, color: trendType === 'up' ? '#166534' : '#ba1a1a' }}
          >
            {trendType === 'up' ? 'trending_up' : 'trending_down'}
          </Box>
          <Typography
            sx={{
              fontSize: '11px',
              fontWeight: 700,
              color: trendType === 'up' ? '#166534' : '#ba1a1a',
            }}
          >
            {trend}
          </Typography>
        </Stack>
      </Stack>
      <Box>
        <Typography
          sx={{
            fontSize: '10px',
            fontWeight: 700,
            color: '#737686',
            letterSpacing: '0.05em',
            mb: 0.2,
          }}
        >
          {label}
        </Typography>
        <Typography sx={{ fontSize: '22px', fontWeight: 800, color: '#191b23' }}>
          {value}
        </Typography>
      </Box>
    </Box>
  );
}

export default function DashboardStats() {
  return (
    <Grid container spacing={2.5} sx={{ mb: 2.5 }}>
      <Grid size={{ xs: 12, md: 4 }}>
        <StatCard
          label="TOTAL PROJECTS"
          value="1,284"
          trend="+12%"
          trendType="up"
          icon="folder_copy"
          iconBg="#d5e0f8"
          iconColor="#586377"
        />
      </Grid>
      <Grid size={{ xs: 12, md: 4 }}>
        <StatCard
          label="TOTAL VIEWS"
          value="42.5k"
          trend="+8.4%"
          trendType="up"
          icon="visibility"
          iconBg="rgba(37, 99, 235, 0.1)"
          iconColor="#2563eb"
        />
      </Grid>
      <Grid size={{ xs: 12, md: 4 }}>
        <StatCard
          label="ACTIVE CONTRIBUTORS"
          value="89"
          trend="-2%"
          trendType="down"
          icon="groups"
          iconBg="rgba(148, 55, 0, 0.1)"
          iconColor="#943700"
        />
      </Grid>
    </Grid>
  );
}
