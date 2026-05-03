'use client';

import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Stack,
  Box,
  Tabs,
  Tab,
  IconButton,
  CircularProgress,
} from '@mui/material';

interface ImageModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (url: string) => void;
  container?: HTMLDivElement | null;
}

export default function ImageModal({ open, onClose, onConfirm, container }: ImageModalProps) {
  const [tab, setTab] = React.useState(0);
  const [url, setUrl] = React.useState('');
  const [dragActive, setDragActive] = React.useState(false);

  const handleConfirm = () => {
    if (url) {
      onConfirm(url);
      setUrl('');
      onClose();
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        onConfirm(base64String);
        onClose();
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      container={container}
      disablePortal={!!container}
      slotProps={{
        backdrop: { sx: { position: 'absolute' } },
        paper: {
          sx: { 
            borderRadius: 3, 
            width: '100%', 
            maxWidth: 450,
            m: 2
          }
        }
      }}
      sx={{ position: container ? 'absolute' : 'fixed' }}
    >
      <DialogTitle sx={{ fontWeight: 700, fontSize: '18px', pb: 0 }}>Insert Image</DialogTitle>
      <Box sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ minHeight: 48 }}>
          <Tab label="Upload" sx={{ textTransform: 'none', fontWeight: 600, fontSize: '13px' }} />
          <Tab label="URL" sx={{ textTransform: 'none', fontWeight: 600, fontSize: '13px' }} />
        </Tabs>
      </Box>
      <DialogContent sx={{ mt: 2 }}>
        {tab === 0 ? (
          <Box
            onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragActive(false);
              const file = e.dataTransfer.files?.[0];
              if (file) handleFileUpload({ target: { files: [file] } } as any);
            }}
            sx={{
              border: '2px dashed',
              borderColor: dragActive ? '#004ac6' : '#cbd5e1',
              borderRadius: 4,
              p: 5,
              textAlign: 'center',
              bgcolor: dragActive ? 'rgba(0, 74, 198, 0.04)' : '#fcfdfe',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              position: 'relative',
              '&:hover': { 
                bgcolor: '#f8faff', 
                borderColor: '#004ac6',
                transform: 'translateY(-2px)',
                boxShadow: '0 4px 12px rgba(0, 74, 198, 0.08)'
              }
            }}
            component="label"
          >
            <input type="file" hidden accept="image/*" onChange={handleFileUpload} />
            <Box 
              sx={{ 
                width: 64, 
                height: 64, 
                borderRadius: '50%', 
                bgcolor: 'rgba(0, 74, 198, 0.08)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                mb: 2,
                color: '#004ac6'
              }}
            >
              <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 32 }}>
                upload_file
              </Box>
            </Box>
            <Typography sx={{ fontSize: '15px', fontWeight: 700, color: '#1e293b', mb: 0.5 }}>
              Drag & Drop Image
            </Typography>
            <Typography sx={{ fontSize: '13px', color: '#64748b', mb: 2 }}>
              Support SVG, PNG, JPG or GIF
            </Typography>
            <Button
              variant="outlined"
              size="small"
              component="span"
              sx={{
                textTransform: 'none',
                fontWeight: 700,
                borderRadius: 2,
                px: 3,
                borderColor: '#e2e8f0',
                color: '#475569',
                pointerEvents: 'none'
              }}
            >
              Browse Files
            </Button>
          </Box>
        ) : (
          <Stack spacing={2}>
            <Typography sx={{ fontSize: '13px', color: '#64748b' }}>
              Paste the image address below.
            </Typography>
            <TextField
              autoFocus
              fullWidth
              placeholder="https://example.com/image.png"
              size="small"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              sx={{
                '& .MuiInputBase-root': { borderRadius: 2, bgcolor: '#f8fafc' }
              }}
            />
          </Stack>
        )}
      </DialogContent>
      <DialogActions sx={{ p: 2.5, pt: 1.5 }}>
        <Button onClick={onClose} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>
          Cancel
        </Button>
        {tab === 1 && (
          <Button 
            onClick={handleConfirm} 
            variant="contained" 
            disabled={!url}
            sx={{ 
              textTransform: 'none', 
              fontWeight: 700, 
              bgcolor: '#004ac6',
              borderRadius: 2,
              px: 3
            }}
          >
            Insert Image
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
