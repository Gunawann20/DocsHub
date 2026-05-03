import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Stack,
} from '@mui/material';

interface PublishConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  versionName: string;
}

export default function PublishConfirmModal({
  open,
  onClose,
  onConfirm,
  versionName,
}: PublishConfirmModalProps) {
  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      slotProps={{
        paper: {
          sx: { 
            borderRadius: 3, 
            width: '100%', 
            maxWidth: 400,
            p: 1
          }
        }
      }}
    >
      <DialogTitle sx={{ fontWeight: 800, fontSize: '20px', color: '#1e293b', pb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
        <Box component="span" className="material-symbols-outlined" sx={{ color: '#22c55e' }}>publish</Box>
        Publikasikan Versi
      </DialogTitle>
      <DialogContent>
        <Typography sx={{ fontSize: '14px', color: '#64748b', lineHeight: 1.6 }}>
          Apakah Anda yakin ingin mempublikasikan <strong>"{versionName}"</strong>? 
          <br /><br />
          Setelah dipublikasikan, versi ini akan menjadi <strong>Read-Only</strong>. Semua section dan halaman tidak akan bisa diedit, ditambah, atau dihapus lagi.
        </Typography>
      </DialogContent>
      <DialogActions sx={{ p: 2, pt: 1 }}>
        <Button 
          onClick={onClose} 
          sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}
        >
          Batal
        </Button>
        <Button 
          onClick={() => {
            onConfirm();
            onClose();
          }} 
          variant="contained" 
          sx={{ 
            textTransform: 'none', 
            fontWeight: 700, 
            bgcolor: '#22c55e',
            borderRadius: 2,
            px: 3,
            boxShadow: '0 4px 6px -1px rgba(34, 197, 94, 0.2)',
            '&:hover': { bgcolor: '#16a34a', boxShadow: 'none' }
          }}
        >
          Ya, Publikasikan
        </Button>
      </DialogActions>
    </Dialog>
  );
}
