'use client';

import React from 'react';
import { AppBar, Toolbar, Typography, Button, IconButton, Box, Stack, Link as MuiLink } from '@mui/material';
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
              fontWeight: 900, 
              color: 'primary.main', 
              fontSize: '1.4rem', 
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 1.2,
              letterSpacing: '-0.02em',
              background: 'linear-gradient(45deg, #1e40af 30%, #3b82f6 90%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            DOCS HUB
          </Typography>
        </Box>

        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <MuiLink 
            component={NextLink} 
            href="/documentations" 
            sx={{ 
              fontSize: '14px', 
              fontWeight: 600, 
              color: '#475569', 
              textDecoration: 'none',
              '&:hover': { color: 'primary.main' }
            }}
          >
            Explore
          </MuiLink>
          <Button
            component={NextLink}
            href="/login"
            variant="contained"
            disableElevation
            size="medium"
            sx={{ 
              bgcolor: 'primary.main', 
              borderRadius: '10px',
              px: 2.5,
              fontWeight: 700,
              fontSize: '14px',
              textTransform: 'none',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              '&:hover': { bgcolor: '#000', transform: 'translateY(-1px)' },
              transition: 'all 0.2s'
            }}
          >
            Sign In
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
