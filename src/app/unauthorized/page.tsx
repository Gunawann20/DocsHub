'use client';

import { Box, Typography, Button, Container } from '@mui/material';
import Link from 'next/link';

export default function UnauthorizedPage() {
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
          sx={{ fontSize: 80, color: '#f43f5e' }}
        >
          block
        </Box>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, color: '#1e293b' }}>
            Akses Ditolak
          </Typography>
          <Typography variant="body1" sx={{ color: '#64748b' }}>
            Maaf, Anda tidak memiliki izin untuk mengakses halaman ini.
          </Typography>
        </Box>
        <Button
          component={Link}
          href="/admin"
          variant="contained"
          sx={{
            bgcolor: '#004ac6',
            borderRadius: 2,
            textTransform: 'none',
            px: 4,
            '&:hover': { bgcolor: '#003ea8' },
          }}
        >
          Kembali ke Dashboard
        </Button>
      </Box>
    </Container>
  );
}
