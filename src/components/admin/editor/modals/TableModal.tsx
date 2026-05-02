'use client';

import React from 'react';
import { 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  Button, 
  TextField, 
  Stack, 
  Typography,
  Box
} from '@mui/material';

interface TableModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (rows: number, cols: number) => void;
  container?: HTMLDivElement | null;
}

export default function TableModal({ open, onClose, onConfirm, container }: TableModalProps) {
  const [rows, setRows] = React.useState(3);
  const [cols, setCols] = React.useState(3);

  const handleConfirm = () => {
    onConfirm(rows, cols);
    onClose();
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
            maxWidth: 300,
            m: 2
          }
        }
      }}
      sx={{ position: container ? 'absolute' : 'fixed' }}
    >
      <DialogTitle sx={{ fontWeight: 700, fontSize: '18px', pb: 1 }}>Insert Table</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <Stack direction="row" spacing={2}>
            <TextField
              label="Rows"
              type="number"
              fullWidth
              size="small"
              value={rows}
              onChange={(e) => setRows(Math.max(1, parseInt(e.target.value) || 1))}
              slotProps={{
                input: { inputProps: { min: 1 } }
              }}
            />
            <TextField
              label="Columns"
              type="number"
              fullWidth
              size="small"
              value={cols}
              onChange={(e) => setCols(Math.max(1, parseInt(e.target.value) || 1))}
              slotProps={{
                input: { inputProps: { min: 1 } }
              }}
            />
          </Stack>
          <Box 
            sx={{ 
              p: 2, 
              bgcolor: '#f8fafc', 
              borderRadius: 2, 
              border: '1px dashed #e2e8f0',
              textAlign: 'center'
            }}
          >
            <Typography sx={{ fontSize: '12px', color: '#64748b' }}>
              Preview: {rows} x {cols} table
            </Typography>
          </Box>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 2, pt: 0 }}>
        <Button onClick={onClose} sx={{ color: '#64748b', textTransform: 'none', fontWeight: 600 }}>
          Cancel
        </Button>
        <Button 
          onClick={handleConfirm} 
          variant="contained" 
          disableElevation
          sx={{ 
            bgcolor: '#004ac6', 
            '&:hover': { bgcolor: '#003ba1' },
            textTransform: 'none',
            fontWeight: 700,
            borderRadius: 2
          }}
        >
          Insert
        </Button>
      </DialogActions>
    </Dialog>
  );
}
