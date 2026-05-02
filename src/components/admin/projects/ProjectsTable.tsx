'use client';

import React from 'react';
import { Box, Typography, Stack, Divider, Button } from '@mui/material';
import { useRouter } from 'next/navigation';

const PROJECTS_DATA = [
  {
    id: 'core-api',
    name: 'Core API v2.0',
    subtitle: 'Technical Specifications',
    category: 'Development',
    status: 'Stable',
    statusColor: '#22c55e',
    coverage: 86,
    updated: '2h ago',
    icon: 'api',
    iconBg: '#d5e0f8',
    iconColor: '#004ac6',
  },
  {
    id: 'sre-manual',
    name: 'SRE Manual',
    subtitle: 'Internal Infrastructure Docs',
    category: 'Operations',
    status: 'Review',
    statusColor: '#f59e0b',
    coverage: 42,
    updated: '5h ago',
    icon: 'settings_ethernet',
    iconBg: '#fef3c7',
    iconColor: '#92400e',
  },
  {
    id: 'user-guide',
    name: 'End-User Guide',
    subtitle: 'Customer Facing Documentation',
    category: 'Product',
    status: 'Draft',
    statusColor: '#94a3b8',
    coverage: 12,
    updated: 'Yesterday',
    icon: 'menu_book',
    iconBg: '#f1f5f9',
    iconColor: '#475569',
  },
  {
    id: 'security-audit',
    name: 'Security Audit 2023',
    subtitle: 'Compliance & Standards',
    category: 'Security',
    status: 'Archived',
    statusColor: '#ef4444',
    coverage: 100,
    updated: '2 days ago',
    icon: 'security',
    iconBg: '#fee2e2',
    iconColor: '#b91c1c',
  },
];

export default function ProjectsTable() {
  const router = useRouter();

  return (
    <Box
      sx={{
        bgcolor: 'white',
        border: '1px solid #c3c6d7',
        borderRadius: 3,
        overflow: 'hidden',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)',
      }}
    >
      <Box sx={{ overflowX: 'auto' }}>
        <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <Box
            component="thead"
            sx={{ bgcolor: '#f3f3fe', borderBottom: '1px solid #c3c6d7' }}
          >
            <Box component="tr">
              {[
                'Project Name',
                'Category',
                'Status',
                'Coverage',
                'Last Updated',
                '',
              ].map((head) => (
                <Box
                  key={head}
                  component="th"
                  sx={{
                    px: 3,
                    py: 2,
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#434655',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}
                >
                  {head}
                </Box>
              ))}
            </Box>
          </Box>
          <Box component="tbody">
            {PROJECTS_DATA.map((project, index) => (
              <Box
                key={index}
                component="tr"
                sx={{
                  borderBottom: '1px solid #c3c6d7',
                  '&:last-child': { borderBottom: 'none' },
                  '&:hover': { bgcolor: '#faf8ff' },
                  transition: 'background-color 0.2s',
                }}
              >
                <Box component="td" sx={{ px: 3, py: 2 }}>
                  <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        bgcolor: project.iconBg,
                        borderRadius: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Box
                        component="span"
                        className="material-symbols-outlined"
                        sx={{ color: project.iconColor, fontSize: 18 }}
                      >
                        {project.icon}
                      </Box>
                    </Box>
                    <Box>
                      <Typography sx={{ fontSize: '14px', fontWeight: 600, color: '#191b23' }}>
                        {project.name}
                      </Typography>
                      <Typography sx={{ fontSize: '11px', color: '#434655' }}>
                        {project.subtitle}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
                <Box component="td" sx={{ px: 3, py: 2 }}>
                  <Box
                    sx={{
                      display: 'inline-block',
                      px: 1,
                      py: 0.5,
                      bgcolor: '#ededf9',
                      borderRadius: 1,
                      fontSize: '11px',
                      fontWeight: 700,
                      color: '#545f73',
                      textTransform: 'uppercase',
                    }}
                  >
                    {project.category}
                  </Box>
                </Box>
                <Box component="td" sx={{ px: 3, py: 2 }}>
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        bgcolor: project.statusColor,
                      }}
                    />
                    <Typography sx={{ fontSize: '13px', color: '#191b23' }}>
                      {project.status}
                    </Typography>
                  </Stack>
                </Box>
                <Box component="td" sx={{ px: 3, py: 2, textAlign: 'center' }}>
                  <Box sx={{ width: 100, height: 6, bgcolor: '#e1e2ed', borderRadius: 1, mx: 'auto', overflow: 'hidden' }}>
                    <Box sx={{ width: `${project.coverage}%`, height: '100%', bgcolor: '#004ac6' }} />
                  </Box>
                </Box>
                <Box component="td" sx={{ px: 3, py: 2 }}>
                  <Typography sx={{ fontSize: '13px', color: '#434655', fontFamily: 'monospace' }}>
                    {project.updated}
                  </Typography>
                </Box>
                <Box component="td" sx={{ px: 3, py: 1.5, textAlign: 'right' }}>
                  <Stack spacing={0.5} sx={{ alignItems: 'flex-end' }}>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => router.push(`/admin/projects/${project.id}`)}
                      sx={{
                        fontSize: '11px',
                        py: 0.2,
                        px: 1.5,
                        minWidth: 70,
                        textTransform: 'none',
                        color: '#434655',
                        borderColor: '#c3c6d7',
                        '&:hover': { bgcolor: '#f3f3fe', borderColor: '#004ac6', color: '#004ac6' }
                      }}
                    >
                      Detail
                    </Button>
                    <Button
                      size="small"
                      variant="contained"
                      onClick={() => router.push(`/admin/projects/${project.id}/editor`)}
                      sx={{
                        fontSize: '11px',
                        py: 0.2,
                        px: 1.5,
                        minWidth: 70,
                        textTransform: 'none',
                        bgcolor: '#004ac6',
                        '&:hover': { bgcolor: '#003ea8' }
                      }}
                    >
                      Editor
                    </Button>
                  </Stack>
                </Box>

              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Pagination */}
      <Box
        sx={{
          p: 2,
          bgcolor: '#f3f3fe',
          borderTop: '1px solid #c3c6d7',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography sx={{ fontSize: '13px', color: '#434655' }}>
          Showing 1 to 4 of 24 projects
        </Typography>
        <Stack direction="row" spacing={1}>
          <Button
            size="small"
            sx={{
              minWidth: 32,
              height: 32,
              p: 0,
              border: '1px solid #c3c6d7',
              color: '#191b23',
              '&:hover': { bgcolor: 'white' },
            }}
          >
            <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 16 }}>
              chevron_left
            </Box>
          </Button>
          <Button
            size="small"
            sx={{
              minWidth: 32,
              height: 32,
              p: 0,
              bgcolor: '#004ac6',
              color: 'white',
              fontSize: '13px',
              fontWeight: 700,
              '&:hover': { bgcolor: '#003ea8' },
            }}
          >
            1
          </Button>
          <Button
            size="small"
            sx={{
              minWidth: 32,
              height: 32,
              p: 0,
              border: '1px solid #c3c6d7',
              color: '#191b23',
              fontSize: '13px',
              '&:hover': { bgcolor: 'white' },
            }}
          >
            2
          </Button>
          <Button
            size="small"
            sx={{
              minWidth: 32,
              height: 32,
              p: 0,
              border: '1px solid #c3c6d7',
              color: '#191b23',
              '&:hover': { bgcolor: 'white' },
            }}
          >
            <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 16 }}>
              chevron_right
            </Box>
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
