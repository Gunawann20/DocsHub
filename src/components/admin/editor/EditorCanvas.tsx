'use client';

import React from 'react';
import { Box } from '@mui/material';
import TiptapEditor from './TiptapEditor';

interface EditorCanvasProps {
  offsetLeft: number;
  offsetRight: number;
  isPreviewMode: boolean;
}

export default function EditorCanvas({ offsetLeft, offsetRight, isPreviewMode }: EditorCanvasProps) {
  return (
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        bgcolor: 'white',
        overflow: 'hidden',
        p: 0,
        position: 'relative',
      }}
    >
      <Box sx={{ width: '100%', height: '100%' }}>
        {/* Tiptap Editor handles its own internal scroll with a custom scrollbar */}
        <TiptapEditor isPreview={isPreviewMode} />
      </Box>
    </Box>
  );
}
