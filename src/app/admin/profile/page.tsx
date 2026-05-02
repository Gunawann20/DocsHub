'use client';

import React from 'react';
import {
  Box,
  Typography,
  Stack,
  TextField,
  Button,
  Avatar,
  Divider,
  Paper,
  IconButton,
  Breadcrumbs,
  Link as MuiLink,
  InputAdornment,
  Grid,
} from '@mui/material';
import NextLink from 'next/link';

export default function ProfilePage() {
  return (
    <Box sx={{ maxWidth: '1100px', mx: 'auto' }}>
      {/* Compact Header Section */}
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

      <Grid container spacing={2.5} sx={{ alignItems: 'stretch' }}>
        {/* Left Column: Compact Visual Profile Card */}
        <Grid size={{ xs: 12, lg: 4 }} sx={{ display: 'flex' }}>
          <Paper
            elevation={0}
            sx={{
              borderRadius: 3,
              border: '1px solid #e2e8f0',
              bgcolor: 'white',
              overflow: 'hidden',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
            }}
          >
            {/* Compact Card Header Background */}
            <Box sx={{ height: 70, background: 'linear-gradient(135deg, #004ac6 0%, #1e1b4b 100%)' }} />
            
            <Box sx={{ px: 3, pb: 3, mt: -5, textAlign: 'center', flexGrow: 1 }}>
              <Box sx={{ position: 'relative', display: 'inline-block', mb: 1.5 }}>
                <Avatar
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDz104Jw8gf5qG5RI4_RmppVfOUtker-7_iF9XFU0YjeCEZY-c9h2VskTC-Y3Kselq17dLfDuuUyqNapcnssfL8NYfjMR6Fassat_hUFw6ir1he9Y2Yu0ytR0b1EmJ0H6zLX6pFSneqMfi2wDDnkZYLUvdi6L1MgiH8Z9xNavYvcrDRyDvAoQ_foenxXhiEcO_aC7BSj5yRUeVBDCKT7YWuEzKY83NcIzPQivqDlkLtKmnvm9w5GbbJQ3D6nFg4N2i7GgSc09HjF66f"
                  sx={{ 
                    width: 90, 
                    height: 90, 
                    border: '4px solid white', 
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                    mx: 'auto' 
                  }}
                />
                <IconButton
                  size="small"
                  sx={{
                    position: 'absolute',
                    bottom: 2,
                    right: 2,
                    bgcolor: '#2563eb',
                    color: 'white',
                    '&:hover': { bgcolor: '#1d4ed8' },
                    width: 28,
                    height: 28,
                    border: '2px solid white',
                  }}
                >
                  <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 14 }}>photo_camera</Box>
                </IconButton>
              </Box>
              
              <Typography variant="h3" sx={{ fontSize: '18px', fontWeight: 800, color: '#1e293b', mb: 0.2 }}>
                Sarah Miller
              </Typography>
              <Box sx={{ display: 'inline-flex', alignItems: 'center', px: 1, py: 0.3, bgcolor: '#f1f5f9', borderRadius: 10, mb: 2 }}>
                <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 12, color: '#004ac6', mr: 0.5 }}>verified</Box>
                <Typography sx={{ fontSize: '10px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>
                  Administrator
                </Typography>
              </Box>
              
              <Stack spacing={1.5} sx={{ textAlign: 'left' }}>
                <Box sx={{ p: 1.5, bgcolor: '#f8fafc', borderRadius: 1.5, border: '1px solid #f1f5f9' }}>
                  <Typography sx={{ fontSize: '10px', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase', mb: 0.2 }}>Account ID</Typography>
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography sx={{ fontSize: '12px', fontFamily: 'monospace', color: '#1e293b', fontWeight: 600 }}>clwk1x7as...j001</Typography>
                    <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 14, color: '#94a3b8', cursor: 'pointer' }}>content_copy</Box>
                  </Stack>
                </Box>
                
                <Stack spacing={1} sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box component="span" className="material-symbols-outlined" sx={{ color: '#004ac6', fontSize: 18 }}>calendar_today</Box>
                    <Box>
                      <Typography sx={{ fontSize: '10px', color: '#94a3b8', fontWeight: 600 }}>Created At</Typography>
                      <Typography sx={{ fontSize: '12px', fontWeight: 600, color: '#1e293b' }}>May 02, 2026</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box component="span" className="material-symbols-outlined" sx={{ color: '#004ac6', fontSize: 18 }}>update</Box>
                    <Box>
                      <Typography sx={{ fontSize: '10px', color: '#94a3b8', fontWeight: 600 }}>Last Updated</Typography>
                      <Typography sx={{ fontSize: '12px', fontWeight: 600, color: '#1e293b' }}>2 hours ago</Typography>
                    </Box>
                  </Box>
                </Stack>
              </Stack>
            </Box>
          </Paper>
        </Grid>

        {/* Right Column: High-Density Interactive Forms */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Stack spacing={2.5} sx={{ height: '100%' }}>
            {/* Section 1: Identity */}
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
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Stack spacing={0.5}>
                      <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#1e293b' }}>Full Name</Typography>
                      <TextField 
                        fullWidth 
                        size="small" 
                        defaultValue="Sarah Miller" 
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
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Stack spacing={0.5}>
                      <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#1e293b' }}>Email Address</Typography>
                      <TextField 
                        fullWidth 
                        size="small" 
                        defaultValue="sarah.miller@docs.hub" 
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
                  </Grid>
                </Grid>
                <Box sx={{ mt: 2.5, display: 'flex', justifyContent: 'flex-end' }}>
                  <Button 
                    variant="contained" 
                    size="small"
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
                    Update Identity
                  </Button>
                </Box>
              </Box>
            </Paper>

            {/* Section 2: Security */}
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
                <Stack spacing={2.5}>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12 }}>
                      <Stack spacing={0.5}>
                        <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#1e293b' }}>Current Password</Typography>
                        <TextField 
                          fullWidth 
                          type="password" 
                          size="small" 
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
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                      <Stack spacing={0.5}>
                        <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#1e293b' }}>New Password</Typography>
                        <TextField 
                          fullWidth 
                          type="password" 
                          size="small" 
                          placeholder="New password"
                          sx={{ '& .MuiInputBase-root': { borderRadius: 1.5, bgcolor: '#f8fafc', fontSize: '13px' } }} 
                        />
                      </Stack>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                      <Stack spacing={0.5}>
                        <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#1e293b' }}>Confirm New</Typography>
                        <TextField 
                          fullWidth 
                          type="password" 
                          size="small" 
                          placeholder="Repeat new"
                          sx={{ '& .MuiInputBase-root': { borderRadius: 1.5, bgcolor: '#f8fafc', fontSize: '13px' } }} 
                        />
                      </Stack>
                    </Grid>
                  </Grid>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <Button 
                      variant="contained" 
                      size="small"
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
                      Update Credentials
                    </Button>
                  </Box>
                </Stack>
              </Box>
            </Paper>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
