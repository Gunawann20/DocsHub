'use client';

import { Box, Typography, Stack } from '@mui/material';

export default function BrandingPanel() {
  return (
    <Box
      sx={{
        width: { xs: '0%', md: '50%' },
        display: { xs: 'none', md: 'flex' },
        position: 'relative',
        bgcolor: '#1E293B',
        p: 4,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Stack spacing={4} sx={{ position: 'relative', zIndex: 10, color: 'white', maxWidth: 400 }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 900,
              fontSize: '28px',
              letterSpacing: '-0.02em',
            }}
          >
            DocsHub
          </Typography>
        </Stack>

        <Box>
          <Typography
            variant="h2"
            sx={{
              fontSize: '24px',
              fontWeight: 600,
              mb: 2,
              lineHeight: 1.2,
            }}
          >
            The ultimate source of truth for your technical architecture.
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: '#94a3b8', // slate-400
              fontSize: '14px',
            }}
          >
            Streamline documentation, manage API references, and keep your engineering teams aligned with a single, high-density knowledge platform.
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
}
