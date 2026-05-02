'use client';

import React from 'react';
import { Box, Stack, Typography, Button } from '@mui/material';
import ProjectsTable from '@/components/admin/projects/ProjectsTable';
import NextLink from 'next/link';

export default function ProjectsPage() {
  return (
    <Box sx={{ maxWidth: '1152px', mx: 'auto' }}>
      {/* Page Title Section */}
      <Stack
        direction="row"
        sx={{ justifyContent: 'space-between', alignItems: 'flex-end', mb: 4 }}
      >
        <Box>
          <Typography variant="h1" sx={{ fontSize: '20px', fontWeight: 600, color: '#191b23' }}>
            Documentation Projects
          </Typography>
          <Typography sx={{ fontSize: '13px', color: '#737686', mt: 0.5 }}>
            Manage and track technical documentation lifecycles across teams.
          </Typography>
        </Box>
        <Stack direction="row" spacing={1}>
          <Button
            variant="outlined"
            startIcon={<Box component="span" className="material-symbols-outlined" sx={{ fontSize: 18 }}>filter_list</Box>}
            sx={{
              color: '#191b23',
              borderColor: '#c3c6d7',
              fontSize: '13px',
              textTransform: 'none',
              bgcolor: 'white',
              '&:hover': { bgcolor: '#f3f3fe', borderColor: '#c3c6d7' },
            }}
          >
            Filter
          </Button>
          <Button
            variant="outlined"
            startIcon={<Box component="span" className="material-symbols-outlined" sx={{ fontSize: 18 }}>download</Box>}
            sx={{
              color: '#191b23',
              borderColor: '#c3c6d7',
              fontSize: '13px',
              textTransform: 'none',
              bgcolor: 'white',
              '&:hover': { bgcolor: '#f3f3fe', borderColor: '#c3c6d7' },
            }}
          >
            Export
          </Button>
          <Button
            variant="contained"
            component={NextLink}
            href="/admin/projects/new"
            startIcon={<Box component="span" className="material-symbols-outlined">add</Box>}
            sx={{
              bgcolor: '#004ac6',
              textTransform: 'none',
              fontSize: '13px',
              fontWeight: 600,
              px: 2,
              borderRadius: 2,
              '&:hover': { bgcolor: '#003ea8' },
            }}
          >
            New Project
          </Button>
        </Stack>
      </Stack>

      {/* Projects Table */}
      <ProjectsTable />
    </Box>
  );
}
