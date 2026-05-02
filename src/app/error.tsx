'use client';

import { useEffect } from 'react';
import { Box, Typography, Button, Container, Stack } from '@mui/material';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          gap: 3,
        }}
      >
        <Box
          component="span"
          className="material-symbols-outlined"
          sx={{ fontSize: 80, color: '#ba1a1a' }}
        >
          error
        </Box>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, color: '#191b23' }}>
            Terjadi Kesalahan Sistem
          </Typography>
          <Typography variant="body1" sx={{ color: '#434655' }}>
            Maaf, sistem sedang mengalami kendala teknis. Silakan coba segarkan halaman.
          </Typography>
        </Box>
        <Stack direction="row" spacing={2}>
          <Button
            variant="contained"
            onClick={() => reset()}
            sx={{
              bgcolor: '#004ac6',
              borderRadius: 2,
              textTransform: 'none',
              px: 4,
              '&:hover': { bgcolor: '#003ea8' },
            }}
          >
            Coba Lagi
          </Button>
          <Button
            variant="outlined"
            onClick={() => window.location.href = '/'}
            sx={{
              borderRadius: 2,
              textTransform: 'none',
              px: 4,
              borderColor: '#c3c6d7',
              color: '#434655',
            }}
          >
            Kembali ke Beranda
          </Button>
        </Stack>
      </Box>
    </Container>
  );
}
