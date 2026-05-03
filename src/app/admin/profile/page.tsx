'use client';

import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Stack,
  TextField,
  Button,
  Avatar,
  Paper,
  Breadcrumbs,
  Link as MuiLink,
  InputAdornment,
  Grid,
  CircularProgress,
} from '@mui/material';
import NextLink from 'next/link';
import { useSession } from 'next-auth/react';
import { useNotification } from '@/context/NotificationContext';

export default function ProfilePage() {
  const { data: session, update: updateSession } = useSession();
  const { showNotification } = useNotification();

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  useEffect(() => {
    if (session?.user) {
      setFormData((prev) => ({
        ...prev,
        name: session.user.name || '',
        email: session.user.email || '',
      }));
    }
  }, [session]);

  const handleUpdateIdentity = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
        }),
      });

      const result = await response.json();
      if (result.success) {
        showNotification('Identitas berhasil diperbarui', 'success');
        await updateSession({ name: formData.name, email: formData.email });
      } else {
        showNotification(result.message || 'Gagal memperbarui identitas', 'error');
      }
    } catch (error) {
      showNotification('Terjadi kesalahan sistem', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateSecurity = async () => {
    if (formData.newPassword !== formData.confirmPassword) {
      showNotification('Konfirmasi password baru tidak cocok', 'error');
      return;
    }

    if (!formData.currentPassword) {
      showNotification('Password saat ini diperlukan', 'error');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword,
        }),
      });

      const result = await response.json();
      if (result.success) {
        showNotification('Password berhasil diperbarui', 'success');
        setFormData((prev) => ({ ...prev, currentPassword: '', newPassword: '', confirmPassword: '' }));
      } else {
        showNotification(result.message || 'Gagal memperbarui password', 'error');
      }
    } catch (error) {
      showNotification('Terjadi kesalahan sistem', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (!session) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: '1100px', mx: 'auto' }}>
      <Box sx={{ mb: 2.5 }}>
        <Breadcrumbs
          separator={<Box component="span" className="material-symbols-outlined" sx={{ fontSize: 14, color: '#94a3b8' }}>chevron_right</Box>}
          sx={{ mb: 0.5 }}
        >
          <MuiLink component={NextLink} href="/admin" underline="none" sx={{ fontSize: '12px', color: '#94a3b8', '&:hover': { color: '#004ac6' } }}>
            Admin
          </MuiLink>
          <Typography sx={{ fontSize: '12px', fontWeight: 600, color: '#1e293b' }}>
            Account Profile
          </Typography>
        </Breadcrumbs>
      </Box>

      {/* Main Layout using flex instead of Grid to avoid type issues */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5, alignItems: 'stretch' }}>
        {/* Left Column */}
        <Box sx={{ flexBasis: { xs: '100%', lg: '350px' }, maxWidth: { xs: '100%', lg: '350px' }, display: 'flex' }}>
          <Paper
            elevation={0}
            sx={{
              borderRadius: 3,
              border: '1px solid #e2e8f0',
              bgcolor: 'white',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
            }}
          >
            <Box sx={{ height: 70, background: 'linear-gradient(135deg, #004ac6 0%, #1e1b4b 100%)' }} />
            
            <Box sx={{ px: 3, pb: 3, mt: -5, textAlign: 'center', flexGrow: 1 }}>
              <Box sx={{ position: 'relative', display: 'inline-block', mb: 1.5 }}>
                <Avatar
                  sx={{ 
                    width: 90, 
                    height: 90, 
                    border: '4px solid white', 
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                    mx: 'auto',
                    bgcolor: 'primary.main',
                    fontSize: '32px',
                    fontWeight: 800,
                  }}
                >
                  {session.user.name?.charAt(0).toUpperCase()}
                </Avatar>
              </Box>
              
              <Typography variant="h3" sx={{ fontSize: '18px', fontWeight: 800, color: '#1e293b', mb: 0.2 }}>
                {session.user.name}
              </Typography>
              <Box sx={{ display: 'inline-flex', alignItems: 'center', px: 1, py: 0.3, bgcolor: '#f1f5f9', borderRadius: 10, mb: 2 }}>
                <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 12, color: '#004ac6', mr: 0.5 }}>verified</Box>
                <Typography sx={{ fontSize: '10px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>
                  {session.user.role}
                </Typography>
              </Box>
              
              <Stack component="div" sx={{ textAlign: 'left', gap: 1.5 }}>
                <Box sx={{ p: 1.5, bgcolor: '#f8fafc', borderRadius: 1.5, border: '1px solid #f1f5f9' }}>
                  <Typography sx={{ fontSize: '10px', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase', mb: 0.2 }}>Account ID</Typography>
                  <Stack component="div" sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography sx={{ fontSize: '12px', fontFamily: 'monospace', color: '#1e293b', fontWeight: 600 }}>
                      {session.user.id.substring(0, 8)}...{session.user.id.substring(session.user.id.length - 4)}
                    </Typography>
                    <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 14, color: '#94a3b8', cursor: 'pointer' }}>content_copy</Box>
                  </Stack>
                </Box>
                
                <Stack component="div" sx={{ mb: 2, gap: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box component="span" className="material-symbols-outlined" sx={{ color: '#004ac6', fontSize: 18 }}>mail</Box>
                    <Box>
                      <Typography sx={{ fontSize: '10px', color: '#94a3b8', fontWeight: 600 }}>Email Address</Typography>
                      <Typography sx={{ fontSize: '12px', fontWeight: 600, color: '#1e293b' }}>{session.user.email}</Typography>
                    </Box>
                  </Box>
                </Stack>
              </Stack>
            </Box>
          </Paper>
        </Box>

        {/* Right Column */}
        <Box sx={{ flex: 1, minWidth: { xs: '100%', lg: '600px' } }}>
          <Stack component="div" sx={{ height: '100%', gap: 2.5 }}>
            {/* Identity */}
            <Paper
              elevation={0}
              sx={{
                borderRadius: 3,
                border: '1px solid #e2e8f0',
                bgcolor: 'white',
                boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
              }}
            >
              <Box sx={{ px: 2.5, py: 1.5, borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box component="span" className="material-symbols-outlined" sx={{ color: '#004ac6', fontSize: 20 }}>badge</Box>
                <Typography sx={{ fontSize: '14px', fontWeight: 700, color: '#1e293b' }}>Personal Identity</Typography>
              </Box>
              <Box sx={{ p: 2.5 }}>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                  <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 calc(50% - 16px)' } }}>
                    <Stack component="div" sx={{ gap: 0.5 }}>
                      <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#1e293b' }}>Full Name</Typography>
                      <TextField 
                        fullWidth 
                        size="small" 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        sx={{ '& .MuiInputBase-root': { borderRadius: 1.5, bgcolor: '#f8fafc', fontSize: '13px' } }} 
                        slotProps={{
                          input: {
                            startAdornment: (
                              <InputAdornment position="start">
                                <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 16, color: '#94a3b8' }}>person</Box>
                              </InputAdornment>
                            ),
                          }
                        }}
                      />
                    </Stack>
                  </Box>
                  <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 calc(50% - 16px)' } }}>
                    <Stack component="div" sx={{ gap: 0.5 }}>
                      <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#1e293b' }}>Email Address</Typography>
                      <TextField 
                        fullWidth 
                        size="small" 
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        sx={{ '& .MuiInputBase-root': { borderRadius: 1.5, bgcolor: '#f8fafc', fontSize: '13px' } }} 
                        slotProps={{
                          input: {
                            startAdornment: (
                              <InputAdornment position="start">
                                <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 16, color: '#94a3b8' }}>mail</Box>
                              </InputAdornment>
                            ),
                          }
                        }}
                      />
                    </Stack>
                  </Box>
                </Box>
                <Box sx={{ mt: 2.5, display: 'flex', justifyContent: 'flex-end' }}>
                  <Button 
                    variant="contained" 
                    size="small"
                    onClick={handleUpdateIdentity}
                    disabled={loading}
                    sx={{ 
                      bgcolor: '#004ac6', 
                      px: 3, 
                      py: 0.8, 
                      borderRadius: 1.5, 
                      fontWeight: 700, 
                      textTransform: 'none', 
                      boxShadow: 'none'
                    }}
                  >
                    {loading ? <CircularProgress size={20} color="inherit" /> : 'Update Identity'}
                  </Button>
                </Box>
              </Box>
            </Paper>

            {/* Security */}
            <Paper
              elevation={0}
              sx={{
                borderRadius: 3,
                border: '1px solid #e2e8f0',
                bgcolor: 'white',
                boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                flexGrow: 1,
              }}
            >
              <Box sx={{ px: 2.5, py: 1.5, borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box component="span" className="material-symbols-outlined" sx={{ color: '#004ac6', fontSize: 20 }}>security</Box>
                <Typography sx={{ fontSize: '14px', fontWeight: 700, color: '#1e293b' }}>Security Access</Typography>
              </Box>
              <Box sx={{ p: 2.5 }}>
                <Stack component="div" sx={{ gap: 2.5 }}>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                    <Box sx={{ flexBasis: '100%' }}>
                      <Stack component="div" sx={{ gap: 0.5 }}>
                        <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#1e293b' }}>Current Password</Typography>
                        <TextField 
                          fullWidth 
                          type="password" 
                          size="small" 
                          value={formData.currentPassword}
                          onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                          placeholder="••••••••"
                          sx={{ '& .MuiInputBase-root': { borderRadius: 1.5, bgcolor: '#f8fafc', fontSize: '13px' } }} 
                          slotProps={{
                            input: {
                              startAdornment: (
                                <InputAdornment position="start">
                                  <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 16, color: '#94a3b8' }}>lock_open</Box>
                                </InputAdornment>
                              ),
                            }
                          }}
                        />
                      </Stack>
                    </Box>
                    <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 calc(50% - 16px)' } }}>
                      <Stack component="div" sx={{ gap: 0.5 }}>
                        <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#1e293b' }}>New Password</Typography>
                        <TextField 
                          fullWidth 
                          type="password" 
                          size="small" 
                          value={formData.newPassword}
                          onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                          placeholder="New password"
                          sx={{ '& .MuiInputBase-root': { borderRadius: 1.5, bgcolor: '#f8fafc', fontSize: '13px' } }} 
                        />
                      </Stack>
                    </Box>
                    <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 calc(50% - 16px)' } }}>
                      <Stack component="div" sx={{ gap: 0.5 }}>
                        <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#1e293b' }}>Confirm New</Typography>
                        <TextField 
                          fullWidth 
                          type="password" 
                          size="small" 
                          value={formData.confirmPassword}
                          onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                          placeholder="Repeat new"
                          sx={{ '& .MuiInputBase-root': { borderRadius: 1.5, bgcolor: '#f8fafc', fontSize: '13px' } }} 
                        />
                      </Stack>
                    </Box>
                  </Box>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <Button 
                      variant="contained" 
                      size="small"
                      onClick={handleUpdateSecurity}
                      disabled={loading}
                      sx={{ 
                        bgcolor: '#0f172a', 
                        px: 3, 
                        py: 0.8, 
                        borderRadius: 1.5, 
                        fontWeight: 700, 
                        textTransform: 'none', 
                        '&:hover': { bgcolor: '#000000' }
                      }}
                    >
                      {loading ? <CircularProgress size={20} color="inherit" /> : 'Update Credentials'}
                    </Button>
                  </Box>
                </Stack>
              </Box>
            </Paper>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
