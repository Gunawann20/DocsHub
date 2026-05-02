'use client';

import { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  IconButton,
  Link,
  Divider,
  Stack,
} from '@mui/material';
import SocialButtons from './SocialButtons';

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Box
      sx={{
        width: { xs: '100%', md: '50%' },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        p: { xs: 1, md: 2, lg: 4 },
        bgcolor: 'white',
      }}
    >
      {/* Mobile Logo */}
      <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 1, mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          DocsHub
        </Typography>
      </Box>

      <Box component="header" sx={{ mb: 5 }}>
        <Typography
          variant="h1"
          sx={{
            fontSize: '24px',
            fontWeight: 600,
            color: '#191b23',
            mb: 1,
          }}
        >
          Sign in to DocsHub
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: '#434655',
            fontSize: '14px',
          }}
        >
          Welcome back! Please enter your details.
        </Typography>
      </Box>

      <Stack component="form" spacing={3}>
        {/* Email Field */}
        <Box>
          <Typography
            sx={{
              fontSize: '11px',
              fontWeight: 700,
              textTransform: 'uppercase',
              color: '#434655',
              mb: 1,
              letterSpacing: '0.05em',
            }}
          >
            Email Address
          </Typography>
          <TextField
            fullWidth
            placeholder="name@company.com"
            variant="outlined"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Box
                      component="span"
                      className="material-symbols-outlined"
                      sx={{ color: '#737686', fontSize: 20 }}
                    >
                      mail
                    </Box>
                  </InputAdornment>
                ),
                sx: {
                  bgcolor: '#f3f3fe',
                  borderRadius: '8px',
                  '& fieldset': { borderColor: '#c3c6d7' },
                  '&:hover fieldset': { borderColor: '#737686' },
                  '&.Mui-focused fieldset': { borderColor: '#004ac6' },
                },
              },
            }}
          />
        </Box>

        {/* Password Field */}
        <Box>
          <Typography
            sx={{
              fontSize: '11px',
              fontWeight: 700,
              textTransform: 'uppercase',
              color: '#434655',
              mb: 1,
              letterSpacing: '0.05em',
            }}
          >
            Password
          </Typography>
          <TextField
            fullWidth
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••"
            variant="outlined"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Box
                      component="span"
                      className="material-symbols-outlined"
                      sx={{ color: '#737686', fontSize: 20 }}
                    >
                      lock
                    </Box>
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                      <Box
                        component="span"
                        className="material-symbols-outlined"
                        sx={{ color: '#737686', fontSize: 20 }}
                      >
                        {showPassword ? 'visibility_off' : 'visibility'}
                      </Box>
                    </IconButton>
                  </InputAdornment>
                ),
                sx: {
                  bgcolor: '#f3f3fe',
                  borderRadius: '8px',
                  '& fieldset': { borderColor: '#c3c6d7' },
                  '&:hover fieldset': { borderColor: '#737686' },
                  '&.Mui-focused fieldset': { borderColor: '#004ac6' },
                },
              },
            }}
          />
        </Box>

        {/* Remember & Forgot */}
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <FormControlLabel
            control={
              <Checkbox
                size="small"
                sx={{
                  color: '#c3c6d7',
                  '&.Mui-checked': { color: '#004ac6' },
                }}
              />
            }
            label={
              <Typography variant="body2" sx={{ color: '#434655', fontSize: '13px' }}>
                Remember for 30 days
              </Typography>
            }
          />
          <Link
            href="#"
            underline="hover"
            sx={{
              fontSize: '13px',
              fontWeight: 600,
              color: '#004ac6',
            }}
          >
            Forgot password?
          </Link>
        </Stack>

        {/* Primary Action */}
        <Button
          variant="contained"
          fullWidth
          size="large"
          sx={{
            py: 1.5,
            bgcolor: '#004ac6',
            borderRadius: '8px',
            fontWeight: 600,
            textTransform: 'none',
            fontSize: '16px',
            boxShadow: 'none',
            '&:hover': {
              bgcolor: '#003ea8',
              boxShadow: 'none',
            },
            '&:active': {
              transform: 'scale(0.98)',
            },
            transition: 'all 0.2s',
          }}
        >
          Sign in
        </Button>

        {/* Divider */}
        <Divider
          sx={{
            '&::before, &::after': { borderColor: '#c3c6d7' },
            my: 2,
          }}
        >
          <Typography variant="caption" sx={{ color: '#737686', px: 1 }}>
            or sign in with
          </Typography>
        </Divider>

        {/* Social Buttons */}
        <SocialButtons />
      </Stack>

      <Box component="footer" sx={{ mt: 'auto', pt: 3, textAlign: 'center' }}>
        <Typography variant="body2" sx={{ color: '#434655', fontSize: '13px' }}>
          Don't have an account?{' '}
          <Link
            href="#"
            underline="hover"
            sx={{ fontWeight: 600, color: '#004ac6' }}
          >
            Contact your administrator.
          </Link>
        </Typography>
      </Box>
    </Box>
  );
}
