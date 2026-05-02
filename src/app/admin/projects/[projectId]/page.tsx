'use client';

import React from 'react';
import {
  Box,
  Typography,
  Stack,
  TextField,
  Button,
  Divider,
  Paper,
  InputAdornment,
  MenuItem,
  Select,
  Switch,
  Grid,
  Breadcrumbs,
  Link as MuiLink,
} from '@mui/material';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';

import NextLink from 'next/link';

export default function ProjectDetailPage() {
  const [isSidebarMinimized, setIsSidebarMinimized] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <Box sx={{ display: 'flex', height: '100vh', bgcolor: '#faf8ff', overflow: 'hidden' }}>
      <AdminSidebar isMinimized={isSidebarMinimized} />

      <Box
        sx={{
          flexGrow: 1,
          ml: isSidebarMinimized ? '80px' : '260px',
          display: 'flex',
          flexDirection: 'column',
          transition: 'margin-left 0.2s',
          height: '100vh',
          overflow: 'hidden',
        }}
      >
        <AdminHeader
          onToggle={() => setIsSidebarMinimized(!isSidebarMinimized)}
          searchPlaceholder="Search admin console..."
        />

        <Box component="main" sx={{ p: 1, flexGrow: 1, overflowY: 'auto' }}>
          <Box sx={{ maxWidth: '1024px', mx: 'auto', width: '100%' }}>
            {/* Breadcrumbs & Title */}
            <Box sx={{ mb: 2 }}>
              <Breadcrumbs
                separator={<Box component="span" className="material-symbols-outlined" sx={{ fontSize: 16, color: '#737686' }}>chevron_right</Box>}
                sx={{ mb: 2 }}
              >
                <MuiLink component={NextLink} href="/admin/projects" underline="hover" sx={{ fontSize: '13px', color: '#737686' }}>
                  Projects
                </MuiLink>

                <Typography sx={{ fontSize: '13px', fontWeight: 600, color: '#191b23' }}>
                  Project Details
                </Typography>
              </Breadcrumbs>
              <Typography variant="h1" sx={{ fontSize: '28px', fontWeight: 800, color: '#191b23', mb: 1, tracking: '-0.02em' }}>
                Core API v2.0
              </Typography>
              <Typography sx={{ fontSize: '14px', color: '#545f73' }}>
                Manage project settings, visibility, and documentation metadata.
              </Typography>
            </Box>

            {/* Main Form Card */}
            <Paper
              elevation={0}
              sx={{
                borderRadius: 3,
                border: '1px solid #c3c6d7',
                overflow: 'hidden',
                bgcolor: 'white',
                boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
              }}
            >
              <Box sx={{ p: 4 }}>
                <Stack spacing={6}>
                  {/* Project Identity */}
                  <Box>
                    <Typography
                      sx={{
                        fontSize: '11px',
                        fontWeight: 700,
                        color: '#545f73',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        mb: 3,
                      }}
                    >
                      Project Identity
                    </Typography>
                    <Grid container spacing={4}>
                      <Grid size={{ xs: 12, md: 6 }}>
                        <Stack spacing={1}>
                          <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#191b23', textTransform: 'uppercase' }}>
                            Project Name
                          </Typography>
                          <TextField
                            fullWidth
                            defaultValue="Core API v2.0"
                            size="small"
                            sx={{ '& .MuiInputBase-root': { borderRadius: 1.5, bgcolor: 'white' } }}
                          />
                        </Stack>
                      </Grid>
                      <Grid size={{ xs: 12, md: 6 }}>
                        <Stack spacing={1}>
                          <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#191b23', textTransform: 'uppercase' }}>
                            Project Slug
                          </Typography>
                          <TextField
                            fullWidth
                            size="small"
                            defaultValue="core-api-v2"
                            slotProps={{
                              input: {
                                readOnly: true,
                                startAdornment: (
                                  <InputAdornment position="start">
                                    <Typography sx={{ fontSize: '13px', color: '#545f73', fontFamily: 'monospace', bgcolor: '#ededf9', px: 1, py: 0.5, borderRadius: 1, ml: -1 }}>
                                      docs.atlas.com/
                                    </Typography>
                                  </InputAdornment>
                                ),
                                sx: { fontSize: '13px', fontFamily: 'monospace', color: '#545f73', bgcolor: '#f3f3fe' },
                              },
                            }}
                            sx={{ '& .MuiInputBase-root': { borderRadius: 1.5 } }}
                          />
                        </Stack>
                      </Grid>
                    </Grid>
                  </Box>

                  {/* Content Details */}
                  <Box>
                    <Stack spacing={1}>
                      <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#191b23', textTransform: 'uppercase' }}>
                        Description
                      </Typography>
                      <TextField
                        fullWidth
                        multiline
                        rows={4}
                        defaultValue="Technical specifications and integration guide for the Core API v2.0 framework."
                        sx={{ '& .MuiInputBase-root': { borderRadius: 1.5, bgcolor: 'white' } }}
                      />
                    </Stack>
                  </Box>

                  {/* Taxonomy & Access */}
                  <Box sx={{ pt: 4, borderTop: '1px solid #c3c6d7' }}>
                    <Grid container spacing={4}>
                      <Grid size={{ xs: 12, md: 6 }}>
                        <Stack spacing={1}>
                          <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#191b23', textTransform: 'uppercase' }}>
                            Category
                          </Typography>
                          <Select
                            size="small"
                            defaultValue="api"
                            sx={{ borderRadius: 1.5, bgcolor: 'white' }}
                          >
                            <MenuItem value="framework">Framework</MenuItem>
                            <MenuItem value="api">API</MenuItem>
                            <MenuItem value="language">Language</MenuItem>
                            <MenuItem value="library">Library</MenuItem>
                          </Select>
                        </Stack>
                      </Grid>
                      <Grid size={{ xs: 12, md: 6 }}>
                        <Stack spacing={1}>
                          <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#191b23', textTransform: 'uppercase' }}>
                            Visibility
                          </Typography>
                          <Box sx={{ p: 1.5, border: '1px solid #c3c6d7', borderRadius: 1.5, bgcolor: '#f3f3fe', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                              <Box component="span" className="material-symbols-outlined" sx={{ color: '#004ac6' }}>public</Box>
                              <Box>
                                <Typography sx={{ fontSize: '14px', fontWeight: 600, color: '#191b23' }}>Public Access</Typography>
                                <Typography sx={{ fontSize: '12px', color: '#545f73' }}>Anyone with the link can view docs</Typography>
                              </Box>
                            </Stack>
                            <Switch defaultChecked sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: '#004ac6' }, '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { bgcolor: '#2563eb' } }} />
                          </Box>
                        </Stack>
                      </Grid>
                    </Grid>
                  </Box>
                </Stack>
              </Box>

              {/* Footer Actions */}
              <Box sx={{ bgcolor: '#ededf9', p: 1, borderTop: '1px solid #c3c6d7', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center', color: '#545f73' }}>
                  <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 18 }}>info</Box>
                  <Typography sx={{ fontSize: '12px', fontStyle: 'italic' }}>
                    Last updated by Sarah Miller 2 hours ago.
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={2}>
                  <Button
                    variant="outlined"
                    component={NextLink}
                    href="/admin/projects"
                    sx={{
                      px: 3,
                      py: 1,
                      borderColor: '#c3c6d7',
                      color: '#191b23',
                      textTransform: 'uppercase',
                      fontSize: '11px',
                      fontWeight: 700,
                      borderRadius: 1,
                      '&:hover': { bgcolor: '#e1e2ed' },
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="contained"
                    sx={{
                      px: 3,
                      py: 1,
                      bgcolor: '#16a34a',
                      color: 'white',
                      textTransform: 'uppercase',
                      fontSize: '11px',
                      fontWeight: 700,
                      borderRadius: 1,
                      boxShadow: 'none',
                      '&:hover': { bgcolor: '#15803d', boxShadow: 'none' },
                    }}
                  >
                    Publish
                  </Button>
                  <Button
                    variant="contained"
                    sx={{
                      px: 3,
                      py: 1,
                      bgcolor: '#004ac6',
                      color: 'white',
                      textTransform: 'uppercase',
                      fontSize: '11px',
                      fontWeight: 700,
                      borderRadius: 1,
                      boxShadow: 'none',
                      '&:hover': { bgcolor: '#003ea8', boxShadow: 'none' },
                    }}
                  >
                    Update Project
                  </Button>
                </Stack>
              </Box>
            </Paper>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
