'use client';

import React from 'react';
import { Box, Stack, Tooltip, IconButton } from '@mui/material';
import EditorSidebar from '@/components/admin/editor/EditorSidebar';
import EditorCanvas from '@/components/admin/editor/EditorCanvas';
import EditorPropertyPanel from '@/components/admin/editor/EditorPropertyPanel';
import { useAdmin } from '@/context/AdminContext';

export default function ProjectEditorPage() {
  const { setHeaderActions } = useAdmin();
  const [isPropertyPanelOpen, setIsPropertyPanelOpen] = React.useState(false);
  const [isPreviewMode, setIsPreviewMode] = React.useState(false);

  // Inject Editor Actions into Global Header
  React.useEffect(() => {
    setHeaderActions(
      <Stack direction="row" spacing={1}>
        <Tooltip title={isPreviewMode ? "Edit Mode" : "Preview Mode"}>
          <IconButton 
            size="small" 
            onClick={() => setIsPreviewMode(prev => !prev)}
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
          onClick={() => setIsPropertyPanelOpen(prev => !prev)}
          sx={{ color: '#004ac6', '&:hover': { bgcolor: '#f1f5f9' } }}
        >
          <Box component="span" className="material-symbols-outlined">info</Box>
        </IconButton>
      </Stack>
    );

    // Cleanup on unmount
    return () => setHeaderActions(null);
  }, [isPreviewMode, setHeaderActions]);

  return (
    <Box 
      sx={{ 
        display: 'flex', 
        height: 'calc(100% + 40px)', 
        width: 'calc(100% + 40px)',
        m: -2.5, 
        overflow: 'hidden',
        position: 'relative'
      }}
    >
      <EditorSidebar offsetLeft={0} />

      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          overflow: 'hidden',
          minWidth: 0,
        }}
      >
        <Box sx={{ display: 'flex', flexGrow: 1, overflow: 'hidden' }}>
          <EditorCanvas 
            offsetLeft={0} 
            offsetRight={0} 
            isPreviewMode={isPreviewMode}
          />
          
          <EditorPropertyPanel 
            isOpen={isPropertyPanelOpen} 
            onClose={() => setIsPropertyPanelOpen(false)} 
          />
        </Box>
      </Box>
    </Box>
  );
}
