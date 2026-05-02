'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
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
  Alert,
  CircularProgress,
} from '@mui/material';
import SocialButtons from './SocialButtons';
import { loginSchema, type LoginInput } from '@/schemas/auth.schema';
import { useNotification } from '@/context/NotificationContext';

type FieldErrors = Partial<Record<keyof LoginInput, string>>;

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [showPassword, setShowPassword] = useState(false);
  const [values, setValues] = useState<LoginInput>({ email: '', password: '' });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(
    searchParams.get('error') ? 'Email atau password salah.' : null,
  );
  const [isLoading, setIsLoading] = useState(false);

  const { showNotification } = useNotification();

  // ── Real-time field validation (on blur) ───────────────────────────────────
  const handleBlur = (field: keyof LoginInput) => {
    const result = loginSchema.shape[field].safeParse(values[field]);
    setFieldErrors((prev) => ({
      ...prev,
      [field]: result.success ? undefined : result.error.issues[0].message,
    }));
  };

  const handleChange = (field: keyof LoginInput, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    // Clear error as user types (after it was shown)
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  // ── Form submit ────────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);

    // Client-side full schema validation before hitting the server
    const result = loginSchema.safeParse(values);
    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      setFieldErrors({
        email: errors.email?.[0],
        password: errors.password?.[0],
      });
      showNotification('Harap periksa kembali input Anda.', 'warning');
      return; // Stop — don't call signIn with invalid data
    }

    setIsLoading(true);
    try {
      const res = await signIn('credentials', {
        email: result.data.email,
        password: result.data.password,
        redirect: false,
      });

      if (res?.error) {
        const errorMsg = 'Email atau password salah. Silakan coba lagi.';
        setServerError(errorMsg);
        showNotification(errorMsg, 'error');
        return;
      }

      showNotification('Login berhasil! Mengalihkan...', 'success');
      router.push('/admin');
      router.refresh();
    } catch {
      const errorMsg = 'Terjadi kesalahan sistem. Silakan coba lagi nanti.';
      setServerError(errorMsg);
      showNotification(errorMsg, 'error');
    } finally {
      setIsLoading(false);
    }
  };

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
          sx={{ fontSize: '24px', fontWeight: 600, color: '#191b23', mb: 1 }}
        >
          Sign in to DocsHub
        </Typography>
        <Typography variant="body2" sx={{ color: '#434655', fontSize: '14px' }}>
          Welcome back! Please enter your details.
        </Typography>
      </Box>

      <Stack component="form" spacing={3} onSubmit={handleSubmit} noValidate>
        {/* Server Error Alert */}
        {serverError && (
          <Alert severity="error" sx={{ borderRadius: '8px', fontSize: '13px' }}>
            {serverError}
          </Alert>
        )}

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
            id="email"
            name="email"
            type="email"
            fullWidth
            placeholder="name@company.com"
            variant="outlined"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            disabled={isLoading}
            error={!!fieldErrors.email}
            helperText={fieldErrors.email}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Box
                      component="span"
                      className="material-symbols-outlined"
                      sx={{ color: fieldErrors.email ? '#d32f2f' : '#737686', fontSize: 20 }}
                    >
                      mail
                    </Box>
                  </InputAdornment>
                ),
                sx: {
                  bgcolor: '#f3f3fe',
                  borderRadius: '8px',
                  '& fieldset': { borderColor: fieldErrors.email ? '#d32f2f' : '#c3c6d7' },
                  '&:hover fieldset': { borderColor: fieldErrors.email ? '#d32f2f' : '#737686' },
                  '&.Mui-focused fieldset': { borderColor: fieldErrors.email ? '#d32f2f' : '#004ac6' },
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
            id="password"
            name="password"
            fullWidth
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••"
            variant="outlined"
            value={values.password}
            onChange={(e) => handleChange('password', e.target.value)}
            onBlur={() => handleBlur('password')}
            disabled={isLoading}
            error={!!fieldErrors.password}
            helperText={fieldErrors.password}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Box
                      component="span"
                      className="material-symbols-outlined"
                      sx={{ color: fieldErrors.password ? '#d32f2f' : '#737686', fontSize: 20 }}
                    >
                      lock
                    </Box>
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      disabled={isLoading}
                      aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                    >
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
                  '& fieldset': { borderColor: fieldErrors.password ? '#d32f2f' : '#c3c6d7' },
                  '&:hover fieldset': { borderColor: fieldErrors.password ? '#d32f2f' : '#737686' },
                  '&.Mui-focused fieldset': { borderColor: fieldErrors.password ? '#d32f2f' : '#004ac6' },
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
                sx={{ color: '#c3c6d7', '&.Mui-checked': { color: '#004ac6' } }}
              />
            }
            label={
              <Typography variant="body2" sx={{ color: '#434655', fontSize: '13px' }}>
                Remember for 30 days
              </Typography>
            }
          />
          <Link href="#" underline="hover" sx={{ fontSize: '13px', fontWeight: 600, color: '#004ac6' }}>
            Forgot password?
          </Link>
        </Stack>

        {/* Submit */}
        <Button
          type="submit"
          variant="contained"
          fullWidth
          size="large"
          disabled={isLoading}
          sx={{
            py: 1.5,
            bgcolor: '#004ac6',
            borderRadius: '8px',
            fontWeight: 600,
            textTransform: 'none',
            fontSize: '16px',
            boxShadow: 'none',
            '&:hover': { bgcolor: '#003ea8', boxShadow: 'none' },
            '&:active': { transform: 'scale(0.98)' },
            transition: 'all 0.2s',
          }}
        >
          {isLoading ? <CircularProgress size={22} sx={{ color: 'white' }} /> : 'Sign in'}
        </Button>

        <Divider sx={{ '&::before, &::after': { borderColor: '#c3c6d7' }, my: 2 }}>
          <Typography variant="caption" sx={{ color: '#737686', px: 1 }}>
            or sign in with
          </Typography>
        </Divider>

        <SocialButtons />
      </Stack>

      <Box component="footer" sx={{ mt: 'auto', pt: 3, textAlign: 'center' }}>
        <Typography variant="body2" sx={{ color: '#434655', fontSize: '13px' }}>
          Don&apos;t have an account?{' '}
          <Link href="#" underline="hover" sx={{ fontWeight: 600, color: '#004ac6' }}>
            Contact your administrator.
          </Link>
        </Typography>
      </Box>
    </Box>
  );
}
