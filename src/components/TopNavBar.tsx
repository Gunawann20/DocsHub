'use client';

import React from 'react';
import { AppBar, Toolbar, Typography, Button, IconButton, Box, Stack } from '@mui/material';
import NextLink from 'next/link';

export default function TopNavBar() {
  return (
    <AppBar 
      position="fixed" 
      elevation={0}
      sx={{ 
        bgcolor: 'rgba(255, 255, 255, 0.8)', 
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid',
        borderColor: 'grey.200',
        zIndex: (theme) => theme.zIndex.drawer + 1
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', height: 64, px: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <Typography 
            component={NextLink} 
            href="/" 
            variant="h6" 
            sx={{ 
              fontWeight: 800, 
              color: '#0f172a', 
              fontSize: '1.25rem', 
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 1
            }}
          >
            DocsHub
          </Typography>
        </Box>

        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          <Button
            component={NextLink}
            href="/admin"
            size="small"
            sx={{ 
              color: '#475569', 
              fontWeight: 600,
              textTransform: 'none',
              '&:hover': { bgcolor: '#f1f5f9' }
            }}
          >
            Admin Dashboard
          </Button>
          <Button
            component={NextLink}
            href="/login"
            variant="contained"
            disableElevation
            size="small"
            sx={{ 
              bgcolor: '#0f172a', 
              borderRadius: 2,
              px: 2,
              fontWeight: 700,
              textTransform: 'none',
              '&:hover': { bgcolor: '#000' }
            }}
          >
            Login
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
