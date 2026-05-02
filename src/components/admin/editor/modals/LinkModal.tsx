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
} from '@mui/material';

interface LinkModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (url: string) => void;
  initialUrl?: string;
  container?: HTMLDivElement | null;
}

export default function LinkModal({ open, onClose, onConfirm, initialUrl = '', container }: LinkModalProps) {
  const [url, setUrl] = React.useState(initialUrl);

  React.useEffect(() => {
    if (open) setUrl(initialUrl);
  }, [open, initialUrl]);

  const handleConfirm = () => {
    if (url) {
      onConfirm(url);
      onClose();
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
            maxWidth: 400,
            m: 2 // Margin within container
          }
        }
      }}
      sx={{ position: container ? 'absolute' : 'fixed' }}
    >
      <DialogTitle sx={{ fontWeight: 700, fontSize: '18px', pb: 1 }}>Add Link</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <Typography sx={{ fontSize: '13px', color: '#64748b' }}>
            Enter the URL for the selected text.
          </Typography>
          <TextField
            autoFocus
            fullWidth
            placeholder="https://example.com"
            size="small"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            sx={{
              '& .MuiInputBase-root': { borderRadius: 2, bgcolor: '#f8fafc' }
            }}
          />
        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 2.5, pt: 1.5 }}>
        <Button onClick={onClose} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>
          Cancel
        </Button>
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
          Add Link
        </Button>
      </DialogActions>
    </Dialog>
  );
}
