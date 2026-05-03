'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Button,
  Chip,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Tooltip,
  Avatar,
} from '@mui/material';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useNotification } from '@/context/NotificationContext';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  createdAt: string;
}

interface UserFormData {
  name: string;
  email: string;
  password?: string;
  role: 'admin' | 'editor' | 'viewer';
}

export default function AccountManagementPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { showNotification } = useNotification();

  // State
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [formData, setFormData] = useState<UserFormData>({
    name: '',
    email: '',
    password: '',
    role: 'editor',
  });
  const [submitting, setSubmitting] = useState(false);

  // Auth Check
  useEffect(() => {
    if (status === 'loading') return;
    if (!session || session.user.role !== 'admin') {
      router.push('/admin');
    }
  }, [session, status, router]);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/admin/users');
      const result = await response.json();
      if (result.success) {
        setUsers(result.data);
      }
    } catch (error) {
      showNotification('Gagal memuat daftar pengguna', 'error');
    } finally {
      setLoading(false);
    }
  }, [showNotification]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleOpenAddModal = () => {
    setSelectedUser(null);
    setFormData({ name: '', email: '', password: '', role: 'editor' });
    setModalOpen(true);
  };

  const handleOpenEditModal = (user: User) => {
    setSelectedUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      password: '', // Leave blank unless changing
      role: user.role,
    });
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedUser(null);
    setShowPassword(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const url = selectedUser ? `/api/admin/users/${selectedUser.id}` : '/api/admin/users';
      const method = selectedUser ? 'PUT' : 'POST';
      
      const payload = { ...formData };
      if (selectedUser && !payload.password) {
        delete payload.password; // Don't update password if blank
      }

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (result.success) {
        showNotification(selectedUser ? 'Pengguna berhasil diperbarui' : 'Pengguna berhasil ditambahkan', 'success');
        handleCloseModal();
        fetchUsers();
      } else {
        showNotification(result.message || 'Gagal menyimpan data', 'error');
      }
    } catch (error) {
      showNotification('Terjadi kesalahan sistem', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedUser) return;
    setSubmitting(true);
    try {
      const response = await fetch(`/api/admin/users/${selectedUser.id}`, {
        method: 'DELETE',
      });
      const result = await response.json();
      if (result.success) {
        showNotification('Pengguna berhasil dihapus', 'success');
        setDeleteModalOpen(false);
        fetchUsers();
      } else {
        showNotification(result.message || 'Gagal menghapus pengguna', 'error');
      }
    } catch (error) {
      showNotification('Terjadi kesalahan sistem', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (status === 'loading' || loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <CircularProgress sx={{ color: 'primary.main' }} />
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
      <Stack component="div" sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b', mb: 1 }}>
            Account Management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Kelola akses pengguna dan pengaturan akun admin/editor.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Box component="span" className="material-symbols-outlined">add</Box>}
          onClick={handleOpenAddModal}
          sx={{
            borderRadius: 2.5,
            px: 3,
            py: 1.2,
            textTransform: 'none',
            fontWeight: 700,
            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)',
          }}
        >
          Add New User
        </Button>
      </Stack>

      <TableContainer component={Paper} sx={{ borderRadius: 4, boxShadow: '0 4px 20px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
        <Table>
          <TableHead sx={{ bgcolor: '#f8fafc' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700, color: '#64748b' }}>USER</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#64748b' }}>ROLE</TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#64748b' }}>CREATED AT</TableCell>
              <TableCell align="right" sx={{ fontWeight: 700, color: '#64748b' }}>ACTIONS</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                <TableCell>
                  <Stack component="div" sx={{ display: 'flex', flexDirection: 'row', gap: 2, alignItems: 'center' }}>
                    <Avatar sx={{ bgcolor: user.role === 'admin' ? '#004ac6' : '#64748b', fontSize: '14px', fontWeight: 700 }}>
                      {user.name.charAt(0).toUpperCase()}
                    </Avatar>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: '#1e293b' }}>{user.name}</Typography>
                      <Typography variant="caption" color="text.secondary">{user.email}</Typography>
                    </Box>
                  </Stack>
                </TableCell>
                <TableCell>
                  <Chip
                    label={user.role.toUpperCase()}
                    size="small"
                    sx={{
                      fontWeight: 700,
                      fontSize: '11px',
                      bgcolor: user.role === 'admin' ? 'rgba(0, 74, 198, 0.1)' : 'rgba(100, 116, 139, 0.1)',
                      color: user.role === 'admin' ? '#004ac6' : '#64748b',
                    }}
                  />
                </TableCell>
                <TableCell sx={{ color: '#64748b', fontSize: '13px' }}>
                  {new Date(user.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </TableCell>
                <TableCell align="right">
                  <Stack component="div" sx={{ display: 'flex', flexDirection: 'row', gap: 1, justifyContent: 'flex-end' }}>
                    <Tooltip title="Edit User">
                      <IconButton 
                        size="small" 
                        onClick={() => handleOpenEditModal(user)}
                        sx={{ color: '#004ac6', bgcolor: 'rgba(0, 74, 198, 0.05)', '&:hover': { bgcolor: 'rgba(0, 74, 198, 0.1)' } }}
                      >
                        <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 20 }}>edit</Box>
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete User">
                      <IconButton 
                        size="small" 
                        onClick={() => { setSelectedUser(user); setDeleteModalOpen(true); }}
                        disabled={user.id === session?.user.id}
                        sx={{ color: '#ef4444', bgcolor: 'rgba(239, 68, 68, 0.05)', '&:hover': { bgcolor: 'rgba(239, 68, 68, 0.1)' } }}
                      >
                        <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 20 }}>delete</Box>
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add/Edit Modal */}
      <Dialog 
        open={modalOpen} 
        onClose={handleCloseModal} 
        maxWidth="xs" 
        fullWidth 
        slotProps={{ paper: { sx: { borderRadius: 3 } } }}
      >
        <form onSubmit={handleSubmit}>
          <DialogTitle sx={{ fontWeight: 800 }}>
            {selectedUser ? 'Edit User' : 'Add New User'}
          </DialogTitle>
          <DialogContent>
            <Stack component="div" sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, mt: 1 }}>
              <TextField
                label="Full Name"
                fullWidth
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. John Doe"
              />
              <TextField
                label="Email Address"
                type="email"
                fullWidth
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="john@example.com"
              />
              <TextField
                label={selectedUser ? 'New Password (opsional)' : 'Password'}
                type={showPassword ? 'text' : 'password'}
                fullWidth
                required={!selectedUser}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                helperText={selectedUser ? "Kosongkan jika tidak ingin mengubah password" : ""}
                slotProps={{
                  input: {
                    endAdornment: (
                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">
                        <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 20 }}>
                          {showPassword ? 'visibility_off' : 'visibility'}
                        </Box>
                      </IconButton>
                    ),
                  },
                }}
              />
              <FormControl fullWidth>
                <InputLabel>User Role</InputLabel>
                <Select
                  value={formData.role}
                  label="User Role"
                  onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
                >
                  <MenuItem value="admin">Admin</MenuItem>
                  <MenuItem value="editor">Editor</MenuItem>
                  <MenuItem value="viewer">Viewer</MenuItem>
                </Select>
              </FormControl>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={handleCloseModal} sx={{ color: '#64748b', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
            <Button 
              type="submit" 
              variant="contained" 
              disabled={submitting}
              sx={{ borderRadius: 2, px: 3, textTransform: 'none', fontWeight: 700 }}
            >
              {submitting ? <CircularProgress size={20} color="inherit" /> : (selectedUser ? 'Save Changes' : 'Create User')}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Delete Modal */}
      <Dialog 
        open={deleteModalOpen} 
        onClose={() => setDeleteModalOpen(false)} 
        slotProps={{ paper: { sx: { borderRadius: 3 } } }}
      >
        <DialogTitle sx={{ fontWeight: 800 }}>Konfirmasi Hapus</DialogTitle>
        <DialogContent>
          <Typography>
            Apakah Anda yakin ingin menghapus user <strong>{selectedUser?.name}</strong>? Tindakan ini tidak dapat dibatalkan.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setDeleteModalOpen(false)} sx={{ color: '#64748b', textTransform: 'none', fontWeight: 600 }}>Batal</Button>
          <Button 
            onClick={handleDelete} 
            variant="contained" 
            color="error"
            disabled={submitting}
            sx={{ borderRadius: 2, px: 3, textTransform: 'none', fontWeight: 700 }}
          >
            {submitting ? <CircularProgress size={20} color="inherit" /> : 'Hapus User'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
