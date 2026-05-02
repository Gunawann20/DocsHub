import { Suspense } from 'react';
import { Box, Container, Paper, CircularProgress } from '@mui/material';
import BrandingPanel from '@/components/login/BrandingPanel';
import LoginForm from '@/components/login/LoginForm';

export default function LoginPage() {
  return (
    <Box
      sx={{
        height: '100vh',
        bgcolor: '#faf8ff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: { xs: 2, md: 4 },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative background elements */}
      <Box
        sx={{
          position: 'fixed',
          top: '-10%',
          right: '-5%',
          width: '40%',
          height: '40%',
          bgcolor: 'rgba(0, 74, 198, 0.05)',
          borderRadius: '50%',
          filter: 'blur(100px)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'fixed',
          bottom: '-10%',
          left: '-5%',
          width: '40%',
          height: '40%',
          bgcolor: 'rgba(84, 95, 115, 0.05)',
          borderRadius: '50%',
          filter: 'blur(100px)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
        <Paper
          elevation={0}
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            minHeight: { xs: 'auto', md: '480px' },
            borderRadius: '12px',
            overflow: 'hidden',
            border: '1px solid #c3c6d7',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
          }}
        >
          {/* Branding Panel (Left) */}
          <BrandingPanel />

          {/* Login Form (Right) — wrapped in Suspense for useSearchParams */}
          <Suspense
            fallback={
              <Box
                sx={{
                  width: { xs: '100%', md: '50%' },
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <CircularProgress size={32} sx={{ color: '#004ac6' }} />
              </Box>
            }
          >
            <LoginForm />
          </Suspense>
        </Paper>
      </Container>
    </Box>
  );
}
