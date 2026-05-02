'use client';

import React from 'react';
import { Box, Typography, Stack, Button } from '@mui/material';

const ACTIVITIES = [
  {
    user: 'David Chen',
    action: 'published',
    target: 'v2.4.0 Release Notes',
    time: '14 minutes ago',
    color: '#004ac6',
  },
  {
    user: 'Sarah Miller',
    action: 'commented on',
    target: 'Auth Flow Diagram',
    time: '1 hour ago',
    color: '#545f73',
    comment: '"Should we consider the OAuth2 refresh token edge case here?"',
  },
  {
    user: 'System',
    action: 'triggered',
    target: 'Weekly Backup',
    time: '3 hours ago',
    color: '#943700',
    tag: 'Success',
  },
  {
    user: 'Alex Rivera',
    action: 'added 4 new images to',
    target: 'Asset Library',
    time: '5 hours ago',
    color: '#737686',
  },
];

export default function RecentActivity({ sx }: { sx?: any }) {
  return (
    <Box
      sx={{
        bgcolor: 'white',
        border: '1px solid #c3c6d7',
        borderRadius: 2,
        p: 2,
        display: 'flex',
        flexDirection: 'column',
        ...sx,
      }}
    >
      <Typography variant="h2" sx={{ fontSize: '14px', fontWeight: 700, mb: 2, color: '#191b23' }}>
        Recent Activity
      </Typography>

      <Stack
        spacing={2.5}
        sx={{
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            left: '7px',
            top: '8px',
            bottom: '8px',
            width: '1px',
            bgcolor: '#c3c6d7',
          },
        }}
      >
        {ACTIVITIES.map((activity, index) => (
          <Box key={index} sx={{ position: 'relative', pl: 3 }}>
            <Box
              sx={{
                position: 'absolute',
                left: 0,
                top: 4,
                width: 14,
                height: 14,
                bgcolor: 'white',
                border: '2px solid',
                borderColor: activity.color,
                borderRadius: '50%',
                zIndex: 1,
              }}
            />
            <Box sx={{ mb: 0.2 }}>
              <Typography component="span" sx={{ fontSize: '12px', fontWeight: 700, color: '#191b23' }}>
                {activity.user}{' '}
              </Typography>
              <Typography component="span" sx={{ fontSize: '12px', color: '#737686' }}>
                {activity.action}{' '}
              </Typography>
              <Typography
                component="span"
                sx={{
                  fontSize: '12px',
                  fontWeight: 700,
                  color: activity.user === 'System' ? '#943700' : '#004ac6',
                }}
              >
                {activity.target}
              </Typography>
            </Box>
            <Typography sx={{ fontSize: '11px', color: '#94a3b8' }}>{activity.time}</Typography>

            {activity.comment && (
              <Box
                sx={{
                  mt: 1,
                  p: 1,
                  bgcolor: '#f8fafc',
                  borderRadius: 1,
                  borderLeft: '2px solid #cbd5e1',
                  fontSize: '11px',
                  fontStyle: 'italic',
                  color: '#475569',
                }}
              >
                {activity.comment}
              </Box>
            )}
          </Box>
        ))}
      </Stack>

      <Button
        fullWidth
        size="small"
        sx={{
          mt: 2,
          py: 0.5,
          border: '1px solid #e2e8f0',
          borderRadius: 1.5,
          color: '#64748b',
          fontSize: '11px',
          fontWeight: 600,
          textTransform: 'none',
          '&:hover': { bgcolor: '#f8fafc' },
        }}
      >
        Load More
      </Button>
    </Box>
  );
}
