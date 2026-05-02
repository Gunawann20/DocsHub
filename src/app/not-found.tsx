'use client';

import { Box, Typography, Button, Container } from '@mui/material';
import Link from 'next/link';

export default function NotFound() {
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
          sx={{ fontSize: 80, color: '#004ac6' }}
        >
          search_off
        </Box>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, color: '#1e293b' }}>
            Halaman Tidak Ditemukan
          </Typography>
          <Typography variant="body1" sx={{ color: '#64748b' }}>
            Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.
          </Typography>
        </Box>
        <Button
          component={Link}
          href="/"
          variant="contained"
          sx={{
            bgcolor: '#004ac6',
            borderRadius: 2,
            textTransform: 'none',
            px: 4,
            '&:hover': { bgcolor: '#003ea8' },
          }}
        >
          Kembali ke Beranda
        </Button>
      </Box>
    </Container>
  );
}
