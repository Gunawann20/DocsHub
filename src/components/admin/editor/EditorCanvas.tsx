'use client';

import React from 'react';
import { Box } from '@mui/material';
import TiptapEditor from './TiptapEditor';

interface EditorCanvasProps {
  offsetLeft: number;
  offsetRight: number;
  isPreviewMode: boolean;
  readOnly?: boolean;
  content: string;
  onChange: (content: string) => void;
}

export default function EditorCanvas({ offsetLeft, offsetRight, isPreviewMode, readOnly, content, onChange }: EditorCanvasProps) {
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
        <TiptapEditor 
          content={content}
          onChange={onChange}
          isPreview={isPreviewMode} 
          readOnly={readOnly}
        />
      </Box>
    </Box>
  );
}
