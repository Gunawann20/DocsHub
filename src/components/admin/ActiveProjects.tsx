'use client';

import React from 'react';
import { Box, Typography, Stack, Button, Divider, Avatar, AvatarGroup } from '@mui/material';

const PROJECTS = [
  {
    tag: 'API',
    title: 'External API Integration',
    updated: '2 hours ago',
    progress: 84,
    color: '#004ac6',
    team: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBhyyBBa4RzL6jeEb_HB22g6yJ7ZXjPFg3SidXOeAgFXiL_vALV48MCTvTVbZIOxOlnz0Yt6HoWmddMRq_wxtv5Sig9gczurkKE-cjptSQG-XrMdFvbA9-F5Bpyenm4-d7CqdBR7B-CoRY9y5MQ9x1k7UwRgcrHs3na8BMj0hpYeeZMTqIIGeM21phNiQDWImmCc_U7mRI0leUeZrdhMVuOD2NQrd_qqLA-xGn8PJN9cUWjhl_0VP7qfcnk8s4-IvOuNho04b6usfCe',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAgbZha4B5GbI-3v8DDtZghCPdjMJjbAdgrBrh009AJyA9qTHXfoJhtOWVkLf5Is7udhkULPwiQmEqTjM_biI1mhFyvnyZHvGv2A2YihKZFswrTUPMBYVxORVkYfO4_lANFftskDPTiaTxxiKkd32MbmE9Fetwjd7fruz8GgAIEtgx2PzQwHLrrR__1TDDsWgLB8-i0Y8KUBTZcW_Mp_Z-vQtwjLV_Lth05CTkcYmJ0w-2iA4xXURy_E_qN_mYLWs95w_PZ3YTRxdp1',
    ],
    extraTeam: 3,
  },
  {
    tag: 'SDK',
    title: 'Client SDK Refactor',
    updated: '5 hours ago',
    progress: 32,
    color: '#943700',
    team: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDzwxmcswuTggjrZbMdNcPxaVGgIo2e_1ur4Uen8T0yH-txPmcy-cAM68o_in5P2q6aIJTIYosPyJNC3sA6LaRYfEw0uvFJubDkgB70IVMDC3jrMVzC5DeKRD3W_of8R3EsC4GpWGCtRUhXKtPrYlSedzGKlhDDfjO5CyzjYa3YJejQfM0ilQB_rbMneCpUvhis2IPlbbur-GKhCYiHrg2b-0N-rSy0rrALWvqEv8HOJtaUVRhEWCqtZzuwbT7J9W3IhHStczwq527R',
    ],
    extraTeam: 1,
  },
];

export default function ActiveProjects({ sx }: { sx?: any }) {
  return (
    <Box
      sx={{
        bgcolor: 'white',
        border: '1px solid #c3c6d7',
        borderRadius: 2,
        overflow: 'hidden',
        ...sx,
      }}
    >
      <Box
        sx={{
          px: 2,
          py: 1,
          bgcolor: '#f3f3fe',
          borderBottom: '1px solid #c3c6d7',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography variant="h2" sx={{ fontSize: '14px', fontWeight: 700, color: '#191b23' }}>
          Active Projects
        </Typography>
        <Button
          sx={{
            color: '#004ac6',
            fontSize: '11px',
            fontWeight: 700,
            textTransform: 'none',
            minWidth: 'auto',
            p: 0.5,
            '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' },
          }}
        >
          View All
        </Button>
      </Box>

      <Stack divider={<Divider />}>
        {PROJECTS.map((project) => (
          <Box
            key={project.title}
            sx={{
              px: 2,
              py: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              '&:hover': { bgcolor: '#faf8ff' },
              transition: 'background-color 0.2s',
            }}
          >
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  bgcolor: '#f1f5f9',
                  borderRadius: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: '10px',
                  color: '#94a3b8',
                  fontFamily: 'monospace',
                }}
              >
                {project.tag}
              </Box>
              <Box>
                <Typography sx={{ fontSize: '13px', fontWeight: 700, color: '#191b23' }}>
                  {project.title}
                </Typography>
                <Typography sx={{ fontSize: '11px', color: '#737686' }}>
                  Updated {project.updated}
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
              <Stack sx={{ alignItems: 'flex-end' }}>
                <Typography sx={{ fontSize: '11px', fontWeight: 700, mb: 0.2 }}>
                  {project.progress}%
                </Typography>
                <Box sx={{ width: 64, height: 4, bgcolor: '#f1f5f9', borderRadius: 1 }}>
                  <Box
                    sx={{
                      width: `${project.progress}%`,
                      height: '100%',
                      bgcolor: project.color,
                      borderRadius: 1,
                    }}
                  />
                </Box>
              </Stack>

              <AvatarGroup max={3} sx={{ '& .MuiAvatar-root': { width: 20, height: 20, fontSize: '9px', border: '1px solid white' } }}>
                {project.team.map((url, i) => (
                  <Avatar key={i} src={url} />
                ))}
              </AvatarGroup>

              <Box
                component="span"
                className="material-symbols-outlined"
                sx={{ color: '#737686', cursor: 'pointer', fontSize: 18 }}
              >
                more_vert
              </Box>
            </Stack>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
