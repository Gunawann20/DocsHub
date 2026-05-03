import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  TextField,
  Stack,
} from '@mui/material';

interface DeleteConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmText?: string; // If provided, user must type this to enable delete button
  itemName: string;
}

export default function DeleteConfirmModal({
  open,
  onClose,
  onConfirm,
  title,
  description,
  itemName,
}: DeleteConfirmModalProps) {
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
      <DialogTitle sx={{ fontWeight: 800, fontSize: '20px', color: '#1e293b', pb: 1 }}>
        {title}
      </DialogTitle>
      <DialogContent>
        <Typography sx={{ fontSize: '14px', color: '#64748b', lineHeight: 1.6 }}>
          {description} <strong>"{itemName}"</strong>? Tindakan ini tidak dapat dibatalkan.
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
            bgcolor: '#ef4444',
            borderRadius: 2,
            px: 3,
            boxShadow: 'none',
            '&:hover': { bgcolor: '#dc2626', boxShadow: 'none' }
          }}
        >
          Hapus Sekarang
        </Button>
      </DialogActions>
    </Dialog>
  );
}
