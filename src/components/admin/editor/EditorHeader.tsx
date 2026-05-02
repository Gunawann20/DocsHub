'use client';

import React from 'react';
import {
  Box,
  Stack,
  TextField,
  Button,
  Avatar,
  InputAdornment,
  MenuItem,
  Select,
  IconButton,
  Divider,
  Typography,
  Tooltip,
} from '@mui/material';

interface EditorHeaderProps {
  onToggle: () => void;
  onTogglePropertyPanel: () => void;
  onTogglePreview: () => void;
  isPreviewMode: boolean;
  offsetLeft: number;
}

export default function EditorHeader({ onToggle, onTogglePropertyPanel, onTogglePreview, isPreviewMode, offsetLeft }: EditorHeaderProps) {
  return (
    <Box
      component="header"
      sx={{
        height: 64,
        minHeight: 64,
        bgcolor: 'white',
        borderBottom: '1px solid #e2e8f0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        px: 2,
        position: 'relative',
        zIndex: 50,
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
      }}
    >
      <Box sx={{ flexGrow: 1 }} />

      <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
        <Stack direction="row" spacing={1}>
          <Tooltip title={isPreviewMode ? "Edit Mode" : "Preview Mode"}>
            <IconButton 
              size="small" 
              onClick={onTogglePreview}
              sx={{ 
                color: isPreviewMode ? '#004ac6' : '#475569',
                bgcolor: isPreviewMode ? 'rgba(0, 74, 198, 0.1)' : 'transparent',
                '&:hover': { bgcolor: isPreviewMode ? 'rgba(0, 74, 198, 0.15)' : '#f1f5f9' }
              }}
            >
              <Box component="span" className="material-symbols-outlined">
                {isPreviewMode ? 'edit' : 'visibility'}
              </Box>
            </IconButton>
          </Tooltip>
          <IconButton size="small" sx={{ color: '#475569', '&:hover': { bgcolor: '#f1f5f9' } }}>
            <Box component="span" className="material-symbols-outlined">history</Box>
          </IconButton>
          <IconButton 
            size="small" 
            onClick={onTogglePropertyPanel}
            sx={{ color: '#004ac6', '&:hover': { bgcolor: '#f1f5f9' } }}
          >
            <Box component="span" className="material-symbols-outlined">info</Box>
          </IconButton>
        </Stack>
      </Stack>
    </Box>
  );
}
