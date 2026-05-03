'use client';

import React from 'react';
import { Box, Typography, Stack, Button, TextField, Divider, Tabs, Tab, IconButton } from '@mui/material';

interface EditorPropertyPanelProps {
  isOpen: boolean;
  onClose: () => void;
  metadata: any;
  onUpdateMetadata: (data: any) => void;
}

export default function EditorPropertyPanel({ isOpen, onClose, metadata, onUpdateMetadata }: EditorPropertyPanelProps) {
  const [tabValue, setTabValue] = React.useState(0);

  return (
    <Box
      component="aside"
      sx={{
        width: isOpen ? 320 : 0,
        minWidth: isOpen ? 320 : 0,
        bgcolor: 'white',
        borderLeft: isOpen ? '1px solid #c3c6d7' : 'none',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        zIndex: 90,
        transition: 'all 0.2s',
        overflow: 'hidden',
      }}
    >
      {/* Header with Close Button */}
      <Box sx={{ bgcolor: '#f3f3fe', p: 1, borderBottom: '1px solid #c3c6d7', display: 'flex', alignItems: 'center' }}>
        <Tabs
          value={tabValue}
          onChange={(_, v) => setTabValue(v)}
          variant="fullWidth"
          sx={{
            flexGrow: 1,
            minHeight: 32,
            '& .MuiTabs-indicator': { display: 'none' },
          }}
        >
          {['PROPERTIES', 'VERSIONS'].map((label, i) => (
            <Tab
              key={label}
              label={label}
              sx={{
                fontSize: '10px',
                fontWeight: 700,
                minHeight: 32,
                borderRadius: 1,
                bgcolor: tabValue === i ? 'white' : 'transparent',
                boxShadow: tabValue === i ? '0 1px 2px rgba(0,0,0,0.05)' : 'none',
                color: tabValue === i ? '#004ac6' : '#434655',
                '&.Mui-selected': { color: '#004ac6' },
              }}
            />
          ))}
        </Tabs>
        <IconButton size="small" onClick={onClose} sx={{ ml: 1 }}>
          <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 18 }}>close</Box>
        </IconButton>
      </Box>

      {/* Content */}
      <Box sx={{ flexGrow: 1, p: 3, overflowY: 'auto' }}>
        {tabValue === 0 ? (
          <Stack spacing={4}>
            {/* Metadata */}
            <Box>
              <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#434655', mb: 2 }}>METADATA</Typography>
              <Stack spacing={3}>
                <Box>
                  <Typography sx={{ fontSize: '11px', color: '#737686', mb: 0.5 }}>DOCUMENT ID</Typography>
                  <Typography sx={{ fontSize: '13px', fontWeight: 700, fontFamily: 'monospace', borderBottom: '1px solid #c3c6d7', pb: 0.5 }}>
                    {metadata?.pageId || 'N/A'}
                  </Typography>
                </Box>
                <Box>
                  <Typography sx={{ fontSize: '11px', color: '#737686', mb: 1 }}>PERMISSIONS</Typography>
                  <Stack direction="row" spacing={1}>
                    <Box sx={{ bgcolor: '#d5e0f8', color: '#3c475a', px: 1, py: 0.5, borderRadius: 1, fontSize: '11px', fontWeight: 700 }}>READ-ONLY</Box>
                    <Box sx={{ bgcolor: '#dbe1ff', color: '#00174b', px: 1, py: 0.5, borderRadius: 1, fontSize: '11px', fontWeight: 700 }}>INTERNAL</Box>
                  </Stack>
                </Box>
              </Stack>
            </Box>

            <Divider />

            {/* Indexing */}
            <Box>
              <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#434655', mb: 2 }}>INDEXING</Typography>
              <Stack spacing={1.5}>
                {['Architecture', 'Getting Started'].map((tag) => (
                  <Box
                    key={tag}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      p: 1,
                      borderRadius: 2,
                      border: '1px solid transparent',
                      '&:hover': { bgcolor: '#f3f3fe', borderColor: '#c3c6d7' },
                    }}
                  >
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                      <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 16 }}>label</Box>
                      <Typography sx={{ fontSize: '13px' }}>{tag}</Typography>
                    </Stack>
                    <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 16, color: '#737686', cursor: 'pointer' }}>close</Box>
                  </Box>
                ))}
                <Button
                  variant="outlined"
                  fullWidth
                  sx={{
                    borderStyle: 'dashed',
                    borderColor: '#c3c6d7',
                    color: '#737686',
                    fontSize: '11px',
                    fontWeight: 700,
                    py: 1,
                    '&:hover': { borderColor: '#004ac6', color: '#004ac6', borderStyle: 'dashed' },
                  }}
                >
                  + ADD TAG
                </Button>
              </Stack>
            </Box>

            <Divider />

            {/* SEO */}
            <Box>
              <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#434655', mb: 2 }}>SEO & SHARING</Typography>
              <Stack spacing={2}>
                <Box>
                  <Typography sx={{ fontSize: '11px', color: '#737686', mb: 0.5 }}>PAGE TITLE</Typography>
                  <TextField
                    fullWidth
                    size="small"
                    value={metadata?.title || ''}
                    onChange={(e) => onUpdateMetadata({ title: e.target.value })}
                    sx={{
                      '& .MuiInputBase-root': { bgcolor: '#f3f3fe', border: 'none', '& fieldset': { border: 'none' } },
                      '& input': { fontSize: '13px', fontWeight: 600 },
                    }}
                  />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: '11px', color: '#737686', mb: 0.5 }}>DESCRIPTION</Typography>
                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    size="small"
                    value={metadata?.description || ''}
                    onChange={(e) => onUpdateMetadata({ description: e.target.value })}
                    sx={{
                      '& .MuiInputBase-root': { bgcolor: '#f3f3fe', border: 'none', '& fieldset': { border: 'none' } },
                      '& textarea': { fontSize: '13px' },
                    }}
                  />
                </Box>
              </Stack>
            </Box>
          </Stack>
        ) : (
          <Stack spacing={3}>
            <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#434655', mb: 1 }}>VERSION HISTORY</Typography>
            {[
              { version: 'v2.4.0', status: 'Active', date: 'Oct 24, 2023', author: 'Alex R.' },
              { version: 'v2.3.9', status: 'Archived', date: 'Sep 12, 2023', author: 'Alex R.' },
              { version: 'v2.0.0', status: 'Legacy', date: 'Jan 05, 2023', author: 'Sarah J.' },
            ].map((v) => (
              <Box
                key={v.version}
                sx={{
                  p: 2,
                  borderRadius: 2,
                  border: '1px solid #c3c6d7',
                  bgcolor: v.status === 'Active' ? '#f3f3fe' : 'white',
                  '&:hover': { bgcolor: '#f3f3fe' },
                }}
              >
                <Stack direction="row" sx={{ justifyContent: 'space-between', mb: 1 }}>
                  <Typography sx={{ fontSize: '14px', fontWeight: 700, color: '#191b23' }}>{v.version}</Typography>
                  <Box sx={{ bgcolor: v.status === 'Active' ? '#d5e0f8' : '#e2e8f0', color: v.status === 'Active' ? '#004ac6' : '#434655', px: 1, borderRadius: 1, fontSize: '10px', fontWeight: 700, display: 'flex', alignItems: 'center' }}>
                    {v.status.toUpperCase()}
                  </Box>
                </Stack>
                <Typography sx={{ fontSize: '12px', color: '#737686' }}>Published: {v.date}</Typography>
                <Typography sx={{ fontSize: '12px', color: '#737686' }}>Author: {v.author}</Typography>
              </Box>
            ))}
            <Button
              variant="outlined"
              fullWidth
              startIcon={<Box component="span" className="material-symbols-outlined">add</Box>}
              sx={{ borderStyle: 'dashed', borderColor: '#c3c6d7', color: '#004ac6', textTransform: 'none', fontWeight: 600 }}
            >
              New Version Branch
            </Button>
          </Stack>
        )}
      </Box>

      {/* Footer */}
      <Box sx={{ p: 3, borderTop: '1px solid #c3c6d7', bgcolor: '#f3f3fe' }}>
        <Stack direction="row" spacing={1.5}>
          <Button
            fullWidth
            variant="contained"
            sx={{
              bgcolor: '#004ac6',
              fontSize: '13px',
              fontWeight: 700,
              textTransform: 'none',
              '&:hover': { bgcolor: '#003ea8' },
            }}
          >
            SAVE CHANGES
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
